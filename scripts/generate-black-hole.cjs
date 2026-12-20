const fs = require("node:fs");
const zlib = require("node:zlib");
const path = require("node:path");

function hash(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}
function noise(x,y) {
  const a=Math.floor(x), b=Math.floor(y);
  let u=x-a, v=y-b; u=u*u*(3-2*u); v=v*v*(3-2*v);
  return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v;
}
function crc(buf) {
  let c=0xffffffff;
  for (const b of buf) { c ^= b; for(let k=0;k<8;k++) c=(c>>>1)^((c&1)?0xedb88320:0); }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type,data) {
  const t=Buffer.from(type), len=Buffer.alloc(4), sum=Buffer.alloc(4);
  len.writeUInt32BE(data.length); sum.writeUInt32BE(crc(Buffer.concat([t,data])));
  return Buffer.concat([len,t,data,sum]);
}
function render(w,h,name) {
  const pixels=new Float64Array(w*h);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const dx=x/h-1.69, dy=y/h-0.43, r=Math.hypot(dx,dy);
    const theta=Math.atan2(dy,dx);
    const radius=0.265;
    const q=dy+0.20*dx;
    const er=Math.hypot(dx,q/0.205);
    const grain=hash(x+19,y+37);
    let light=2+grain*2;
    // Fine, curved strands of the lensed accretion disk.
    const edge=r-radius;
    if(edge>0) {
      const angle=theta+Math.PI;
      const strand=noise(edge*190+Math.sin(angle*5)*1.2,angle*3);
      const fine=noise(edge*630+Math.sin(angle*8)*2,angle*9);
      const upper=dy<0 ? 1 : 0.64;
      light += upper * Math.exp(-edge/0.033) * (90+110*strand+45*fine);
      light += upper * 155*Math.exp(-Math.pow((edge-0.006)/0.005,2));
      light += 85*Math.exp(-Math.pow((edge-0.0018)/0.0018,2));
    }
    if(er>0.28 && er<1.2) {
      const a=Math.atan2(q/0.205,dx);
      const flow=noise(er*115+2*Math.sin(a*5),a*6);
      const wisps=noise(er*320+4*Math.sin(a*8),a*13);
      const fade=Math.min(1,(er-0.28)*18)*Math.max(0,1-er/1.2);
      const front = r >= radius ? 1 : Math.max(0, Math.min(1, (q-0.055)/0.065));
      light += front*fade*(65+190*flow+65*wisps)*(0.65+0.35*Math.cos(a-0.3));
    }
    if(r<radius && q<0.055) light=2+grain*1.5;
    pixels[y*w+x]=light;
  }
  let seed=129815;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  for(let i=0;i<w*h/420;i++) {
    const x=rand()*w,y=rand()*h;
    if(Math.hypot(x/h-1.69,y/h-0.43)<0.31) continue;
    const power=18+rand()*85, size=0.35+rand()*0.55;
    for(let yy=Math.max(0,Math.floor(y)-2);yy<Math.min(h,Math.floor(y)+3);yy++)
      for(let xx=Math.max(0,Math.floor(x)-2);xx<Math.min(w,Math.floor(x)+3);xx++)
        pixels[yy*w+xx]+=power*Math.exp(-((xx-x)**2+(yy-y)**2)/(2*size*size));
  }
  const raw=Buffer.alloc(h*(1+w*3));
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const v=Math.min(255,Math.max(0,Math.round(pixels[y*w+x])));
    const o=y*(1+w*3)+1+x*3; raw[o]=raw[o+1]=raw[o+2]=v;
  }
  const ih=Buffer.alloc(13); ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;
  fs.mkdirSync(path.dirname(name),{recursive:true});
  fs.writeFileSync(name,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ih),chunk("IDAT",zlib.deflateSync(raw,{level:9})),chunk("IEND",Buffer.alloc(0))]));
}
render(1440,760,"public/images/black-hole.png");
render(720,380,"public/images/black-hole-low.png");
