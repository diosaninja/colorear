'use strict';

const effects = [
  ['glitter','Purpurina',1.1,.86], ['metal','Metálico',1.15,.93],
  ['grain','Acuarela granulada',1.7,.54], ['paper','Textura de papel',1.5,.82],
  ['sparkle','Brillos decorativos',1.65,.9]
];
const frames = [
  ['', 'Sin marco'], ['minimal','Minimalista'], ['floral','Floral'],
  ['japanese','Japonés'], ['elegant','Elegante']
];

function effectPattern(ctx,key,color,intensity=1){
  if(intensity===0)return null;
  const tile=document.createElement('canvas');
  const size=key==='sparkle'?32:24;
  tile.width=tile.height=size;
  const g=tile.getContext('2d');
  const rgb='rgb('+color.join(',')+')';
  let state=13;
  function random(){
    state=(1664525*state+1013904223)>>>0;
    return state/4294967296;
  }
  if(key==='metal'){
    const sheen=g.createLinearGradient(0,0,0,size);
    const tint=target=>'rgb('+color.map((value,i)=>Math.round(value+(target[i]-value)*intensity)).join(',')+')';
    const shadow=tint([48,33,59]);
    sheen.addColorStop(0,shadow);
    sheen.addColorStop(.24,rgb);
    sheen.addColorStop(.47,tint([255,250,240]));
    sheen.addColorStop(.57,rgb);
    sheen.addColorStop(1,shadow);
    g.fillStyle=sheen;g.fillRect(0,0,size,size);
  }else{
    const base={glitter:.64,grain:.13,paper:.47,sparkle:.32};
    g.fillStyle=rgb;g.globalAlpha=1-(1-base[key])*intensity;g.fillRect(0,0,size,size);
    const count={glitter:72,grain:135,paper:110,sparkle:9}[key];
    for(let i=0;i<count;i++){
      const x=random()*size,y=random()*size;
      const light=random()>.55;
      const dot=.45+random()*(key==='grain'?1.3:1);
      g.globalAlpha=(.17+random()*.77)*intensity;
      g.fillStyle=key==='grain'?rgb:light?'#fffdf4':rgb;
      g.fillRect(x,y,dot,key==='paper'?.75:dot);
    }
    if(key==='sparkle'){
      g.globalAlpha=.95*intensity;g.fillStyle='#fffef9';
      for(const [x,y,r] of [[7,8,4.5],[23,19,6],[10,26,2.5]]){
        g.beginPath();
        g.moveTo(x,y-r);g.lineTo(x+r*.23,y-r*.25);g.lineTo(x+r,y);
        g.lineTo(x+r*.23,y+r*.25);g.lineTo(x,y+r);g.lineTo(x-r*.23,y+r*.25);
        g.lineTo(x-r,y);g.lineTo(x-r*.23,y-r*.25);g.closePath();g.fill();
      }
    }
  }
  return ctx.createPattern(tile,'repeat');
}

function drawDecoration(ctx,width,height,style){
  if(!style)return;
  const unit=Math.min(width,height)/400;
  const W=width/unit,H=height/unit;
  ctx.save();ctx.scale(unit,unit);
  ctx.lineJoin='round';ctx.lineCap='round';
  const edge=(margin,line,color)=>{
    ctx.strokeStyle=color;ctx.lineWidth=line;
    ctx.strokeRect(margin,margin,W-2*margin,H-2*margin);
  };
  const bead=(x,y,r,color)=>{
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  };
  if(style==='minimal')edge(8,2.6,'#654f65');
  if(style==='floral'){
    edge(8,1.8,'#70866d');
    for(const [x,y] of [[15,15],[W-15,15],[15,H-15],[W-15,H-15]]){
      for(let i=0;i<5;i++){
        const angle=i*2*Math.PI/5;
        bead(x+Math.cos(angle)*6,y+Math.sin(angle)*6,4.5,'#c47d9d');
      }
      bead(x,y,3.4,'#eec67d');
    }
  }
  if(style==='japanese'){
    edge(7,3.6,'#a23b46');edge(13,1.2,'#bf8b54');
    for(const [x,y] of [[13,13],[W-13,13],[13,H-13],[W-13,H-13]]){
      ctx.fillStyle='#a23b46';ctx.fillRect(x-4,y-4,8,8);
      bead(x,y,2.1,'#f1d3a0');
    }
  }
  if(style==='elegant'){
    edge(6,1,'#6f5433');edge(10,2.1,'#a77e45');
    for(const [x,y] of [[10,10],[W-10,10],[10,H-10],[W-10,H-10],[W/2,10],[W/2,H-10]]){
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);
      ctx.fillStyle='#a77e45';ctx.fillRect(-4,-4,8,8);ctx.restore();
    }
  }
  ctx.restore();
}

async function canvasPDF(canvas){
  const jpeg=await toBlob(canvas,'image/jpeg',.96);
  const {width,height}=canvas;
  const scale=559/Math.max(width,height);
  const pageWidth=(width*scale+36).toFixed(3);
  const pageHeight=(height*scale+36).toFixed(3);
  const stream='q '+(width*scale).toFixed(3)+' 0 0 '+(height*scale).toFixed(3)+' 18 18 cm /Drawing Do Q\n';
  const parts=[];
  const offsets=[0];
  let length=0;
  function append(part){parts.push(part);length+=typeof part==='string'?part.length:part.size;}
  function start(){offsets.push(length);append((offsets.length-1)+' 0 obj\n');}
  function end(){append('\nendobj\n');}
  append('%PDF-1.4\n');
  start();append('<< /Type /Catalog /Pages 2 0 R >>');end();
  start();append('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');end();
  start();append('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pageWidth+' '+pageHeight+'] /Resources << /XObject << /Drawing 4 0 R >> >> /Contents 5 0 R >>');end();
  start();append('<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.size+' >>\nstream\n');append(jpeg);append('\nendstream');end();
  start();append('<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');end();
  const xref=length;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(offset=>append(String(offset).padStart(10,'0')+' 00000 n \n'));
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}
