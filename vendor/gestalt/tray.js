const g=[1,1],i=16;function x(r){const s=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("d",r);const t=s.getPointAtLength(0).x,a=100-2*t,e=(a+s.getTotalLength()/4)/2,n=new Float32Array(i+1);for(let o=0;o<i;o++){let c=a,p=e;const l=t*o/i;for(let d=0;d<18;d++){const h=(c+p)/2,f=s.getPointAtLength(h);100-f.x-f.y>l?c=h:p=h}n[o]=s.getPointAtLength((c+p)/2).y/t}return{offsets:n,extentPerRadius:t/20,span:0,bounds:[...g]}}function m(r,s){const t=[],a=s.length-1;for(let e=-a;e<=a;e++){const n=s[Math.abs(e)]*r,o=n+Math.abs(e)*r/a;t.push(e<0?{x:n,y:o}:{x:o,y:n})}return t}function b(r,s){const{width:t,height:a}=r.getBoundingClientRect(),e=Math.sqrt(t*a);if(!e)return null;const n=parseFloat(getComputedStyle(r.closest(".portrait")).borderImageWidth)/2;return s.span=2*n*s.extentPerRadius/e,{side:e,halfWidth:t/e,halfHeight:a/e}}function M(r,s,t,a){const e=t?.bounds??g,n=Math.abs(r)-e[0],o=Math.abs(s)-e[1],c=Math.max(n,o);let p=c,l=0;if(t&&Math.abs(n-o)<t.span&&c>-t.span){const h=Math.abs(n-o)/t.span*i,f=Math.min(i-1,Math.floor(h)),u=t.offsets[f+1]-t.offsets[f];l=i*u,p+=t.span*(t.offsets[f]+(h-f)*u)}const d=Math.sqrt((1+l)**2+l**2);return a&&(a[0]=Math.sign(r)*(n>=o?1+l:-l)/d,a[1]=Math.sign(s)*(n>=o?-l:1+l)/d),p/d}const y=`
uniform vec2 trayBounds;
uniform float cornerSpan, cornerOffsets[${i+1}];
vec2 wallProfile(vec2 p) {
  vec2 sides = abs(p) - trayBounds;
  float major = max(sides.x, sides.y), diff = abs(sides.x - sides.y);
  float gap = major;
  if (diff >= cornerSpan || major <= -cornerSpan) return vec2(gap, 1.);
  float t = diff / cornerSpan * ${i}.;
  int i = min(int(t), ${i-1});
  float delta = cornerOffsets[i + 1] - cornerOffsets[i];
  float slope = delta * ${i}.;
  return vec2(gap + cornerSpan * (cornerOffsets[i] + (t-float(i)) * delta),
              length(vec2(1.+slope, slope)));
}
float wallDistance(vec2 p) {
  vec2 profile = wallProfile(p);
  return profile.x / profile.y;
}`;export{m as cornerQuadrant,b as measureTray,y as perimeterShader,x as readPanelCorner,M as wallDistance};
