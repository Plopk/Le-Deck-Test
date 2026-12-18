/* Shader GLSL bêta 21, extrait sans modification mathématique ; texture historique 65×88. */
(()=>{
const vs="attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}",fs="precision highp float;varying vec2 uv;uniform sampler2D tex;uniform float t;uniform int mode;uniform vec2 touch;uniform float a,b,c,d,e;\nvec3 rgb2hsl(vec3 x){float hi=max(x.r,max(x.g,x.b)),lo=min(x.r,min(x.g,x.b)),delta=hi-lo,l=(hi+lo)*.5,h=0.;if(delta>.0001){if(hi==x.r)h=mod((x.g-x.b)/delta,6.);else if(hi==x.g)h=(x.b-x.r)/delta+2.;else h=(x.r-x.g)/delta+4.;}return vec3(h/6.,delta/max(.0001,1.-abs(2.*l-1.)),l);}\nvec3 hsl(vec3 x){vec3 k=clamp(abs(mod(x.x*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);return x.z+x.y*(k-.5)*(1.-abs(2.*x.z-1.));}\nfloat noise(vec2 p){return sin(p.x*1.7+sin(p.y*2.1))*cos(p.y*1.3+sin(p.x*2.4));}\nvoid main(){vec4 base=texture2D(tex,uv);vec2 p=(uv-.5)*vec2(1.,1.4)+touch*e*.22;float s=t*b;float f=max(.15,d);float n=noise(p*7.*f+vec2(s*.3,-s*.2));vec3 col=base.rgb;vec3 h=rgb2hsl(col);float rad=length(p),ang=atan(p.y,p.x);if(mode==1){float w=pow(.5+.5*sin(rad*34.*f+ang*3.-s*2.+n),5.);float w2=pow(.5+.5*cos(ang*5.+rad*19.*f+s),8.);col=mix(col,vec3(.62,.77,.94),a*(w*.65+w2*.25)*(.4+c*.6));}else if(mode==2){vec2 q=p*38.*f;vec2 g=vec2(1.,1.732);vec2 h1=mod(q,g)-g*.5,h2=mod(q-g*.5,g)-g*.5;vec2 z=dot(h1,h1)<dot(h2,h2)?h1:h2;float hex=max(abs(z.x),dot(abs(z),vec2(.5,.866)));float band=.5+.5*sin(p.x*11.+p.y*7.+s+n*2.);vec3 rainbow=hsl(vec3(fract(band+n*.2+s*.07),c,.58));col=mix(col,rainbow,a*(.2+.65*smoothstep(.15,.48,hex)));}else if(mode==3){h.x=fract(h.x+n*.45*f+s*.10);h.y=clamp(h.y*(1.+c)+c*.22,0.,1.);col=mix(col,hsl(h),a);}else if(mode==4){vec3 neg=1.-col;neg=clamp((neg-.5)*(1.+c)+.5,0.,1.);float w=0.;for(int i=1;i<=5;i++){float j=float(i);w+=sin(p.x*(8.+j*3.)*f+p.y*(5.+j)*f+s*(.5+j*.2)+j);}col=mix(col,neg+vec3(.08,.2,.4)*pow(max(0.,w/5.),2.),a);}else if(mode==5){float shine=pow(.5+.5*sin(p.x*13.+p.y*7.-s*2.+n),8.);col=mix(col,vec3(1.,.79,.25)*(0.72+0.28*h.z)+shine*vec3(.22,.25,.35),a);}gl_FragColor=vec4(clamp(col,0.,1.),base.a);}";
function renderer(canvas){const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL indisponible');function sh(type,src){const x=gl.createShader(type);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);const u=n=>gl.getUniformLocation(prog,n);let ready=false;return {load(im){canvas.width=im.width;canvas.height=im.height;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,config20.cards.filter?gl.LINEAR:gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,config20.cards.filter?gl.LINEAR:gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);ready=true},draw(mat,t,touch){if(!ready)return;gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1i(u('mode'),mat.mode);gl.uniform1f(u('t'),t);gl.uniform2fv(u('touch'),touch);['a','b','c','d','e'].forEach((n,i)=>gl.uniform1f(u(n),mat.values[i]));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}}

const mat=Object.freeze({mode:3,values:Object.freeze([.29,.7,.7,.72,.46])});
const w=65,h=88,base=document.createElement('canvas');base.width=w;base.height=h;
const bg=base.getContext('2d');bg.fillStyle='#d6a5a9';bg.fillRect(0,0,w,h);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=((x*17+y*31)%13)/13;bg.fillStyle='rgba(80,45,20,'+(v*.035)+')';bg.fillRect(x,y,1,1)}
// CPU fallback of the exact mode 3 equations, used only if WebGL is unavailable/lost.
const fract=x=>x-Math.floor(x),clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,k)=>a+(b-a)*k;
function pixel(rgb,u,v,t){
 const [r,g,b]=rgb.map(x=>x/255),hi=Math.max(r,g,b),lo=Math.min(r,g,b),delta=hi-lo,l=(hi+lo)*.5;
 let hue=0;if(delta>.0001){if(hi===r)hue=((g-b)/delta+6)%6;else if(hi===g)hue=(b-r)/delta+2;else hue=(r-g)/delta+4;}
 const [a,speed,c,fineness]=mat.values,s=t*speed,f=Math.max(.15,fineness),px=(u-.5)*7*f+s*.3,py=(v-.5)*1.4*7*f-s*.2;
 const n=Math.sin(px*1.7+Math.sin(py*2.1))*Math.cos(py*1.3+Math.sin(px*2.4));
 hue=fract(hue/6+n*.45*f+s*.10);const sat=clamp(delta/Math.max(.0001,1-Math.abs(2*l-1))*(1+c)+c*.22);
 return [0,4,2].map((k,i)=>Math.round(clamp(mix([r,g,b][i],l+sat*(clamp(Math.abs(((hue*6+k)%6)-3)-1)-.5)*(1-Math.abs(2*l-1)),a))*255));
}
const out=document.createElement('canvas');out.width=w;out.height=h;
const ctx=out.getContext('2d'),original=bg.getImageData(0,0,w,h),image=ctx.createImageData(w,h);
let r=null,mode='raster',glCanvas=document.createElement('canvas'),elapsed=0,last=null,lastDraw=-Infinity,lastEnabled=null,hadTarget=false;
try{r=renderer(glCanvas);r.load(base);mode='webgl'}catch{}
glCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();r=null;mode='raster';lastDraw=-Infinity});
function paint(t){
 if(r){try{r.draw(mat,t,[0,0]);ctx.clearRect(0,0,w,h);ctx.drawImage(glCanvas,0,0)}catch{r=null;mode='raster'}}
 if(!r){for(let i=0;i<w*h;i++){let p=i*4,[a,b,c]=pixel([original.data[p],original.data[p+1],original.data[p+2]],(i%w+.5)/w,1-(Math.floor(i/w)+.5)/h,t);image.data[p]=a;image.data[p+1]=b;image.data[p+2]=c;image.data[p+3]=255}ctx.putImageData(image,0,0);}
 paintTargets();
 document.body.dataset.material35=mode;
}
// Each destination has a persistent canvas. No changing data URL or text background-clip.
function targets(){
 return [...document.querySelectorAll('body[data-view=list][data-category34=major] .line:not(.locked),body[data-view=list][data-category34=major] .category-banner,#modal[open] .hd-card[data-material=major]:not(.effect-copy35) .hd-surface')];
}
function paintTargets(){
 for(const target of targets()){
  const text=target.classList.contains('category-text35'),row=target.classList.contains('line');
  let c=target.querySelector(':scope > canvas.poly36');
  if(!c){c=document.createElement('canvas');c.className='poly36';c.setAttribute('aria-hidden','true');target.prepend(c);target.classList.add('poly36-ready')}
  const cw=text?Math.max(1,Math.ceil(target.clientWidth*2)):w,ch=text?Math.max(1,Math.ceil(target.clientHeight*2)):h;
  if(c.width!==cw)c.width=cw;if(c.height!==ch)c.height=ch;
  const g=c.getContext('2d');if(!g)continue;
  g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);g.imageSmoothingEnabled=false;
  if(text){
   const style=getComputedStyle(target);g.font=style.fontWeight+' '+(parseFloat(style.fontSize)*2)+'px '+style.fontFamily;
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(target.textContent,cw/2,ch/2,cw);
   g.globalCompositeOperation='source-in';g.drawImage(out,0,0,cw,ch);g.globalCompositeOperation='source-over';
  }else{
   g.drawImage(out,0,0,cw,ch);
   if(row){const shade=g.createLinearGradient(0,0,0,ch);shade.addColorStop(0,'#ffffff44');shade.addColorStop(1,'#ffffff18');g.fillStyle=shade;g.fillRect(0,0,cw,ch)}
  }
 }
}
let previousTargets=[];
function frame(now){
 requestAnimationFrame(frame);const enabled=DeckMotion.enabled(),active=targets();
 if(document.hidden||!active.length){last=null;hadTarget=false;previousTargets=[];return}
 const changed=active.length!==previousTargets.length||active.some((el,i)=>el!==previousTargets[i]);
 if(last!==null&&enabled)elapsed+=Math.min(.10,(now-last)/1000);last=now;
 if(!hadTarget||changed||lastEnabled!==enabled||enabled&&now-lastDraw>=50){paint(enabled?elapsed:0);lastDraw=now;lastEnabled=enabled;hadTarget=true;previousTargets=active;}
}
paint(0);
window.DeckMaterials35=Object.freeze({mat,pixel,paint,refresh:paintTargets,get mode(){return mode}});
requestAnimationFrame(frame);
})();
