import{createProgram as K}from"../gl-program.js";import{perimeterShader as ie}from"../tray.js";import{createLens as se,lensPacking as fe,focusShader as ce,softwareFocus as de,edgeCoverageShader as ue,edgeOpacity as pe}from"./focus.js";const he=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec2 materialUV;
layout(location=2) in float edgeOffset;
layout(location=3) in vec2 slope;
out vec2 tilt;
out float outwardReach;
uniform sampler2D capture;
out vec2 sampleUV;
out vec3 displaced;
out float relief;
void main(){
  tilt=slope;
  outwardReach=edgeOffset;
  sampleUV=materialUV;
  vec2 depthUV=vec2((2.1+.8*sampleUV.x)/3.,.1+.8*sampleUV.y);
  relief=textureLod(capture,depthUV,0.).r*1.4-.6+position.z;
  displaced=position;
  gl_Position=vec4(position.x,-position.y,-relief*.5,1.);
}`,me=`#version 300 es
precision highp float;
uniform sampler2D capture;
in vec2 tilt;
in float outwardReach;
in vec2 sampleUV;
uniform vec2 canvasBounds;
${ie}
${ce}
in vec3 displaced;
in float relief;
out vec4 color;
void main(){
  vec2 uv=vec2(2.*sampleUV.x/3.,sampleUV.y);
  float wall=wallDistance(displaced.xy*canvasBounds);
  vec3 n=normalize(vec3(-tilt,1.));
  float hand=.29*(dot(n,normalize(vec3(-.48,-.50,.72)))-.72/length(vec3(-.48,-.50,.72)));
  vec3 world=vec3(displaced.xy,relief);
  float distanceToWall=wall-outwardReach;
  vec2 dx=dFdx(uv), dy=dFdy(uv), texels=vec2(textureSize(capture,0));
  float light;
  // Integrate the weave over the pixel where the edge rolls away from the eye.
  // At native scale keep the individual yarns sharp.
  float footprint=max(length(dx*texels),length(dy*texels));
  if(footprint>1.){
    float spread=.25*smoothstep(1.,2.,footprint);
    // Collapsed triangles in the overscan skirt must not sample the adjacent relief tile.
    dx=clamp(dx,-8./texels,8./texels);
    dy=clamp(dy,-8./texels,8./texels);
    vec2 a=spread*(dx+dy), b=spread*(dx-dy);
    light=.25*(textureLod(capture,uv+a,0.).r+textureLod(capture,uv-a,0.).r+
               textureLod(capture,uv+b,0.).r+textureLod(capture,uv-b,0.).r);
  }else{
    light=textureLod(capture,uv,0.).r;
  }
  float value=clamp(light+hand,0.,1.);
  ${fe}
  ${ue}

}`;function le(e,t){const u=K(e,he,me),v=e.createVertexArray();e.bindVertexArray(v);function l(r,b,m,A){const R=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,R),e.bufferData(e.ARRAY_BUFFER,b,A),e.enableVertexAttribArray(r),e.vertexAttribPointer(r,m,e.FLOAT,!1,0,0),R}const p=l(0,t.position,3,e.DYNAMIC_DRAW),h=l(3,t.slope,2,e.DYNAMIC_DRAW),O=l(2,t.edgeOffset,1,e.DYNAMIC_DRAW),E=l(1,t.uv,2,e.DYNAMIC_DRAW);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.faces,e.STATIC_DRAW);const Y=se(e,K),M=e.createTexture();e.bindTexture(e.TEXTURE_2D,M),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(const r of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,r,e.CLAMP_TO_EDGE);const T=e.getUniformLocation(u,"canvasBounds"),I=e.getUniformLocation(u,"trayBounds"),P=e.getUniformLocation(u,"cornerSpan");e.useProgram(u),e.uniform1fv(e.getUniformLocation(u,"cornerOffsets[0]"),t.corner.offsets);let f=-1;e.enable(e.DEPTH_TEST);let U,y,c=0,d=0;return(r,b)=>{if(Y.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.useProgram(u),e.bindVertexArray(v),e.bindBuffer(e.ARRAY_BUFFER,p),e.bufferSubData(e.ARRAY_BUFFER,0,t.position),e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferSubData(e.ARRAY_BUFFER,0,t.slope),e.bindBuffer(e.ARRAY_BUFFER,O),e.bufferSubData(e.ARRAY_BUFFER,0,t.edgeOffset),f!==t.revision&&(e.bindBuffer(e.ARRAY_BUFFER,E),e.bufferSubData(e.ARRAY_BUFFER,0,t.uv),e.uniform2fv(T,t.canvasBounds),e.uniform2fv(I,t.corner.bounds),e.uniform1f(P,t.corner.span),f=t.revision),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,M),U!==b||y!==r){const m=r.videoWidth||r.naturalWidth,A=r.videoHeight||r.naturalHeight;(m!==c||A!==d)&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,m,A,0,e.RGBA,e.UNSIGNED_BYTE,null),c=m,d=A),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r),U=b,y=r}e.drawElements(e.TRIANGLES,t.faces.length,e.UNSIGNED_SHORT,0),Y.present()}}function Ee(e,t){const u=e.getContext("2d",{alpha:!0});if(!u)throw Error("No canvas renderer available");const{position:v,faces:l,uv:p}=t,h=document.createElement("canvas"),O=h.getContext("2d",{willReadFrequently:!0});let E,Y,M,T,I;function P(R,X){const L=Math.max(0,Math.min(T-1.0001,R*T-.5)),i=Math.max(0,Math.min(I-1.0001,X*I-.5)),x=Math.floor(L),C=Math.floor(i),a=4*(C*T+x),n=a+4*T,o=L-x,s=i-C;return(1-s)*(E[a]+o*(E[a+4]-E[a]))+s*(E[n]+o*(E[n+4]-E[n]))}const f=new Float32Array(v.length/3*2),U=new Float32Array(v.length/3),y=new Float32Array(v.length/3);let c,d,r,b,m,A=-1;return(R,X)=>{const L=Math.min(R.videoHeight||R.naturalHeight,Math.max(e.width,e.height));h.height!==L&&(h.height=L,h.width=Math.round(1.5*L),M=null),(M!==R||Y!==X)&&(T=h.width,I=h.height,O.drawImage(R,0,0,T,I),E=O.getImageData(0,0,h.width,h.height).data,M=R,Y=X);const i=e.width,x=e.height;if((!c||c.width!==i||c.height!==x)&&(c=u.createImageData(i,x),d=new Float32Array(i*x),r=new Float32Array(d.length),b=new Float32Array(d.length),m=new Float32Array(d.length),A=-1),A!==t.revision){for(let a=0;a<x;a++)for(let n=0;n<i;n++)m[a*i+n]=t.distance(2*(n+.5)/i-1,2*(a+.5)/x-1);A=t.revision}const C=2*t.canvasBounds[0]/i;c.data.fill(0),d.fill(-1/0);for(let a=0;a<y.length;a++){const n=a*3,o=a*2,s=t.slope[o],B=t.slope[o+1];U[a]=74/Math.hypot(.48,.5,.72)*((.48*s+.5*B+.72)/Math.hypot(s,B,1)-.72),f[o]=(1+v[n])*i*.5,f[o+1]=(1+v[n+1])*x*.5,y[a]=P((2.1+.8*p[a*2])/3,.1+.8*p[a*2+1])*1.4/255-.6+v[n+2]}for(let a=0;a<l.length;a+=3){const n=l[a],o=l[a+1],s=l[a+2],B=f[2*n],W=f[2*n+1],G=f[2*o],H=f[2*o+1],_=f[2*s],F=f[2*s+1],Q=Math.max(0,Math.floor(Math.min(B,G,_))),Z=Math.min(i-1,Math.ceil(Math.max(B,G,_))),g=Math.max(0,Math.floor(Math.min(W,H,F))),ee=Math.min(x-1,Math.ceil(Math.max(W,H,F))),j=(H-F)*(B-_)+(_-G)*(W-F);if(!(Math.abs(j)<1e-4))for(let N=g;N<=ee;N++)for(let V=Q;V<=Z;V++){const D=((H-F)*(V+.5-_)+(_-G)*(N+.5-F))/j,w=((F-W)*(V+.5-_)+(B-_)*(N+.5-F))/j,S=1-D-w;if(D<0||w<0||S<0)continue;const z=N*i+V,q=D*y[n]+w*y[o]+S*y[s];if(q<d[z])continue;const te=D*t.edgeOffset[n]+w*t.edgeOffset[o]+S*t.edgeOffset[s],J=pe(m[z]-te,q,C);if(J<.5)continue;d[z]=q;const ae=D*p[2*n]+w*p[2*o]+S*p[2*s],ne=D*p[2*n+1]+w*p[2*o+1]+S*p[2*s+1],re=D*U[n]+w*U[o]+S*U[s],oe=P(2*ae/3,ne)+re,k=4*z,$=c.data;$[k]=$[k+1]=$[k+2]=oe,$[k+3]=J}}de(c,d,m,r,b),u.putImageData(c,0,0)}}export{le as gpuRenderer,Ee as softwareRenderer};
