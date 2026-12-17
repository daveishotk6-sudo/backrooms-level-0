import * as THREE from 'three';

const S=4,H=3,T=.3,C=6,R=2,W=3.4,LEN=268,$=id=>document.getElementById(id),rnd=Math.random,touch=matchMedia('(pointer:coarse)').matches;
const hh=(a,b,c)=>{let x=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);x=Math.imul(x^(x>>>13),1274126177);x^=x>>>16;return(x>>>0)/4294967296};
let SD=1+Math.floor(Math.random()*99991);const setSD=v=>{SD=v|0},C3=(r,g,b)=>new THREE.Color(r,g,b),away=(i,j)=>Math.abs(i)>2||Math.abs(j)>2;
const m7=v=>((v%7)+7)%7,m4=v=>((v%4)+4)%4;
const sst=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio,touch?1.5:2));ren.setSize(innerWidth,innerHeight);ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;document.body.prepend(ren.domElement);
const ANI=Math.min(16,ren.capabilities.getMaxAnisotropy());
const SM=o=>new THREE.MeshStandardMaterial(o),BM=c=>new THREE.MeshBasicMaterial({color:c});
function cv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c}
function tx(c,rx,ry){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry===undefined?rx:ry);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;return t}
function bp(t){const b=t.clone();b.colorSpace=THREE.NoColorSpace;b.needsUpdate=true;return b}
function noise(g,w,h,n,a,sz){sz=sz||2;for(let k=0;k<n;k++){g.fillStyle='rgba('+(rnd()<.5?'0,0,0':'255,250,215')+','+rnd()*a+')';g.fillRect(rnd()*w,rnd()*h,.6+rnd()*sz,.6+rnd()*sz)}}
function blot(g,x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba('+col+','+a+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
export {S,H,T,C,R,W,LEN,$,rnd,touch,hh,SD,setSD,C3,away,m7,m4,sst,ren,ANI,SM,BM,cv,tx,bp,noise,blot};
