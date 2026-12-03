/* Blue meshy WebGL2 background (ported from blue-meshy-background.tsx). Runs at low res, 30fps, pauses when hidden. */
/* Blue meshy WebGL2 background — ported from blue-meshy-background.tsx */
(function(){
var ZOOM=0.3,BASE_AMP=0.2,RAND_AMP=0.15,WAVE_F=4.0,TIME_F=0.25,SWIRL=1.2,SWIRL_T=5.0,NOISE_SWIRL=0.2,OCT=5,SCALE=0.35;
var C=[[0,.02,.05],[0,.04,.08],[0,.06,.12],[0,.08,.18],[0,.1,.24],[0,.14,.32],[0,.2,.4],[0,.24,.48],[0,.3,.55],[.05,.35,.6],[.08,.4,.65],[.1,.45,.7],[.15,.5,.75],[.2,.58,.8],[.25,.65,.85],[.3,.72,.9],[.4,.78,.92],[.5,.85,.95],[.7,.9,.97],[.85,.95,1]];
function f(n){return n.toFixed(4)}
var pal=C.map(function(c){return 'vec3('+f(c[0])+','+f(c[1])+','+f(c[2])+')'}).join(',\n');
var FS='#version 300 es\nprecision highp float;out vec4 outColor;uniform vec2 uResolution;uniform float uTime;\n#define NUM_COLORS 20\nvec3 seaColors[NUM_COLORS]=vec3[]('+pal+');\n'+
'vec3 permute(vec3 x){return mod(((x*34.0)+1.0)*x,289.0);}\n'+
'float noise2D(vec2 v){const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.0);vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);m=m*m;m=m*m;vec3 x=2.0*fract(p*C.www)-1.0;vec3 h=abs(x)-0.5;vec3 ox=floor(x+0.5);vec3 a0=x-ox;m*=1.792843-0.853734*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.0*dot(m,g);}\n'+
'float fbm(vec2 st){float value=0.0;float amplitude=0.5;float freq=1.0;for(int i=0;i<'+OCT+';i++){value+=amplitude*noise2D(st*freq);freq*=2.0;amplitude*=0.5;}return value;}\n'+
'void main(){vec2 uv=(gl_FragCoord.xy/uResolution.xy)*2.0-1.0;uv.x*=uResolution.x/uResolution.y;uv*=float('+f(ZOOM)+');float t=uTime*float('+f(TIME_F)+');float waveAmp=float('+f(BASE_AMP)+')+float('+f(RAND_AMP)+')*noise2D(vec2(t,27.7));float waveX=waveAmp*sin(uv.y*float('+f(WAVE_F)+')+t);float waveY=waveAmp*sin(uv.x*float('+f(WAVE_F)+')-t);uv.x+=waveX;uv.y+=waveY;float r=length(uv);float angle=atan(uv.y,uv.x);float swirlStrength=float('+f(SWIRL)+')*(1.0-smoothstep(0.0,1.0,r));angle+=swirlStrength*sin(uTime+r*float('+f(SWIRL_T)+'));uv=vec2(cos(angle),sin(angle))*r;float n=fbm(uv);n+=float('+f(NOISE_SWIRL)+')*sin(t+n*3.0);float noiseVal=0.5*(n+1.0);float idx=clamp(noiseVal,0.0,1.0)*float(NUM_COLORS-1);int iLow=int(floor(idx));int iHigh=int(min(float(iLow+1),float(NUM_COLORS-1)));float fr=fract(idx);vec3 color=mix(seaColors[iLow],seaColors[iHigh],fr);if(iLow==0&&iHigh==0){outColor=vec4(color,0.0);}else{outColor=vec4(color,1.0);}}';
var VS='#version 300 es\nin vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.0,1.0);}';
var cv=document.getElementById('bgfx');if(!cv)return;
var gl=cv.getContext('webgl2',{alpha:true});if(!gl)return; /* CSS gradient on <html> is the fallback */
function sh(type,s){var o=gl.createShader(type);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null}return o}
var vs=sh(gl.VERTEX_SHADER,VS),fs=sh(gl.FRAGMENT_SHADER,FS);if(!vs||!fs)return;
var pg=gl.createProgram();gl.attachShader(pg,vs);gl.attachShader(pg,fs);gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pg));return}
gl.useProgram(pg);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
var vao=gl.createVertexArray();gl.bindVertexArray(vao);var vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
var loc=gl.getAttribLocation(pg,'aPosition');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
var uR=gl.getUniformLocation(pg,'uResolution'),uT=gl.getUniformLocation(pg,'uTime');
var t0=performance.now(),raf=0,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){var w=Math.max(2,Math.round(innerWidth*SCALE)),h=Math.max(2,Math.round(innerHeight*SCALE));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function draw(now){size();gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,((now||performance.now())-t0)*.001);gl.drawArrays(gl.TRIANGLES,0,6)}
var last=0;function loop(now){if(now-last>=33){last=now;draw(now)}raf=requestAnimationFrame(loop)} /* ~30fps cap */
function run(){cancelAnimationFrame(raf);if(still||document.hidden){draw(t0+4000);return}raf=requestAnimationFrame(loop)}
addEventListener('resize',function(){draw()});document.addEventListener('visibilitychange',run);run();
})();
