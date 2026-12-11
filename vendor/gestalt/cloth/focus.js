const N=1.1,$=.17275,I=.14,S=.022,M=new Float32Array(48);for(let e=0;e<M.length/2;e++){const o=Math.sqrt((e+.5)/(M.length/2)),a=e*Math.PI*(3-Math.sqrt(5));M[2*e]=o*Math.cos(a),M[2*e+1]=o*Math.sin(a)}function U(e){return Math.min(.022,.14*Math.abs(e-.17275)/(1.1-e))}const F=.15,_=.24,D=.14,O=`
float clothFocus(float height, float wall) {
  float z = ${.17275} + ${_} * (height - ${F});
  float coc = ${.14} * (z - ${.17275}) / max(.05, ${1.1} - z);
  return clamp(coc, -${.022}, ${.022}) * smoothstep(-${D}, 0., wall);
}
`,X=`
float coc = clothFocus(world.z, wall);
color = vec4(value, .5 + .5 * coc / ${.022}, clamp(.5 + .4*world.z,0.,1.), 1.);
`,l=.33,y=`
float edgeDepth = ${.17275} + ${_} * (min(world.z, ${F}) - ${F} - ${l});
float radius = max(fwidth(distanceToWall), 2.*min(${.022}, ${.14}*abs(edgeDepth-${.17275})/(${1.1}-edgeDepth)));
float t = clamp(distanceToWall/radius,-1.,1.);
float alpha = .5-(asin(t)+t*sqrt(max(0.,1.-t*t)))/3.14159265;
color *= alpha;
`;function C(e,o,a){if(e<=-2*.022)return 255;if(e>=2*.022)return 0;const f=.17275+_*(Math.min(o,F)-F-l),n=Math.max(-1,Math.min(1,e/Math.max(a,2*U(f))));return 255*(.5-(Math.asin(n)+n*Math.sqrt(1-n*n))/Math.PI)}const P=`#version 300 es
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,w=`#version 300 es
precision highp float;
uniform sampler2D scene;
uniform vec2 disk[24],reach;
uniform float maxPixels;
in vec2 uv;
out vec4 color;
void main(){
  vec4 source=textureLod(scene,uv,0.);
  if(source.a<.001){color=vec4(0.);return;}
  vec3 center=source.rgb/source.a;
  float radius=abs(2.*center.g-1.);
  if(radius*maxPixels<.6){color=vec4(vec3(center.r)*source.a,source.a);return;}
  float light=center.r, weight=1.;
  float lod=max(0.,log2(max(1.,radius*maxPixels*.20)));
  for(int i=0;i<24;i++){
    vec2 at=uv+disk[i]*radius*reach;
    vec4 tap=textureLod(scene,at,0.);
    if(tap.a<.001)continue;
    float z=tap.b/tap.a;
    // A nearly focused foreground lip occludes the blurred valley behind it.
    float tipRadius=abs(2.*tap.g/tap.a-1.);
    float differentLayer=smoothstep(.008,.075,abs(z-center.b));
    float coverage=1.-smoothstep(tipRadius,tipRadius+.12,length(disk[i])*radius);
    float w=tap.a*mix(1.,coverage,differentLayer);
    vec4 filtered=textureLod(scene,at,lod);
    light+=w*filtered.r/max(filtered.a,.001);weight+=w;
  }
  color=vec4(vec3(light/weight)*source.a,source.a);
}`;function z(e,o){const a=o(e,P,w);e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"scene"),0),e.uniform2fv(e.getUniformLocation(a,"disk[0]"),M);const f=e.getUniformLocation(a,"reach"),n=e.getUniformLocation(a,"maxPixels"),u=e.createFramebuffer(),T=e.createFramebuffer(),c=e.createRenderbuffer(),v=e.createRenderbuffer(),t=e.createTexture(),h=e.createVertexArray(),E=[e.RGBA8,e.DEPTH_COMPONENT16].map(r=>Array.from(e.getInternalformatParameter(e.RENDERBUFFER,r,e.SAMPLES))),d=E[0].find(r=>r<=4&&E[1].includes(r))??0;let i=0,s=0;function b(){const r=e.drawingBufferWidth,m=e.drawingBufferHeight;if(r!==i||m!==s){i=r,s=m,e.bindFramebuffer(e.FRAMEBUFFER,T),e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,r,m,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.bindFramebuffer(e.FRAMEBUFFER,u);for(const[x,p,R]of[[c,e.RGBA8,e.COLOR_ATTACHMENT0],[v,e.DEPTH_COMPONENT16,e.DEPTH_ATTACHMENT]])e.bindRenderbuffer(e.RENDERBUFFER,x),e.renderbufferStorageMultisample(e.RENDERBUFFER,d,p,r,m),e.framebufferRenderbuffer(e.FRAMEBUFFER,R,e.RENDERBUFFER,x)}e.bindFramebuffer(e.FRAMEBUFFER,u),e.viewport(0,0,r,m)}function A(){e.bindFramebuffer(e.READ_FRAMEBUFFER,u),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,T),e.blitFramebuffer(0,0,i,s,0,0,i,s,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D),e.useProgram(a),e.bindVertexArray(h);const r=.022*Math.sqrt(i*s);e.uniform2f(f,r/i,r/s),e.uniform1f(n,r),e.disable(e.DEPTH_TEST),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}return{bind:b,present:A}}const H=[-.9,-.6,-.3,.3,.6,.9];function L(e,o){const a=Math.max(0,Math.min(1,1+o/D)),f=Math.min(1.1-.05,.17275+_*(e-F));return a*a*(3-2*a)*U(f)}function G(e,o,a,f,n){const{width:u,height:T,data:c}=e,v=Math.sqrt(u*T);for(let t=0;t<o.length;t++)f[t]=Number.isFinite(o[t])?v*L(o[t],a[t]):0;for(let t=0;t<2;t++)for(let h=0;h<T;h++)for(let E=0;E<u;E++){const d=h*u+E,i=d*4;if(!c[i+3])continue;let s=t?n[d]:c[i],b=1;const A=f[d];if(A>.6)for(const r of H){const m=Math.round(r*A),x=t?E:E+m,p=t?h+m:h;if(x<0||x>=u||p<0||p>=T)continue;const R=p*u+x;if(!c[R*4+3]||Math.abs(o[d]-o[R])>.13&&f[R]+.7<Math.abs(m))continue;const B=1-.65*r*r;s+=B*(t?n[R]:c[R*4]),b+=B}t?(c[i]=s/b,c[i+1]=c[i+2]=c[i]):n[d]=s/b}}export{L as clothFocusRadius,z as createLens,y as edgeCoverageShader,C as edgeOpacity,O as focusShader,X as lensPacking,G as softwareFocus};
