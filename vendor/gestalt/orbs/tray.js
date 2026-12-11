import{perimeterShader as M}from"../tray.js";const h=[1,1],m=.15,s=.065;function $(t,r,n=h){t/=n[0],r/=n[1];const a=Math.max(0,1-t*t),o=Math.max(0,1-r*r);return a+o>0?2*s*a*o/(a+o):0}function b(t,r,n,a,o=h){t/=o[0],r/=o[1];const e=Math.max(0,1-t*t),u=Math.max(0,1-r*r),x=e+u,l=x?e/x:0,f=x?u/x:0,i=4*s*t*f*f/o[0],y=4*s*r*l*l/o[1],p=Math.sqrt(1+i*i+y*y);return a[0]=i/p,a[1]=y/p,a[2]=1/p,(n-m-2*s*e*f)/p}const c=.012;function B(t,r,n,a=h){const o=m+$(r,n,a),e=o-c;return t<=e?t:o-c/(1+(t-e)/c)}const g=`
${M}
float frontRise(vec2 xy){
  xy /= trayBounds;
  vec2 ab=max(vec2(0.),1.-xy*xy);
  return 2.*${s}*ab.x*ab.y/max(.000001,ab.x+ab.y);
}
vec3 containPoint(vec3 p){
  p.xy=clamp(p.xy,-trayBounds,trayBounds);
  p.xy -= sign(p.xy) * max(0., wallProfile(p.xy).x);
  float roof=${m}+frontRise(p.xy);
  float start=roof-${c};
  if(p.z>start) p.z=roof-${c}/(1.+(p.z-start)/${c});
  return p;
}`;export{B as containDepth,b as frontDistance,$ as frontRise,m as halfDepth,h as squareBounds,g as trayShader};
