(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const ORB_COUNT = 1600;
  const POINTER_RADIUS = 88;
  const POINTER_FORCE = 165;
  const SPRING_K = 0.065;
  const DAMPING = 0.80;

  function createOrbTypography() {
    const slots = [...document.querySelectorAll('[data-orb-slot]')];
    if (!slots.length) return null;

    const canvas = document.createElement('canvas');
    canvas.className = 'orb-type-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'default',
    });

    const useWebGL = Boolean(gl);
    let ctx2d = null;
    if (!useWebGL) {
      ctx2d = canvas.getContext('2d');
      if (!ctx2d) {
        canvas.remove();
        return null;
      }
    }

    document.documentElement.classList.add('orb-type-active');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Instance buffers (in screen CSS pixels)
    const posX = new Float32Array(ORB_COUNT);
    const posY = new Float32Array(ORB_COUNT);
    const velX = new Float32Array(ORB_COUNT);
    const velY = new Float32Array(ORB_COUNT);
    const tgtX = new Float32Array(ORB_COUNT);
    const tgtY = new Float32Array(ORB_COUNT);
    const radii = new Float32Array(ORB_COUNT);
    const phases = new Float32Array(ORB_COUNT);
    const activeFlags = new Float32Array(ORB_COUNT);
    const shades = new Float32Array(ORB_COUNT);

    // Local relative targets (normalized around slot center in px)
    let currentLocalPts = [];
    let activeSlot = slots[0];
    let currentTextKey = '';
    let scatterImpulse = 0;

    // Seed initial orb positions around center
    for (let i = 0; i < ORB_COUNT; i++) {
      posX[i] = width * 0.5 + (Math.random() - 0.5) * 420;
      posY[i] = height * 0.35 + (Math.random() - 0.5) * 160;
      tgtX[i] = posX[i];
      tgtY[i] = posY[i];
      radii[i] = 2.6 + Math.random() * 2.8;
      phases[i] = Math.random() * Math.PI * 2;
      shades[i] = 0.08 + Math.random() * 0.22;
      activeFlags[i] = 0;
    }

    // Pointer tracking
    const pointer = { x: -9999, y: -9999, inside: false, vx: 0, vy: 0 };
    window.addEventListener(
      'pointermove',
      (e) => {
        if (pointer.inside) {
          pointer.vx = (e.clientX - pointer.x) * 0.4;
          pointer.vy = (e.clientY - pointer.y) * 0.4;
        }
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.inside = true;
      },
      { passive: true },
    );
    window.addEventListener(
      'pointerleave',
      () => {
        pointer.inside = false;
        pointer.x = -9999;
        pointer.y = -9999;
      },
      { passive: true },
    );

    // Offscreen sampler for font contours
    const sampleCanvas = document.createElement('canvas');
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    function sampleTextPoints(text, maxWidth, fontSize) {
      const clean = (text || '').trim().replace(/\.$/, '').toUpperCase();
      if (!clean) return [];

      const safeFontSize = Math.max(28, Math.min(fontSize, 152));
      const padX = 28;
      const padY = 22;

      sampleCtx.font = `700 ${safeFontSize}px "IBM Plex Sans Condensed", "IBM Plex Sans", Arial, sans-serif`;
      const metrics = sampleCtx.measureText(clean);
      let drawSize = safeFontSize;
      if (metrics.width > maxWidth - padX * 2 && metrics.width > 0) {
        drawSize = Math.max(24, Math.floor((safeFontSize * (maxWidth - padX * 2)) / metrics.width));
      }

      sampleCtx.font = `700 ${drawSize}px "IBM Plex Sans Condensed", "IBM Plex Sans", Arial, sans-serif`;
      const finalMetrics = sampleCtx.measureText(clean);
      const cw = Math.max(64, Math.ceil(finalMetrics.width + padX * 2));
      const ch = Math.max(48, Math.ceil(drawSize * 1.26 + padY * 2));

      sampleCanvas.width = cw;
      sampleCanvas.height = ch;

      sampleCtx.clearRect(0, 0, cw, ch);
      sampleCtx.fillStyle = '#000';
      sampleCtx.textAlign = 'left';
      sampleCtx.textBaseline = 'middle';
      sampleCtx.font = `700 ${drawSize}px "IBM Plex Sans Condensed", "IBM Plex Sans", Arial, sans-serif`;
      sampleCtx.fillText(clean, padX, ch * 0.52);

      const img = sampleCtx.getImageData(0, 0, cw, ch).data;
      const edges = [];
      const fills = [];
      const step = cw > 700 ? 3 : cw > 420 ? 2 : 2;

      for (let y = 1; y < ch - 1; y += step) {
        for (let x = 1; x < cw - 1; x += step) {
          const a = img[(y * cw + x) * 4 + 3];
          if (a < 130) continue;
          const up = img[((y - 1) * cw + x) * 4 + 3];
          const down = img[((y + 1) * cw + x) * 4 + 3];
          const left = img[(y * cw + (x - 1)) * 4 + 3];
          const right = img[(y * cw + (x + 1)) * 4 + 3];
          const isEdge = up < 130 || down < 130 || left < 130 || right < 130;
          const pt = {
            x: x - padX,
            y: y - ch * 0.52,
            edge: isEdge,
            size: Math.max(2.1, Math.min(5.2, drawSize * (isEdge ? 0.036 : 0.042))),
          };
          if (isEdge) {
            edges.push(pt);
          } else {
            fills.push(pt);
          }
        }
      }

      // Deterministic shuffle for natural morph redistribution
      const shuffle = (arr) => {
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
        }
      };
      shuffle(edges);
      shuffle(fills);

      const combined = [];
      const edgeBudget = Math.min(edges.length, Math.floor(ORB_COUNT * 0.72));
      for (let i = 0; i < edgeBudget; i++) combined.push(edges[i]);
      const fillBudget = Math.min(fills.length, ORB_COUNT - combined.length);
      for (let i = 0; i < fillBudget; i++) combined.push(fills[i]);

      // Sort loosely left-to-right so orbs flow cleanly across glyphs during morph
      combined.sort((a, b) => a.x - b.x + (Math.random() - 0.5) * 40);
      return combined;
    }

    function updateTargetsFromSlot(slot, forceResample = false) {
      if (!slot) return;
      const lang = document.documentElement.lang || 'ru';
      const text = slot.dataset[lang] || slot.textContent || '';
      const rect = slot.getBoundingClientRect();
      const computed = window.getComputedStyle(slot);
      const fontSize = parseFloat(computed.fontSize) || 72;
      const textKey = `${slot.id}|${lang}|${text}|${Math.round(rect.width / 24)}|${Math.round(fontSize)}`;

      if (forceResample || textKey !== currentTextKey) {
        currentTextKey = textKey;
        currentLocalPts = sampleTextPoints(text, Math.max(260, rect.width), fontSize);
        scatterImpulse = 1.0;

        const count = currentLocalPts.length;
        for (let i = 0; i < ORB_COUNT; i++) {
          if (i < count) {
            const p = currentLocalPts[i];
            radii[i] = p.size * (0.85 + Math.random() * 0.35);
            shades[i] = p.edge ? 0.04 + Math.random() * 0.09 : 0.14 + Math.random() * 0.16;
            activeFlags[i] = 1;
          } else {
            activeFlags[i] = 0;
          }
          // Organic swirl impulse when morphing between titles/languages
          const angle = Math.atan2(posY[i] - (rect.top + rect.height * 0.5), posX[i] - (rect.left + rect.width * 0.5));
          velX[i] += Math.cos(angle + 1.1) * (4 + Math.random() * 8);
          velY[i] += Math.sin(angle + 1.1) * (4 + Math.random() * 8) - 2;
        }
      }

      const originX = rect.left;
      const originY = rect.top + rect.height * 0.5;
      const count = currentLocalPts.length;
      const offscreenHide = rect.bottom < -40 || rect.top > height + 40;

      for (let i = 0; i < ORB_COUNT; i++) {
        if (i < count && !offscreenHide) {
          tgtX[i] = originX + currentLocalPts[i].x;
          tgtY[i] = originY + currentLocalPts[i].y;
          activeFlags[i] = 1;
        } else {
          // Gently park unused orbs outside the slot as subtle ambient floaters
          tgtX[i] = originX + ((i * 73) % Math.max(240, rect.width || 400));
          tgtY[i] = originY + Math.sin(i * 1.7) * 28;
          activeFlags[i] = 0;
        }
      }
    }

    function pickActiveSlot() {
      const targetLine = height * 0.36;
      let best = slots[0];
      let bestDist = Infinity;

      for (const slot of slots) {
        const rect = slot.getBoundingClientRect();
        if (rect.height === 0) continue;
        // Prefer slots currently visible on screen
        const visibleTop = Math.max(0, rect.top);
        const visibleBot = Math.min(height, rect.bottom);
        const isVisible = visibleBot - visibleTop > 8;
        const center = (rect.top + rect.bottom) * 0.5;
        let dist = Math.abs(center - targetLine);
        if (!isVisible) dist += 2500;
        if (dist < bestDist) {
          bestDist = dist;
          best = slot;
        }
      }
      return best;
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      if (useWebGL) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      updateTargetsFromSlot(activeSlot, true);
    }

    // WebGL2 instanced glossy 3D orb shader
    let program = null;
    let vao = null;
    let instanceBuffer = null;
    let instanceData = null;
    let uResLoc = null;
    let uTimeLoc = null;

    if (useWebGL) {
      const vsSource = `#version 300 es
        precision highp float;
        layout(location = 0) in vec2 aCorner;
        layout(location = 1) in vec4 aOrb; // x, y, radius, alpha
        layout(location = 2) in vec2 aMeta; // shade, phase
        uniform vec2 uRes;
        out vec2 vUv;
        out float vAlpha;
        out float vShade;
        out float vPhase;
        void main() {
          vUv = aCorner;
          vAlpha = aOrb.w;
          vShade = aMeta.x;
          vPhase = aMeta.y;
          vec2 p = aOrb.xy + aCorner * aOrb.z;
          vec2 clip = (p / uRes) * 2.0 - 1.0;
          clip.y = -clip.y;
          gl_Position = vec4(clip, 0.0, 1.0);
        }
      `;

      const fsSource = `#version 300 es
        precision highp float;
        in vec2 vUv;
        in float vAlpha;
        in float vShade;
        in float vPhase;
        uniform float uTime;
        out vec4 outColor;
        void main() {
          float r2 = dot(vUv, vUv);
          if (r2 > 1.0 || vAlpha < 0.01) discard;
          float z = sqrt(max(0.0, 1.0 - r2));
          vec3 n = normalize(vec3(vUv.x, -vUv.y, z));
          vec3 lightDir = normalize(vec3(-0.38, 0.56, 0.74));
          vec3 viewDir = vec3(0.0, 0.0, 1.0);
          vec3 halfVec = normalize(lightDir + viewDir);

          float diff = max(dot(n, lightDir), 0.0);
          float spec = pow(max(dot(n, halfVec), 0.0), 34.0);
          float fresnel = pow(1.0 - z, 2.4);

          // Tactile dark graphite-sage glass orb matching the cloth aesthetic
          vec3 baseDark = mix(vec3(0.07, 0.09, 0.08), vec3(0.16, 0.24, 0.20), vShade * 2.2);
          vec3 rimColor = vec3(0.76, 0.80, 0.77);
          vec3 col = baseDark * (0.55 + diff * 0.65) + rimColor * fresnel * 0.34 + vec3(0.95, 0.97, 0.95) * spec * 0.68;

          float edgeSoft = 1.0 - smoothstep(0.84, 1.0, sqrt(r2));
          float alpha = vAlpha * edgeSoft;
          outColor = vec4(col * alpha, alpha);
        }
      `;

      const compile = (type, src) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(shader));
        }
        return shader;
      };

      program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSource));
      gl.linkProgram(program);
      gl.useProgram(program);

      uResLoc = gl.getUniformLocation(program, 'uRes');
      uTimeLoc = gl.getUniformLocation(program, 'uTime');

      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);

      const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
      const quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      // 6 floats per instance: x, y, radius, alpha, shade, phase
      instanceData = new Float32Array(ORB_COUNT * 6);
      instanceBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, instanceData.byteLength, gl.DYNAMIC_DRAW);

      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0);
      gl.vertexAttribDivisor(1, 1);

      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
      gl.vertexAttribDivisor(2, 1);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }

    const alphaSmoothed = new Float32Array(ORB_COUNT);
    let lastTime = performance.now();
    let rafId = 0;

    function tick(now) {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      const dt = Math.min(2.0, (now - lastTime) / 16.667);
      lastTime = now;
      const t = now * 0.001;

      const nextSlot = pickActiveSlot();
      if (nextSlot !== activeSlot) {
        activeSlot = nextSlot;
        updateTargetsFromSlot(activeSlot, true);
      } else {
        // Keep targets locked to slot position while scrolling
        updateTargetsFromSlot(activeSlot, false);
      }

      scatterImpulse *= 0.92;

      for (let i = 0; i < ORB_COUNT; i++) {
        // Target alpha fade
        const desiredAlpha = activeFlags[i] ? 0.94 : 0.0;
        alphaSmoothed[i] += (desiredAlpha - alphaSmoothed[i]) * 0.14;

        // Subtle organic breathing drift on settled glyphs
        const breatheX = Math.sin(t * 1.15 + phases[i]) * 0.7;
        const breatheY = Math.cos(t * 0.95 + phases[i] * 1.3) * 0.7;

        let ax = (tgtX[i] + breatheX - posX[i]) * SPRING_K;
        let ay = (tgtY[i] + breatheY - posY[i]) * SPRING_K;

        // Pointer repulsion field
        if (pointer.inside) {
          const dx = posX[i] - pointer.x;
          const dy = posY[i] - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < POINTER_RADIUS * POINTER_RADIUS && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / POINTER_RADIUS;
            const push = falloff * falloff * POINTER_FORCE * 0.085;
            ax += (dx / dist) * push + pointer.vx * falloff * 0.09;
            ay += (dy / dist) * push + pointer.vy * falloff * 0.09;
          }
        }

        velX[i] = (velX[i] + ax * dt) * Math.pow(DAMPING, dt);
        velY[i] = (velY[i] + ay * dt) * Math.pow(DAMPING, dt);
        posX[i] += velX[i] * dt;
        posY[i] += velY[i] * dt;

        if (useWebGL) {
          const base = i * 6;
          instanceData[base] = posX[i];
          instanceData[base + 1] = posY[i];
          instanceData[base + 2] = radii[i];
          instanceData[base + 3] = alphaSmoothed[i];
          instanceData[base + 4] = shades[i];
          instanceData[base + 5] = phases[i];
        }
      }

      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      if (useWebGL) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.uniform2f(uResLoc, width, height);
        gl.uniform1f(uTimeLoc, t);
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, instanceData);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, ORB_COUNT);
      } else if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx2d.clearRect(0, 0, width, height);
        for (let i = 0; i < ORB_COUNT; i++) {
          const a = alphaSmoothed[i];
          if (a < 0.02) continue;
          ctx2d.beginPath();
          ctx2d.arc(posX[i], posY[i], radii[i], 0, Math.PI * 2);
          ctx2d.fillStyle = `rgba(22, 30, 26, ${a.toFixed(3)})`;
          ctx2d.fill();
        }
      }
    }

    // Re-sample when fonts finish loading or language changes
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('portfolio:langchange', () => {
      updateTargetsFromSlot(activeSlot, true);
    });

    const start = () => {
      resize();
      rafId = requestAnimationFrame(tick);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }

    return {
      refresh() {
        updateTargetsFromSlot(activeSlot, true);
      },
      destroy() {
        cancelAnimationFrame(rafId);
        canvas.remove();
        document.documentElement.classList.remove('orb-type-active');
      },
    };
  }

  window.orbTypography = createOrbTypography();
})();
