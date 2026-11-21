'use strict';

const contourDetails = {
  simple: {resolution:490,threshold:112,smooth:2},
  balanced: {resolution:710,threshold:83,smooth:1},
  detailed: {resolution:980,threshold:62,smooth:1}
};

function scaledCanvas(source,limit){
  const width=source.naturalWidth||source.width;
  const height=source.naturalHeight||source.height;
  const scale=Math.min(1,limit/Math.max(width,height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(width*scale));
  canvas.height=Math.max(1,Math.round(height*scale));
  canvas.getContext('2d').drawImage(source,0,0,canvas.width,canvas.height);
  return canvas;
}

function contourCanvas(source,detail){
  const {resolution,threshold,smooth}=contourDetails[detail];
  const canvas=scaledCanvas(source,resolution);
  const {width,height}=canvas;
  const ctx=canvas.getContext('2d');
  const result=ctx.getImageData(0,0,width,height);
  const rgba=result.data;
  let luma=new Float32Array(width*height);
  for(let i=0;i<luma.length;i++){
    const p=i*4, alpha=rgba[p+3]/255;
    const light=.2126*rgba[p]+.7152*rgba[p+1]+.0722*rgba[p+2];
    luma[i]=255+(light-255)*alpha;
  }
  for(let pass=0;pass<smooth;pass++){
    const blurred=luma.slice();
    for(let y=1;y<height-1;y++){
      for(let x=1;x<width-1;x++){
        const i=y*width+x;
        blurred[i]=(luma[i]*4+2*(luma[i-1]+luma[i+1]+luma[i-width]+luma[i+width])
          +luma[i-width-1]+luma[i-width+1]+luma[i+width-1]+luma[i+width+1])/16;
      }
    }
    luma=blurred;
  }
  const edges=new Uint8Array(width*height);
  for(let y=1;y<height-1;y++){
    for(let x=1;x<width-1;x++){
      const i=y*width+x, a=i-width, b=i+width;
      const dx=luma[a+1]+2*luma[i+1]+luma[b+1]-luma[a-1]-2*luma[i-1]-luma[b-1];
      const dy=luma[b-1]+2*luma[b]+luma[b+1]-luma[a-1]-2*luma[a]-luma[a+1];
      if(dx*dx+dy*dy>=threshold*threshold)edges[i]=1;
    }
  }
  rgba.fill(255);
  for(let y=1;y<height-1;y++){
    for(let x=1;x<width-1;x++){
      const i=y*width+x;
      if(edges[i]||edges[i-1]&&edges[i+1]||edges[i-width]&&edges[i+width]){
        rgba[i*4]=rgba[i*4+1]=rgba[i*4+2]=37;
      }
    }
  }
  ctx.putImageData(result,0,0);
  return canvas;
}

function chooseImport(){
  const content=node('div','','menu');
  const source=(name,hint,id)=>{
    const item=button(name,()=>$(id).click());
    content.append(item,node('p',hint,'picker-hint'));
  };
  source('Fototeca','Elige Fototeca en el selector del iPad.','files');
  source('Archivos o iCloud Drive','Elige Seleccionar archivos o Explorar.','files');
  source('Seleccionar archivo','Formatos compatibles: JPG, JPEG y PNG.','files');
  source('Hacer foto','Usa la cámara si el dispositivo la ofrece.','camera');
  showDialog('Añadir dibujo',content,null,null);
}

async function supportedPhoto(file,camera){
  const bytes=new Uint8Array(await file.slice(0,16).arrayBuffer());
  const png=[137,80,78,71,13,10,26,10].every((byte,i)=>bytes[i]===byte);
  const jpeg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
  const tag=String.fromCharCode(...bytes.slice(4,8));
  const brand=String.fromCharCode(...bytes.slice(8,12));
  const heif=tag==='ftyp'&&['heic','heix','hevc','hevx','mif1','msf1'].includes(brand);
  return png||jpeg||(camera&&heif);
}

let previewRequest=0;
async function previewImport(files,{camera=false,source=null}={}){
  const request=++previewRequest;
  const entries=[];
  for(const file of files){
    try{
      if(!await supportedPhoto(file,camera||Boolean(source)))continue;
      const img=await image(file);
      entries.push({
        file,base:scaledCanvas(img,1400),
        title:source?.title||file.name?.replace(/\.[^.]+$/,'').slice(0,100)||'Foto'
      });
    }catch(error){console.warn(error);}
  }
  if(request!==previewRequest)return;
  if(!entries.length){toast('No se pudo abrir la imagen. Prueba con un JPG o PNG válido.');return;}

  const content=node('div','','import-preview');
  const results=node('div','','preview-grid');
  const modeLabel=node('label','Guardar como');
  const importMode=document.createElement('select');
  importMode.append(option('Imagen original','photo'),option('Plantilla de contornos','contours'));
  importMode.value=source?'contours':'photo';
  modeLabel.append(importMode);
  const detailLabel=node('label','Nivel de detalle');
  const level=document.createElement('select');
  level.append(option('Sencillo','simple'),option('Medio','balanced'),option('Detallado','detailed'));
  level.value='balanced';
  detailLabel.append(level);
  const hint=node('p','','picker-hint');
  const refresh=()=>{
    const convert=importMode.value==='contours';
    detailLabel.hidden=!convert;
    hint.textContent=convert
      ? (source?'Se añadirá una plantilla aparte.':'Se guardarán la imagen original y una plantilla aparte.')
      : 'Comprueba la imagen antes de añadirla a la galería.';
    results.replaceChildren(...entries.map(entry=>{
      const figure=node('figure');
      const preview=scaledCanvas(convert?contourCanvas(entry.base,level.value):entry.base,360);
      preview.setAttribute('role','img');
      preview.setAttribute('aria-label',entry.title);
      figure.append(preview,node('figcaption',entry.title));
      return figure;
    }));
  };
  if(!source)content.append(modeLabel);
  content.append(detailLabel,results,hint);
  if(entries.length<files.length)content.append(node('p','Algunas imágenes no se pudieron abrir.','picker-hint'));
  if(!source)content.append(button(camera?'Repetir foto':'Elegir otras imágenes',()=>$(camera?'camera':'files').click()));
  importMode.onchange=level.onchange=refresh;
  refresh();
  showDialog('Vista previa',content,'Guardar en la galería',async()=>{
    const convert=importMode.value==='contours';
    const additions=[];
    const record=(title,base,extra={})=>({
      id:crypto.randomUUID(),title,base,category:'Importados',updated:Date.now(),...extra
    });
    for(const entry of entries){
      if(!source)additions.push(record(entry.title,await toBlob(entry.base),
        camera||convert?{sourcePhoto:entry.file}:{}));
      if(convert)additions.push(record(entry.title+' · contornos',await toBlob(contourCanvas(entry.base,level.value))));
    }
    const stored=await Promise.all(additions.map(encodeRecord));
    await new Promise((resolve,reject)=>{
      const tx=db.transaction('drawings','readwrite');
      for(const drawing of stored)tx.objectStore('drawings').add(drawing);
      tx.oncomplete=resolve;
      tx.onabort=()=>reject(tx.error);
    });
    drawings.push(...additions);
    mode='all';$('category').value='';$('collectionFilter').value='';render();
    toast(additions.length===1?'Dibujo añadido':additions.length+' dibujos añadidos');
  });
}

function downloadFile(blob,name){
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;link.download=name;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function openExport(){
  if(!active||closing)return;
  const id=active.id;
  const content=node('div','','export-options');
  const type=node('label','Versión');
  const version=document.createElement('select');
  version.append(option('Dibujo coloreado','colored'),option('Original sin colorear','original'));
  type.append(version);
  const formatLabel=node('label','Formato');
  const format=document.createElement('select');
  format.append(option('PNG · sin pérdida','png'),option('PDF','pdf'));
  formatLabel.append(format);
  const frame=node('label','Incluir marco');
  const include=document.createElement('input');
  include.type='checkbox';include.checked=Boolean(active.frameStyle);include.disabled=!active.frameStyle;
  frame.prepend(include);
  content.append(type,formatLabel,frame);
  showDialog('Exportar dibujo',content,'Preparar archivo',async()=>{
    if(active?.id!==id||closing)return;
    showStroke();
    const original=version.value==='original';
    const frameStyle=include.checked?active.frameStyle:'';
    const title=active.title.replace(/[\\/:*?"<>|]/g,'-')+(original?' · original':'');
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d');
    if(original){
      ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
      ctx.drawImage($('ink'),0,0);
      drawDecoration(ctx,w,h,frameStyle);
    }else composite(canvas,ctx,frameStyle);
    const blob=await (format.value==='pdf'?canvasPDF(canvas):toBlob(canvas));
    const file=new File([blob],title+'.'+format.value,{type:blob.type});
    if(active?.id===id&&!$('dialog').open)offerExport(file);
  });
}

function offerExport(file){
  const content=node('div','','menu');
  const shareData={files:[file]};
  content.append(node('p',file.name));
  if(navigator.share&&navigator.canShare?.(shareData)){
    content.append(button('Compartir o guardar en Archivos',async()=>{
      try{await navigator.share(shareData);}
      catch(error){if(error.name!=='AbortError')toast('No se pudo abrir el menú para compartir. Puedes descargar el archivo.');}
    }));
  }
  content.append(button('Descargar '+file.name.split('.').at(-1).toUpperCase(),()=>downloadFile(file,file.name)));
  showDialog('Archivo listo',content,null,null);
}
