import{perimeterShader as r}from"../tray.js";import{halfDepth as h,trayShader as v}from"./tray.js";import{aperture as c,apertureScale as d,cameraHeight as f,focusHeight as u,maxBlur as l,smallBlurFraction as p,middleBlurFraction as m}from"./lens.js";import{lightX as a,lightY as i,bandThreshold as n}from"./light.js";import{contactCount as e}from"./physics.js";const g=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 center;
${Array.from({length:e},(o,t)=>`layout(location=${2+t}) in vec3 hit${t};`).join(`
`)}
layout(location=${2+e}) in vec3 oldCenter;
${Array.from({length:e},(o,t)=>`layout(location=${3+e+t}) in vec3 oldHit${t};`).join(`
`)}
layout(location=${3+2*e}) in vec2 instanceInfo;
uniform bool lightPass;
uniform float fraction;
// World units to clip space on each axis, so a rectangular canvas stays isotropic.
uniform vec2 trayScale;
out vec3 surfaceNormal;
out vec2 motion;
out float depth;
flat out float objectId;

${v}
// The contact patch becomes planar at the collision midpoint. Displaced
// material swells around its shoulders, leaving the opposite side round.
vec3 skin(vec3 n, vec3 centerPos, vec3 hits[${e}], out vec3 normal){
  // Approximate the volume of displaced spherical caps, then constrain the
  // expanded sphere against each tangent plane. Adjacent loads share a rim.
  float extra=0.;
  for(int i=0;i<${e};i++) extra+=dot(hits[i],hits[i]);
  float freeRadius=1.+min(.13,.92*extra);
  float r=freeRadius;
  vec3 gradient=vec3(0.);
  for(int i=0;i<${e};i++){
    vec3 hit=hits[i];
    float h=length(hit);
    if(h<.0001) continue;
    float c=dot(n,hit)/h;
    if(c<=0.) continue;
    float c2=c*c;
    float shoulder=freeRadius-.76*h*c2*c2;
    float cap=(1.-h)/c;
    float width=.60*h;
    float blend=max(0.,width-abs(cap-shoulder));
    float radius=min(cap,shoulder)-blend*blend/(4.*width);
    if(radius<r){
      r=radius;
      if(!lightPass){
        float capWeight=clamp(.5+.5*(shoulder-cap)/width,0.,1.);
        float slope=mix(-3.04*h*c*c2,-cap/max(.0001,c),capWeight);
        gradient=slope*(hit/h-c*n);
      }
    }
  }
  // A soft shoulder retains curvature across a flattened contact. Interpolate
  // these radial derivatives with the pose before normalizing for lighting.
  normal=(.32*freeRadius+.68*r)*n-.68*gradient;
  vec3 point=centerPos+instanceInfo.y*n*r;
  return containPoint(point);
}
void main(){
  vec3 contacts[${e}]=vec3[${e}](${Array.from({length:e},(o,t)=>`hit${t}`).join(",")});
  vec3 oldContacts[${e}]=vec3[${e}](${Array.from({length:e},(o,t)=>`oldHit${t}`).join(",")});
  vec3 currentNormal, previousNormal;
  vec3 current=skin(position,center,contacts,currentNormal);
  vec3 previous=skin(position,oldCenter,oldContacts,previousNormal);
  vec3 point=mix(previous,current,fraction);
  objectId=instanceInfo.x;
  if(lightPass){
    gl_Position=vec4((point.xy-point.z*vec2(${a},${i}))/(trayBounds+vec2(.55)),-point.z*.9,1.);
    return;
  }
  surfaceNormal=mix(previousNormal,currentNormal,fraction);
  depth=point.z; objectId=instanceInfo.x;
  motion=(current.xy-previous.xy)*(.5*trayScale);
  gl_Position=vec4(point.xy*trayScale,-point.z*.9,1.);
}`,x=`#version 300 es
precision highp float;
in vec3 surfaceNormal;
in vec2 motion;
in float depth;
flat in float objectId;
uniform bool lightPass;
out vec4 packedSurface;
void main(){
  if(lightPass){packedSurface=vec4(mod(objectId,256.)/255.,floor(objectId/256.)/255.,0.,1.);return;}
  vec3 n=normalize(surfaceNormal);
  vec3 lightDir=normalize(vec3(${a},${i},1.));
  float light=dot(n,lightDir);
  // Store antialiased cel coverage. Cast shadows share the same ink wash.
  float edge=max(.75*fwidth(light),.015);
  float tone=smoothstep(${n}-edge,${n}+edge,light);
  packedSurface=vec4((4.*round(63.*tone)+floor(objectId/256.))/255.,mod(objectId,256.)/255.,clamp(.5+motion*16.,0.,1.));
}`,y=`#version 300 es
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,b=`#version 300 es
precision highp float;
uniform highp sampler2D surface,depthMap,shadowMap,shadowId;
uniform vec2 trayScale;
uniform vec2 pixel;
in vec2 uv;
out vec4 color;
${r}
// Two bits of the coverage byte carry the high bits of the object ID.
float surfaceId(vec4 s){return round(s.g*255.)+256.*mod(round(s.r*255.),4.);}
float blocked(ivec2 at,float receiver,float id){
  ivec2 size=textureSize(shadowMap,0);
  if(any(lessThan(at,ivec2(0))) || any(greaterThanEqual(at,size))) return 0.;
  float caster=dot(round(texelFetch(shadowId,at,0).rg*255.),vec2(1.,256.));
  if(caster==0. || caster==id) return 0.;
  return smoothstep(.00045,.00135,receiver-texelFetch(shadowMap,at,0).r);
}
void main(){
  vec4 c=texture(surface,uv);
  float id=surfaceId(c), tone=floor(round(c.r*255.)/4.)/63.;
  float z=texture(depthMap,uv).r;
  float ink=0., silhouette=0.;
  for(int i=0;i<8;i++){
    float angle=float(i)*.78539816;
    vec2 at=uv+pixel*vec2(cos(angle),sin(angle));
    float other=surfaceId(texture(surface,at));
    float dz=texture(depthMap,at).r-z;
    // Equal-depth contacts share the stroke across the two touching surfaces.
    if(id>0. && other!=id){
      ink+=other==0.?1.:mix(.40,1.,smoothstep(-.004,.004,dz));
      silhouette=max(silhouette,other==0.?1.:smoothstep(.002,.018,dz));
    }
  }
  float coverage=smoothstep(0.,3.,ink);
  float g=252.;
  if(id>0.){
    float height=(.5-z)/.45;
    vec2 lightUV=.5+.5*((uv*2.-1.)/trayScale-height*vec2(${a},${i}))/(trayBounds+vec2(.55));
    // Interpolate visibility only after testing each caster against this receiver.
    vec2 coords=lightUV*vec2(textureSize(shadowMap,0))-.5;
    ivec2 base=ivec2(floor(coords));
    vec2 f=fract(coords);
    float shadow=mix(mix(blocked(base,z,id),blocked(base+ivec2(1,0),z,id),f.x),
                     mix(blocked(base+ivec2(0,1),z,id),blocked(base+ivec2(1),z,id),f.x),f.y);
    // Trace the key light from the receiver to the rounded opening. A deeper
    // receiver sees less of the light when the upstream wall intervenes.
    vec2 xy=(2.*uv-1.)/trayScale;
    float lift=max(0.,${h}-height);
    float rim=wallDistance(xy+lift*vec2(${a},${i}));
    float penumbra=.001+lift*.10;
    float wall=smoothstep(-penumbra,penumbra,rim);
    shadow=max(shadow,.72*wall*smoothstep(0.,.008,lift));
    g=mix(216.,252.,min(tone,1.-shadow));
    g=mix(g,mix(116.,47.,silhouette),coverage);
  }
  color=vec4(g/255.,mod(id,256.)/255.,floor(id/256.)/255.,1.);
}`,s=`
// Blur radii are fractions of the canvas width.
uniform vec2 trayScale;
vec3 apertureRadii(float pixel){
  float reach=max(1.02*pixel,${l}*trayScale.x);
  return vec3(max(.6*pixel,${p}*reach),max(.85*pixel,${m}*reach),reach);
}
float blurSize(float z){
  return trayScale.x*min(${l},${d}*abs(z-${u})/(${f}-z));
}`,$=`#version 300 es
precision highp float;
uniform highp sampler2D scene,surface,depthMap;
uniform vec2 pixel;
uniform float exposure;
${s}
in vec2 uv;
layout(location=0) out vec4 nearLayers;
layout(location=1) out vec4 farLayers;
vec2 velocity(vec2 p){
  return (texture(surface,p).ba-vec2(128./255.))*(exposure/16.);
}
void main(){
  ivec2 size=textureSize(scene,0);
  vec3 center=texelFetch(scene,ivec2(gl_FragCoord.xy),0).rgb;
  if(all(equal(center.gb,vec2(0.)))){nearLayers=vec4(0.);farLayers=vec4(0.,0.,0.,1.);return;}
  vec2 v=velocity(uv);
  float ink=1.-smoothstep(.53,.85,center.r);
  v*=min(1.,mix(.045,2.*pixel.x,ink)/max(.00001,length(v)));
  float total=center.r, weights=1.;
  for(int i=0;i<9;i++){
    vec2 jitter=vec2(float(i%3-1),float((i/3+i%3)%3-1))*.5;
    vec2 pos=(uv+v*(float(i)/8.-.5))*vec2(size)-.5+jitter;
    ivec2 base=ivec2(floor(pos));
    vec2 f=fract(pos);
    for(int j=0;j<4;j++){
      ivec2 offset=ivec2(j%2,j/2);
      vec3 tap=texelFetch(scene,clamp(base+offset,ivec2(0),size-1),0).rgb;
      if(any(notEqual(tap.gb,center.gb))) continue;
      vec2 w=mix(1.-f,f,vec2(offset));
      float weight=w.x*w.y;
      total+=tap.r*weight;
      weights+=weight;
    }
  }
  float height=(.5-texelFetch(depthMap,ivec2(gl_FragCoord.xy),0).r)/.45;
  float value=total/weights;
  vec3 radii=apertureRadii(pixel.x);
  float radius=blurSize(height);
  vec3 blend=clamp((radius-vec3(.45*pixel.x,radii.xy))/(radii-vec3(.45*pixel.x,radii.xy)),0.,1.);
  vec4 layer=vec4(1.-blend.x,blend.x-blend.y,blend.y-blend.z,blend.z);
  vec2 sampleInk=vec2(max(0.,252./255.-value),1.);
  nearLayers=vec4(sampleInk*layer.x,sampleInk*layer.y);
  farLayers=vec4(sampleInk*layer.z,sampleInk*layer.w);
}`,w=`#version 300 es
precision highp float;
uniform highp sampler2D nearLayers, farLayers;
uniform vec2 aperture[${c.length/2}];
${s}
${r}
in vec2 uv;
out vec4 color;
void main(){
  vec2 size=vec2(textureSize(nearLayers,0));
  float pixel=1./size.x;
  // Keep the aperture round when the canvas is wider or taller than it is high.
  vec2 aspect=vec2(1.,size.x/size.y);
  vec3 radii=apertureRadii(pixel);
  if(wallDistance((uv*2.-1.)/trayScale)*(.5*trayScale.x)>1.5*radii.z+2.*pixel){
    color=vec4(0.);return;
  }
  vec2 sharp=textureLod(nearLayers,uv,0.).rg;
  vec2 blurred=vec2(0.);
  if(sharp.y<1.){
    // Filter both ink and its coverage over each sample's aperture footprint.
    // Overlapping footprints integrate thin outlines without stamping copies.
    vec3 lod=max(vec3(0.),log2(radii/(2.7*pixel)));
    for(int i=0;i<${c.length/2};i++){
      vec2 dir=aperture[i]*aspect;
      blurred+=textureLod(nearLayers,uv+dir*radii.x,lod.x).ba;
      blurred+=textureLod(farLayers,uv+dir*radii.y,lod.y).rg;
      blurred+=textureLod(farLayers,uv+dir*radii.z,lod.z).ba;
    }
  }
  float ink=sharp.x+(1.-sharp.y)*blurred.x/max(blurred.y,.0001);
  // The 252 floor is the page itself, so ink alone darkens it.
  color=vec4(0.,0.,0.,clamp(ink*255./252.,0.,1.));
}`;export{x as fragment,w as lens,b as outline,y as quad,$ as shutter,g as vertex};
