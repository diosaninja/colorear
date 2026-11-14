'use strict';
const categories = ['Flores y jardines','Mandalas','Fantasía y paisajes','Motivos japoneses','Casitas y rincones','Frases y lettering','Temporadas y celebraciones','Frases en japonés','Números en japonés','Kanji'];
const names = [
  ['Dalias de primavera','Jardín de margaritas','Ramo silvestre'],
  ['Roseta lunar','Mandala de los vientos','Estrella de cristal'],
  ['Valle de las nubes','Montañas de ensueño','Lago de medianoche'],
  ['Bajo el torii','Atardecer en el Fuji','Faroles del festival'],
  ['La casita del té','Refugio entre pinos','Ventana al jardín'],
  ['Florece','Con calma','Brilla'],
  ['Estrella de invierno','Tarde de otoño','Día de fiesta'],
  [],[],[]
];
const kanjiList = [
  ['春','はる','シュン','haru · shun','«Primavera»','leaves'],
  ['夏','なつ','カ','natsu · ka','«Verano»','sun'],
  ['秋','あき','シュウ','aki · shū','«Otoño»','autumn'],
  ['冬','ふゆ','トウ','fuyu · tō','«Invierno»','snow'],
  ['空','そら','クウ','sora · kū','«Cielo»','cloud'],
  ['海','うみ','カイ','umi · kai','«Mar»','wave'],
  ['雨','あめ','ウ','ame · u','«Lluvia»','drop'],
  ['雪','ゆき','セツ','yuki · setsu','«Nieve»','snow'],
  ['森','もり','シン','mori · shin','«Bosque»','pine'],
  ['山','やま','サン','yama · san','«Montaña»','mountain'],
  ['月','つき','ゲツ','tsuki · getsu','«Luna» · 月曜日 = lunes','moon'],
  ['火','ひ','カ','hi · ka','«Fuego» · 火曜日 = martes','flame'],
  ['水','みず','スイ','mizu · sui','«Agua» · 水曜日 = miércoles','drop'],
  ['木','き','モク','ki · moku','«Árbol» · 木曜日 = jueves','tree'],
  ['金','かね','キン','kane · kin','«Oro, dinero» · 金曜日 = viernes','coin'],
  ['土','つち','ド','tsuchi · do','«Tierra» · 土曜日 = sábado','sprout'],
  ['日','ひ','ニチ','hi · nichi','«Sol, día» · 日曜日 = domingo','sun'],
  ['猫','ねこ','ビョウ','neko · byō','«Gato»','paw'],
  ['犬','いぬ','ケン','inu · ken','«Perro»','paw'],
  ['鳥','とり','チョウ','tori · chō','«Pájaro»','bird'],
  ['魚','さかな','ギョ','sakana · gyo','«Pez»','fish'],
  ['馬','うま','バ','uma · ba','«Caballo»','horseshoe'],
  ['牛','うし','ギュウ','ushi · gyū','«Vaca, buey»','bell'],
  ['心','こころ','シン','kokoro · shin','«Corazón, mente»','heart'],
  ['愛','','アイ','ai','«Amor»','heart'],
  ['夢','ゆめ','ム','yume · mu','«Sueño»','star'],
  ['光','ひかり','コウ','hikari · kō','«Luz»','sparkle'],
  ['幸','しあわせ','コウ','shiawase · kō','«Felicidad»','sparkle'],
  ['笑','わらう','ショウ','warau · shō','«Reír, sonrisa»','smile']
];
const numberList = [
  ['一','いち','ichi'],['二','に','ni'],['三','さん','san'],['四','よん · し','yon · shi'],['五','ご','go'],
  ['六','ろく','roku'],['七','なな · しち','nana · shichi'],['八','はち','hachi'],['九','きゅう · く','kyū · ku'],['十','じゅう','jū']
];
const phraseList = [
  ['Saludar',[['はじめまして',52]],'hajimemashite','«Encantada de conocerte»','bubbles'],
  ['Saludar',[['よろしく',58],['おねがいします',46]],'yoroshiku onegaishimasu','«Un placer · Cuento contigo»','bow'],
  ['Restaurante',[['いらっしゃい',48],['ませ',58]],'irasshaimase','«¡Bienvenido! (en tiendas y restaurantes)»','noren'],
  ['Restaurante',[['おみずを',56],['ください',56]],'omizu o kudasai','«Agua, por favor»','water'],
  ['Comida',[['おいしい！',66]],'oishii','«¡Qué rico!»','bowl'],
  ['Comida',[['ごちそうさま',50],['でした',56]],'gochisōsama deshita','«Gracias por la comida (al terminar)»','plate'],
  ['Biblioteca',[['しずかに',76]],'shizuka ni','«Silencio, por favor»','books'],
  ['Biblioteca',[['ほんを',56],['かります',56]],'hon o karimasu','«Tomo prestado un libro»','book'],
  ['Escuela',[['いってきます',52]],'ittekimasu','«¡Me voy! (al salir de casa)»','bag'],
  ['Escuela',[['しつもんが',54],['あります',56]],'shitsumon ga arimasu','«Tengo una pregunta»','question'],
  ['Amigos',[['いっしょに',54],['あそぼう',56]],'issho ni asobō','«¡Juguemos juntos!»','friends'],
  ['Amigos',[['またね！',78]],'mata ne','«¡Nos vemos!»','bye'],
  ['Compras',[['いくらですか',52]],'ikura desu ka','«¿Cuánto cuesta?»','shop']
];

const artURL = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
const paletteArt = ['#f4d6de','#f8e5ac','#dcebd2','#dfd6f1','#f4c7a8','#d7e9ed'];
function illustration(group, variant, colored=false) {
  let part = '', n = 0;
  const fill = () => colored ? paletteArt[n++ % paletteArt.length] : 'white';
  const path = (d, closed=true) => part += '<path d="'+d+'" fill="'+(closed ? fill() : 'none')+'"/>';
  const circle = (x,y,r) => part += '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill()+'"/>';
  const rect = (x,y,w,h,r=0) => part += '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill()+'"/>';
  const transform = (t, fn) => {part += '<g transform="'+t+'">';fn();part += '</g>';};
  const flower = (x,y,r,petals) => transform('translate('+x+' '+y+') scale('+r/30+')',()=>{
    for(let i=0;i<petals;i++) transform('rotate('+i*360/petals+')',()=>path('M0 -7 Q-13 -15 -7 -25 Q0 -36 7 -25 Q13 -15 0 -7Z'));
    circle(0,0,8);
  });
  const star = (x,y,r,points=4) => {
    const pts = Array.from({length:points*2},(_,i)=>{
      const a = i*Math.PI/points-Math.PI/2, len = i%2 ? r*.32 : r;
      return (x+Math.cos(a)*len).toFixed(1)+' '+(y+Math.sin(a)*len).toFixed(1);
    });
    path('M'+pts.join('L')+'Z');
  };
  const leaf = (x,y,a,s=1) => transform('translate('+x+' '+y+') rotate('+a+') scale('+s+')',()=>{
    path('M0 0 Q-17 -12 0 -34 Q17 -12 0 0Z');path('M0 -4 V-26',false);
  });
  const pine = (x,y,s) => transform('translate('+x+' '+y+') scale('+s+')',()=>{
    rect(-4,-6,8,15);path('M0 -70 L16 -45 H9 L22 -25 H14 L27 -5 H-27 L-14 -25 H-22 L-9 -45 H-16Z');
  });
  const cloud = (x,y,s) => transform('translate('+x+' '+y+') scale('+s+')',()=>path('M-37 8 C-50 8 -50 -13 -35 -15 C-34 -34 -9 -39 0 -20 C15 -30 29 -19 29 -8 C45 -10 49 8 34 8Z'));
  const wave = (x,y,s) => transform('translate('+x+' '+y+') scale('+s+')',()=>path('M-22 0 Q0 -10 22 0 Q0 9 -22 0Z'));
  rect(12,12,376,376,22);
  if(group===0){
    const heads = variant===0 ? [[106,151,42],[200,107,55],[293,146,43]] : variant===1 ? [[91,125,35],[165,155,42],[239,106,37],[311,158,32]] : [[102,157,40],[157,105,34],[230,125,46],[293,103,31],[316,181,28]];
    heads.forEach(([x,y,r],i)=>{
      path('M'+x+' '+y+' Q'+x+' 230 '+(187+i*7)+' 310',false);
      leaf(x+4,y+77,i%2 ? 56 : -58,1.1);flower(x,y,r,6+variant*2);
    });
    if(variant===1) path('M74 302 Q200 275 326 302 L308 346 H92Z');
    else {path('M157 292 H243 Q245 322 220 351 H180 Q155 322 157 292Z');path('M158 306 Q200 321 242 306',false);}
    star(53,77,12);star(348,64,15);star(346,242,10);
  } else if(group===1){
    const rays=[10,12,8][variant];
    [156,143,113].forEach(r=>circle(200,200,r));
    for(let i=0;i<rays;i++) transform('translate(200 200) rotate('+i*360/rays+')',()=>{
      path(variant===2?'M0 -143 L25 -117 L0 -93 L-25 -117Z':'M0 -141 Q26 -118 0 -100 Q-26 -118 0 -141Z');
      path('M0 -112 C36 -84 42 -45 0 -20 C-42 -45 -36 -84 0 -112Z');
      path('M0 -88 Q27 -55 0 -32 Q-27 -55 0 -88Z');
    });
    flower(200,200,31,rays);
    [[44,44],[356,44],[44,356],[356,356]].forEach(([x,y])=>star(x,y,13));
  } else if(group===2){
    circle(variant===1?106:290,94,34);
    cloud(104,90,variant===1?.6:.94);cloud(306,137,.74);
    path('M32 247 L111 146 L160 208 L221 121 L317 235 L368 197 V319 H32Z');
    path('M187 170 L221 121 L257 163 L240 157 L231 174 L216 155 L205 171Z');
    path('M32 283 Q105 245 164 286 Q214 313 266 279 Q313 250 368 274 V362 H32Z');
    if(variant===0){pine(75,321,.88);pine(315,341,1.07);pine(345,315,.59);}
    if(variant===1){path('M166 359 Q262 330 201 314 Q166 302 169 287 Q182 295 205 299 Q310 326 237 359Z');pine(82,333,1);pine(320,333,.85);}
    if(variant===2){[[90,318,1],[192,335,.7],[296,309,1.25],[333,345,.6]].forEach(p=>wave(...p));star(65,59,13);star(211,65,15);}
  } else if(group===3){
    if(variant===0){
      circle(280,136,52);path('M41 111 Q200 131 359 111 L346 134 Q200 150 54 134Z');
      rect(89,164,222,17,4);rect(115,139,21,145);rect(264,139,21,145);rect(174,139,52,24,4);
      path('M50 310 Q110 260 177 300 Q216 324 260 300 Q315 271 350 310 V350 H50Z');
      flower(63,229,22,5);flower(331,229,23,5);
    } else if(variant===1){
      circle(248,115,53);cloud(83,121,.78);cloud(314,164,.8);
      path('M39 286 Q119 233 183 143 H227 Q288 244 361 286Z');
      path('M144 197 L183 143 H227 L266 195 L241 188 L229 203 L207 180 L181 197 L167 184Z');
      [[78,321,.8],[157,341,1.1],[229,315,1.2],[319,341,1]].forEach(p=>wave(...p));
    } else {
      path('M40 61 Q200 152 360 61',false);
      [[99,102],[200,125],[301,102]].forEach(([x,y],i)=>transform('translate('+x+' '+y+')',()=>{
        rect(-12,-10,24,10,2);path('M-12 0 C-58 22 -47 91 -12 98 H12 C47 91 58 22 12 0Z');
        path('M-10 4 Q-27 47 -10 93 M10 4 Q27 47 10 93',false);rect(-13,98,26,11,2);path('M0 109 V137 M-7 109 V130 M7 109 V130',false);
        if(i===1) flower(0,48,14,5);
      }));flower(92,307,30,5);flower(303,307,28,5);star(203,326,20);
    }
  } else if(group===4){
    if(variant<2){
      circle(304,98,33);cloud(97,89,.66);path('M34 315 Q111 273 187 310 Q275 268 366 310 V357 H34Z');
      rect(108,193,184,120,6);rect(252,124,22,65,3);
      path(variant===0?'M85 200 L200 113 L315 200Z':'M77 206 L199 99 L325 206Z');
      rect(174,233,52,80,13);circle(212,273,4);[125,239].forEach(x=>{rect(x,227,35,37,5);path('M'+(x+17)+' 228 V263 M'+x+' 246 H'+(x+35),false);});
      if(variant===1){pine(64,319,1.07);pine(336,320,.91);}
      else {flower(67,280,20,5);flower(333,276,22,6);}
    } else {
      rect(85,71,230,244,15);rect(101,86,198,207,8);circle(240,137,25);
      path('M101 212 Q153 172 199 216 Q247 181 299 211 V292 H101Z');rect(193,87,14,205);rect(102,184,196,13);
      rect(67,290,266,19,4);path('M134 299 H192 L182 345 H144Z');path('M218 299 H268 L260 343 H226Z');
      flower(161,272,23,6);flower(241,262,23,5);
    }
  } else if(group===5){
    rect(39,106,322,188,35);rect(50,118,300,164,28);
    const words=['Florece','Con calma','Brilla'];
    part += '<text x="200" y="218" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="'+(variant===1?55:70)+'" fill="'+fill()+'" paint-order="stroke fill" stroke-width="5">'+words[variant]+'</text>';
    [75,125,275,325].forEach((x,i)=>{if(variant===2)star(x,i%2?332:65,16+i*2);else flower(x,i%2?332:65,22,variant===0?6:5);});
    leaf(185,82,-38);leaf(215,82,38);leaf(187,324,140);leaf(215,324,-140);
  } else if(group===7){
    // Más paisajes
    const ground='V366 Q388 388 366 388 H34 Q12 388 12 366Z';
    const birds=list=>list.forEach(([x,y,s])=>path('M'+x+' '+y+' q'+(6*s)+' '+(-7*s)+' '+(12*s)+' 0 q'+(6*s)+' '+(-7*s)+' '+(12*s)+' 0',false));
    const boat=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>{
      path('M-32 0 H32 L22 16 H-22Z');path('M2 -4 V-66 L34 -6Z');path('M-2 -4 H-28 L-2 -50Z');
    });
    const balloon=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>{
      path('M-12 74 L-10 100 M12 74 L10 100',false);
      path('M0 80 C-40 55 -58 25 -58 0 A58 58 0 0 1 58 0 C58 25 40 55 0 80Z');
      path('M0 -58 C-28 -25 -26 40 0 80',false);path('M0 -58 C28 -25 26 40 0 80',false);
      path('M-55 12 Q0 26 55 12',false);
      rect(-13,100,26,19,4);
    });
    const crescent=(x,y,r)=>path('M'+x+' '+(y-r)+' A'+r+' '+r+' 0 1 0 '+x+' '+(y+r)+' A'+(r*.72)+' '+r+' 0 1 1 '+x+' '+(y-r)+'Z');
    if(variant===0){ // Playa al atardecer
      [[-60,-150],[-25,-176],[25,-176],[60,-150],[-95,-110],[95,-110]].forEach(([dx,dy])=>path('M'+(200+dx*.72)+' '+(215+dy*.72+60)+' L'+(200+dx)+' '+(215+dy+60),false));
      circle(200,215,62);
      cloud(85,88,.62);cloud(318,120,.5);
      path('M12 215 H388 V310 H12Z');
      [[40,240],[250,236],[150,262],[300,270],[60,285]].forEach(([x,y])=>path('M'+x+' '+y+' q12 -7 24 0 t24 0',false));
      boat(110,250,.7);
      path('M12 312 Q120 282 220 300 Q310 318 388 292 '+ground);
      path('M318 345 Q314 262 288 196 L299 192 Q328 262 333 345Z');
      [['M293 194 Q252 160 214 182 Q258 174 293 194Z'],['M293 194 Q270 140 228 136 Q268 158 293 194Z'],['M293 194 Q312 140 352 140 Q312 160 293 194Z'],['M293 194 Q338 168 370 196 Q330 182 293 194Z'],['M293 194 Q300 150 292 118 Q284 152 293 194Z']].forEach(([d])=>path(d));
      circle(284,202,7);circle(299,206,7);
      path('M60 352 Q72 334 90 344 Q100 356 88 362 H62Z');
      star(170,350,9,5);
      birds([[150,100,1.2],[185,120,1],[240,80,.8]]);
    } else if(variant===1){ // Bosque nevado
      crescent(310,78,30);
      [[60,62,11],[140,48,8],[205,92,7],[150,138,7],[365,150,6]].forEach(([x,y,r])=>star(x,y,r,6));
      path('M12 250 L110 120 L170 190 L240 98 L388 262 V300 H12Z');
      path('M89 148 L110 120 L132 149 L121 142 L110 156 L99 142Z');
      path('M212 135 L240 98 L270 131 L256 125 L243 141 L228 126Z');
      path('M12 300 Q120 268 210 294 Q300 318 388 290 '+ground);
      rect(213,262,12,22,2);
      path('M219 258 q-8 -12 2 -22 q9 -10 0 -22',false);
      rect(170,288,62,46,3);
      path('M160 292 L201 260 L242 292Z');
      rect(192,308,18,26,2);rect(176,298,12,12,2);rect(214,298,12,12,2);
      pine(62,338,1);pine(128,306,.62);pine(318,350,1.12);pine(268,316,.6);pine(366,318,.55);
      [[150,360],[250,372],[90,372]].forEach(([x,y])=>star(x,y,6,6));
    } else if(variant===2){ // Campo y granero
      [0,45,90,135,180,225,270,315].forEach(a=>{const r=a*Math.PI/180;path('M'+(78+Math.cos(r)*38)+' '+(78+Math.sin(r)*38)+' L'+(78+Math.cos(r)*52)+' '+(78+Math.sin(r)*52),false);});
      circle(78,78,29);
      cloud(240,72,.72);cloud(345,112,.42);
      birds([[150,60,1],[176,76,.8]]);
      rect(166,190,10,40,2);circle(171,180,26);
      path('M12 214 Q120 166 230 204 Q320 232 388 190 V262 H12Z');
      path('M12 262 Q200 226 388 262 '+ground);
      ['M40 388 Q90 320 150 252','M110 388 Q150 320 205 250','M190 388 Q215 320 260 252','M270 388 Q280 320 315 256','M350 388 Q348 320 368 260'].forEach(d=>path(d,false));
      rect(318,214,30,92,3);path('M318 216 Q333 188 348 216Z');
      path('M228 306 V234 L268 204 L308 234 V306Z');
      path('M220 240 L268 196 L316 240 L308 243 L268 208 L228 243Z');
      rect(260,220,16,16,2);
      rect(252,258,32,48,2);path('M252 258 L284 306 M284 258 L252 306',false);
      rect(20,298,190,7,2);rect(20,318,190,7,2);
      [30,70,110,150,190].forEach(x=>rect(x,288,9,46,2));
    } else if(variant===3){ // Desierto de cactus
      circle(305,88,40);
      birds([[110,80,1.1],[140,98,.9]]);
      path('M150 236 L170 170 H250 L270 236Z');
      path('M262 236 L276 192 H330 L344 236Z');
      path('M12 236 Q100 204 200 236 Q300 266 388 228 V296 H12Z');
      path('M12 296 Q150 254 260 292 Q330 316 388 300 '+ground);
      path('M90 268 H70 Q58 268 58 256 V226 Q58 214 68 214 Q78 214 78 226 V252 H90Z');
      path('M114 244 H132 Q144 244 144 232 V206 Q144 196 134 196 Q124 196 124 206 V228 H114Z');
      path('M90 338 V196 Q90 180 102 180 Q114 180 114 196 V338Z');
      path('M102 192 V330',false);
      circle(318,334,19);circle(296,346,12);
      path('M318 316 V352 M305 322 V346 M331 322 V346',false);
      path('M196 352 Q206 330 232 334 Q252 344 244 358 H200Z');
      path('M40 360 Q48 348 60 354 Q66 364 58 368 H42Z');
    } else if(variant===4){ // Faro en la costa
      cloud(92,80,.72);cloud(205,52,.45);
      path('M297 107 L200 80 M297 107 L200 134',false);
      path('M12 262 H388 '+ground);
      [[40,292],[130,286],[60,336],[170,330],[110,366]].forEach(([x,y])=>path('M'+x+' '+y+' q12 -7 24 0 t24 0',false));
      boat(95,272,.6);
      path('M210 388 L224 312 Q240 272 286 266 L388 252 '+ground.replace('H34 Q12 388 12 366Z','H210Z'));
      path('M285 266 L295 130 H325 L335 266Z');
      path('M292 170 H328 L329.8 195 H290.2Z');
      path('M288.3 220 H331.7 L333.5 245 H286.5Z');
      rect(301,248,18,18,2);
      rect(286,120,48,10,2);
      rect(297,96,26,24,2);
      path('M294 96 Q310 70 326 96Z');
      birds([[150,140,1.1],[180,160,.8],[360,190,.8]]);
    } else if(variant===5){ // Globos sobre las colinas
      cloud(250,200,.6);cloud(72,186,.5);cloud(330,40,.4);
      balloon(150,110,1);balloon(298,92,.6);balloon(70,64,.38);
      path('M12 292 Q100 244 190 286 Q262 320 388 270 V334 H12Z');
      path('M12 334 Q150 304 240 336 Q320 360 388 332 '+ground);
      [[330,282,14],[352,276,11],[60,300,13]].forEach(([x,y,r])=>{rect(x-2,y,5,18,1);circle(x,y,r);});
    } else { // Noche de acampada
      crescent(318,78,28);
      [[50,58,10],[110,40,6],[170,72,8],[230,46,6],[260,110,5],[80,120,5],[365,140,6]].forEach(([x,y,r])=>star(x,y,r));
      path('M12 240 L90 150 L150 210 L220 128 L300 222 L350 182 L388 222 V284 H12Z');
      path('M12 284 Q200 254 388 288 '+ground);
      path('M118 334 L190 228 L262 334Z');
      path('M190 252 L168 334 H212Z');
      path('M190 252 L190 334',false);
      path('M268 346 L330 330 L333 341 L271 357Z');
      path('M271 330 L333 346 L330 357 L268 341Z');
      path('M300 336 C284 322 288 300 301 284 C300 300 314 306 311 321 C318 315 320 309 318 299 C332 315 326 336 300 336Z');
      pine(56,330,.92);pine(358,312,.7);
    }
  } else if(group===8){
    // Más frases
    const font="'Arial Rounded MT Bold','Helvetica Rounded','Arial Black','Avenir Next',sans-serif";
    const moon=(x,y,r)=>path('M'+x+' '+(y-r)+' A'+r+' '+r+' 0 1 0 '+x+' '+(y+r)+' A'+(r*.72)+' '+r+' 0 1 1 '+x+' '+(y-r)+'Z');
    const line=(text,y,size)=>{
      text=text.replace(/[^\x20-\x7e]/g,ch=>'&#'+ch.codePointAt(0)+';');
      part+='<text x="200" y="'+y+'" text-anchor="middle" font-family="'+font+'" font-weight="800" font-size="'+size+'" fill="'+fill()+'" stroke-width="2.6">'+text+'</text>';
    };
    const heart=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M0 10 C-22 -6 -16 -24 0 -12 C16 -24 22 -6 0 10Z'));
    const sun=(x,y,r)=>{
      for(let i=0;i<8;i++){const a=i*Math.PI/4;path('M'+(x+Math.cos(a)*(r+6))+' '+(y+Math.sin(a)*(r+6))+' L'+(x+Math.cos(a)*(r+16))+' '+(y+Math.sin(a)*(r+16)),false);}
      circle(x,y,r);
    };
    if(variant===0){ // Respira
      cloud(98,98,.62);cloud(306,82,.5);
      line('Respira',226,64);
      ['M70 282 q20 -12 40 0 t40 0 t40 0','M150 312 q20 -12 40 0 t40 0 t40 0','M110 342 q20 -12 40 0 t40 0'].forEach(d=>path(d,false));
      star(60,140,12);star(344,150,14);star(330,330,10);heart(62,330,1);
    } else if(variant===1){ // Paso a paso
      line('Paso',172,78);line('a paso',256,70);
      [[60,355],[84,334],[112,350],[138,326],[168,340],[196,316],[228,330],[256,306],[288,318],[318,292],[348,302]].forEach(([x,y],i)=>circle(x,y,i%2?7:9));
      star(62,70,13);star(338,64,16);star(354,140,9);heart(56,140,.9);
    } else if(variant===2){ // Hoy es un buen día
      sun(70,70,24);
      line('Hoy es',148,62);line('un buen',222,62);line('día',312,86);
      star(336,62,15);star(360,122,8);heart(62,300,.9);heart(340,300,1);star(48,206,9);star(356,214,9);
    } else if(variant===3){ // Gracias
      path('M66 172 H24 L44 206 L24 240 H66Z');path('M334 172 H376 L356 206 L376 240 H334Z');
      rect(56,160,288,92,10);
      line('Gracias',228,62);
      heart(140,104,1.1);heart(200,84,1.5);heart(260,104,1.1);
      star(80,316,12);star(200,320,16);star(320,316,12);
      [[130,300],[270,300],[160,350],[240,350]].forEach(([x,y])=>circle(x,y,6));
    } else if(variant===4){ // Sueña en grande
      moon(320,82,30);
      [[56,60,12],[118,44,7],[178,78,9],[250,48,6],[80,124,6]].forEach(([x,y,r])=>star(x,y,r));
      line('Sueña',184,76);line('en grande',258,56);
      cloud(110,328,.7);cloud(290,340,.62);star(200,340,10);
    } else { // Tú puedes
      for(let i=0;i<12;i++){const a=i*Math.PI/6;path('M'+(200+Math.cos(a)*150)+' '+(200+Math.sin(a)*150)+' L'+(200+Math.cos(a)*172)+' '+(200+Math.sin(a)*172),false);}
      line('Tú',172,96);line('puedes',262,74);
      star(70,90,16,5);star(330,90,16,5);star(70,316,12,5);star(330,316,12,5);heart(200,326,1.2);
    }
  } else if(group===9){
    // Más mandalas
    const ring=(count,fn,offset=0)=>{for(let i=0;i<count;i++)transform('translate(200 200) rotate('+(offset+i*360/count)+')',fn);};
    const heart=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M0 10 C-22 -6 -16 -24 0 -12 C16 -24 22 -6 0 10Z'));
    if(variant===0){ // Sencillo
      circle(200,200,160);
      ring(8,()=>path('M0 -152 Q34 -112 0 -72 Q-34 -112 0 -152Z'));
      ring(8,()=>circle(0,-150,8),22.5);
      circle(200,200,70);
      ring(8,()=>path('M0 -66 L15 -45 L0 -24 L-15 -45Z'));
      circle(200,200,20);
      [[46,46],[354,46],[46,354],[354,354]].forEach(([x,y])=>star(x,y,14));
    } else if(variant===1){ // Ondas
      circle(200,200,166);circle(200,200,132);
      ring(12,()=>path('M-34 -128 Q0 -176 34 -128Z'));
      ring(12,()=>circle(0,-112,9),15);
      circle(200,200,96);
      ring(8,()=>path('M0 -92 Q22 -74 0 -56 Q-22 -74 0 -92Z'));
      circle(200,200,52);
      ring(16,()=>path('M0 -50 V-28',false));
      circle(200,200,26);circle(200,200,10);
    } else if(variant===2){ // Detallado
      circle(200,200,170);circle(200,200,150);
      ring(24,()=>path('M0 -168 Q9 -158 0 -152 Q-9 -158 0 -168Z'));
      ring(16,()=>path('M0 -148 Q26 -120 0 -94 Q-26 -120 0 -148Z'));
      ring(16,()=>path('M0 -140 L10 -118 L0 -104 L-10 -118Z'),11.25);
      circle(200,200,92);
      ring(12,()=>path('M0 -90 C22 -70 22 -48 0 -36 C-22 -48 -22 -70 0 -90Z'));
      ring(12,()=>path('M0 -78 Q9 -64 0 -50 Q-9 -64 0 -78Z'));
      ring(12,()=>circle(0,-82,5),15);
      circle(200,200,34);
      ring(8,()=>path('M0 -32 Q8 -22 0 -12 Q-8 -22 0 -32Z'));
      circle(200,200,8);
      [[34,34],[366,34],[34,366],[366,366]].forEach(([x,y])=>star(x,y,12));
    } else if(variant===3){ // Estrella
      circle(200,200,168);
      ring(16,()=>circle(0,-156,7));
      transform('rotate(22.5 200 200)',()=>star(200,200,148,8));
      star(200,200,148,8);
      circle(200,200,72);
      transform('rotate(22.5 200 200)',()=>star(200,200,66,8));
      circle(200,200,24);
      ring(8,()=>circle(0,-48,5),22.5);
    } else { // Corazones
      circle(200,200,164);circle(200,200,128);
      ring(10,()=>heart(0,-146,1.05));
      ring(20,()=>circle(0,-128,6),9);
      ring(10,()=>path('M0 -120 Q30 -90 0 -60 Q-30 -90 0 -120Z'),18);
      circle(200,200,56);
      ring(6,()=>heart(0,-34,.75));
      circle(200,200,10);
      [[44,44],[356,44],[44,356],[356,356]].forEach(([x,y])=>heart(x,y,1.1));
    }
  } else if(group===10){
    // Temas japoneses (sin flores)
    const ground='V366 Q388 388 366 388 H34 Q12 388 12 366Z';
    if(variant===0){ // Gato de la suerte
      [[56,64],[344,64],[50,240],[350,236]].forEach(([x,y],i)=>star(x,y,i%2?10:14));
      rect(96,330,208,34,14);
      path('M132 340 Q118 250 150 214 H250 Q282 250 268 340Z');
      path('M170 292 A30 21 0 1 0 230 292 A30 21 0 1 0 170 292Z');
      path('M180 292 H220 M200 276 V308',false);
      path('M140 134 L150 76 L188 110Z');path('M260 134 L250 76 L212 110Z');
      circle(200,170,72);
      path('M152 112 L156 90 L172 106Z');path('M248 112 L244 90 L228 106Z');
      path('M166 168 q11 -11 22 0',false);path('M212 168 q11 -11 22 0',false);
      path('M195 186 H205 L200 192Z');
      path('M200 192 q-6 10 -14 6 M200 192 q6 10 14 6',false);
      path('M150 186 H118 M152 196 L122 206 M250 186 H282 M248 196 L278 206',false);
      circle(160,194,9);circle(240,194,9);
      path('M150 230 Q200 250 250 230 L248 244 Q200 262 152 244Z');
      circle(200,254,13);path('M190 256 H210',false);
      path('M266 238 Q306 206 296 152 Q292 132 274 136 Q262 140 264 160 Q268 190 244 214Z');
      path('M270 150 q6 -6 12 0 M276 146 q6 -6 12 0',false);
      path('M150 330 Q140 300 160 290 Q180 296 176 330Z');
    } else if(variant===1){ // Onigiri
      const onigiri=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>{
        path('M0 -90 Q16 -90 86 38 Q96 70 60 75 H-60 Q-96 70 -86 38 Q-16 -90 0 -90Z');
        rect(-32,4,64,71,4);
        circle(-28,-14,5);circle(28,-14,5);
        circle(-46,4,9);circle(46,4,9);
        path('M-10 -4 q10 9 20 0',false);
      });
      path('M42 318 A158 42 0 1 0 358 318 A158 42 0 1 0 42 318Z');
      path('M70 318 A130 28 0 1 0 330 318 A130 28 0 1 0 70 318Z');
      onigiri(110,250,.68);onigiri(290,250,.68);
      onigiri(200,220,1);
      transform('rotate(-16 300 110)',()=>{rect(230,96,150,9,4);rect(230,114,150,9,4);});
      [[60,80],[92,58],[340,190],[60,170]].forEach(([x,y])=>path('M'+(x-5)+' '+y+' Q'+x+' '+(y-8)+' '+(x+5)+' '+y+' Q'+x+' '+(y+8)+' '+(x-5)+' '+y+'Z'));
      star(170,60,10);star(240,52,8);
    } else if(variant===2){ // Peces koi
      const koi=(x,y,a)=>transform('translate('+x+' '+y+') rotate('+a+')',()=>{
        path('M-60 0 L-104 -30 Q-90 0 -104 30Z');
        path('M-6 -22 Q8 -50 26 -24Z');path('M-6 22 Q8 50 26 24Z');
        path('M-74 0 C-40 -34 44 -34 76 0 C44 32 -40 32 -74 0Z');
        path('M-10 -24 C10 -12 26 -16 34 -26 C40 -10 20 2 0 -2 C-14 -6 -18 -18 -10 -24Z');
        path('M-40 6 C-30 18 -14 18 -8 10 C-16 0 -32 -2 -40 6Z');
        circle(54,-7,4);
        path('M70 6 q8 6 14 14',false);
      });
      circle(200,200,168);
      const pad=(x,y,r,a)=>{const p=(d)=>[x+r*Math.cos((a+d)*Math.PI/180),y+r*Math.sin((a+d)*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
        path('M'+x+' '+y+' L'+p(-22)+' A'+r+' '+r+' 0 1 0 '+p(22)+'Z');path('M'+x+' '+y+' L'+p(180),false);};
      pad(96,292,28,-40);pad(312,104,24,140);
      koi(200,130,10);
      koi(200,270,190);
      [[110,200,7],[96,180,5],[300,200,7],[312,220,5],[200,200,9]].forEach(([x,y,r])=>circle(x,y,r));
      path('M130 70 q20 -10 40 0 M230 330 q20 -10 40 0',false);
    } else if(variant===3){ // Daruma
      [[60,70],[340,70],[56,330],[344,330]].forEach(([x,y])=>star(x,y,14));
      path('M200 82 C292 82 322 166 317 248 C312 330 262 360 200 360 C138 360 88 330 83 248 C78 166 108 82 200 82Z');
      path('M200 132 C256 132 272 180 264 222 C256 262 232 280 200 280 C168 280 144 262 136 222 C128 180 144 132 200 132Z');
      circle(170,198,19);circle(230,198,19);circle(170,198,8);
      path('M150 168 q20 -16 40 -4 M210 164 q20 -12 40 4',false);
      path('M200 236 C186 226 164 230 158 244 C174 242 188 248 200 245 C212 248 226 242 242 244 C236 230 214 226 200 236Z');
      path('M190 258 q10 6 20 0',false);
      path('M130 300 Q200 336 270 300',false);
      [[160,320],[200,330],[240,320]].forEach(([x,y])=>circle(x,y,9));
    } else if(variant===4){ // Fuji y la ola
      circle(318,82,30);
      path('M110 70 q8 -8 16 0 q8 -8 16 0 M150 98 q6 -6 12 0 q6 -6 12 0',false);
      path('M196 292 L284 172 L372 292Z');
      path('M258 208 L284 172 L310 208 L297 202 L284 216 L271 202Z');
      path('M12 286 H388 V336 H12Z');
      path('M12 344 C20 250 80 160 170 140 C230 128 272 150 276 190 C279 218 258 236 236 228 C218 221 216 198 232 190 C220 176 196 176 178 186 C128 214 120 282 142 344Z');
      path('M36 330 C46 262 96 206 156 184',false);path('M70 336 C78 280 114 236 160 214',false);
      [[178,140,8],[203,133,8],[228,135,8],[251,145,7],[268,162,6]].forEach(([x,y,r])=>circle(x,y,r));
      path('M12 326 Q56 296 100 326 Q144 296 188 326 Q232 296 276 326 Q320 296 364 326 Q378 316 388 318 '+ground);
      [[220,352],[300,360],[80,366]].forEach(([x,y])=>path('M'+x+' '+y+' q12 -7 24 0 t24 0',false));
    } else { // Sombrilla y abanico
      [[70,90],[110,250],[60,310],[330,90],[350,200],[150,60]].forEach(([x,y])=>path('M'+x+' '+(y-9)+' Q'+(x+7)+' '+(y+2)+' '+x+' '+(y+7)+' Q'+(x-7)+' '+(y+2)+' '+x+' '+(y-9)+'Z'));
      rect(197,186,7,150,3);
      path('M70 180 Q200 70 330 180 Q308 170 291 182 Q270 170 250 184 Q225 172 200 186 Q175 172 150 184 Q130 170 109 182 Q92 170 70 180Z');
      [[109,182],[150,184],[200,186],[250,184],[291,182]].forEach(([x,y])=>path('M200 98 L'+x+' '+y,false));
      path('M88 150 Q200 110 312 150',false);
      circle(200,94,7);
      rect(193,298,15,42,5);
      path('M300 360 L229.3 275.7 A110 110 0 0 1 370.7 275.7Z');
      path('M300 360 L271.1 325.5 A45 45 0 0 1 328.9 325.5Z');
      [-118,-106,-94,-82,-70,-58].forEach(a=>{const r=a*Math.PI/180;path('M'+(300+Math.cos(r)*45)+' '+(360+Math.sin(r)*45)+' L'+(300+Math.cos(r)*110)+' '+(360+Math.sin(r)*110),false);});
      circle(300,358,5);
    }
  } else if(group===11||group===12){
    // Frases en japonés
    const jp="'Hiragino Maru Gothic ProN','Hiragino Sans','Yu Gothic','Noto Sans CJK JP','Noto Sans JP',sans-serif";
    const latin="'Avenir Next','Helvetica Neue',Arial,sans-serif";
    const safe=text=>text.replace(/[^\x20-\x7e]/g,ch=>'&#'+ch.codePointAt(0)+';');
    const big=(text,y,size)=>part+='<text x="200" y="'+y+'" text-anchor="middle" font-family="'+jp+'" font-weight="700" font-size="'+size+'" fill="'+fill()+'" stroke-width="2.6">'+safe(text)+'</text>';
    const small=(text,y,size,italic)=>part+='<text x="200" y="'+y+'" text-anchor="middle" font-family="'+latin+'" font-weight="600" font-size="'+size+'"'+(italic?' font-style="italic"':'')+' fill="#302634" stroke="none">'+safe(text)+'</text>';
    const sun=(x,y,r)=>{
      for(let i=0;i<8;i++){const a=i*Math.PI/4;path('M'+(x+Math.cos(a)*(r+6))+' '+(y+Math.sin(a)*(r+6))+' L'+(x+Math.cos(a)*(r+16))+' '+(y+Math.sin(a)*(r+16)),false);}
      circle(x,y,r);
    };
    const heart=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M0 10 C-22 -6 -16 -24 0 -12 C16 -24 22 -6 0 10Z'));
    if(group===12){
      // Vocabulario y frases N5
      const reading=(text,y)=>part+='<text x="200" y="'+y+'" text-anchor="middle" font-family="'+jp+'" font-weight="600" font-size="24" fill="#302634" stroke="none">'+safe(text)+'</text>';
      const moon=(x,y,r)=>path('M'+x+' '+(y-r)+' A'+r+' '+r+' 0 1 0 '+x+' '+(y+r)+' A'+(r*.72)+' '+r+' 0 1 1 '+x+' '+(y-r)+'Z');
      if(variant===0){ // こんにちは
        sun(70,70,22);cloud(320,74,.6);
        big('こんにちは',214,64);
        small('konnichiwa',280,26);small('«Hola» · «Buenas tardes»',314,20,true);
        heart(70,356,1);heart(330,356,1);
      } else if(variant===1){ // いただきます
        path('M120 96 A80 30 0 0 0 280 96 Z');
        path('M120 96 Q125 150 200 152 Q275 150 280 96',false);
        rect(176,150,48,10,3);
        transform('rotate(-14 260 60)',()=>{rect(200,52,130,7,3);rect(200,66,130,7,3);});
        path('M150 86 q8 -14 0 -26 M200 82 q8 -14 0 -26 M250 86 q8 -14 0 -26',false);
        big('いただきます',236,56);
        small('itadakimasu',292,26);small('«¡Buen provecho!» (antes de comer)',326,19,true);
      } else if(variant===2){ // おやすみなさい
        moon(320,74,30);
        [[60,60,12],[120,40,7],[200,70,9],[260,42,6],[70,130,6]].forEach(([x,y,r])=>star(x,y,r));
        big('おやすみ',178,72);big('なさい',256,72);
        small('oyasuminasai',304,26);small('«Buenas noches»',336,20,true);
      } else if(variant===3){ // 日本語
        circle(200,74,28);
        star(70,74,14);star(330,74,14);
        big('日本語',214,92);
        reading('にほんご',266);small('nihongo',298,24);small('«Idioma japonés»',330,20,true);
      } else if(variant===4){ // 山と川
        path('M60 140 L130 52 L200 140Z');path('M150 140 L230 40 L310 140Z');
        path('M210 65 L230 40 L250 65 L240 60 L230 72 L220 60Z');
        path('M60 150 Q130 132 200 150 T340 150',false);
        big('山と川',248,88);
        reading('やま と かわ',288);small('yama to kawa',318,22);small('«Montaña y río»',346,19,true);
      } else if(variant===5){ // 天気
        sun(110,82,28);cloud(250,86,.85);
        [[220,130],[250,140],[280,130]].forEach(([x,y])=>path('M'+x+' '+(y-9)+' Q'+(x+7)+' '+(y+2)+' '+x+' '+(y+7)+' Q'+(x-7)+' '+(y+2)+' '+x+' '+(y-9)+'Z'));
        big('天気',250,104);
        reading('てんき',290);small('tenki',320,22);small('«El tiempo (clima)»',348,19,true);
      } else if(variant===6){ // 友だち
        heart(150,86,1.6);heart(250,86,1.6);
        star(60,60,12);star(340,60,12);
        big('友だち',222,92);
        reading('ともだち',268);small('tomodachi',298,24);small('«Amigo, amiga»',330,20,true);
      } else { // 毎日がんばる
        star(60,62,15,5);star(340,62,15,5);star(200,44,10,5);
        big('毎日',150,92);big('がんばる',240,70);
        reading('まいにち がんばる',282);small('mainichi ganbaru',310,22);small('«Me esfuerzo cada día»',340,19,true);
      }
    } else if(variant===0){ // ありがとう
      heart(130,92,1.2);heart(200,72,1.6);heart(270,92,1.2);
      big('ありがとう',220,64);
      small('arigatō',282,26);small('«Gracias»',316,20,true);
      star(60,340,12);star(340,340,12);
    } else if(variant===1){ // がんばって
      star(70,80,18,5);star(330,80,18,5);star(200,58,12,5);
      big('がんばって',220,64);
      small('ganbatte',282,26);small('«¡Ánimo! ¡Tú puedes!»',316,20,true);
      [[90,350],[150,360],[250,360],[310,350]].forEach(([x,y])=>circle(x,y,6));
    } else if(variant===2){ // おはよう
      sun(200,94,34);
      big('おはよう',228,78);
      small('ohayō',288,26);small('«Buenos días»',322,20,true);
      cloud(70,330,.5);cloud(330,330,.5);
    } else if(variant===3){ // 夢
      [[56,60,12],[110,40,7],[300,46,8],[350,100,11],[60,140,7]].forEach(([x,y,r])=>star(x,y,r));
      big('夢',250,190);
      small('yume',300,26);small('«Sueño»',334,20,true);
    } else if(variant===4){ // 笑顔
      sun(64,64,20);heart(336,64,1.1);
      big('笑顔',236,140);
      small('egao',292,26);small('«Sonrisa»',326,20,true);
      [[70,330],[330,330]].forEach(([x,y])=>star(x,y,12));
    } else { // 七転び八起き
      big('七転び',150,80);big('八起き',248,80);
      small('nana korobi ya oki',298,24);small('«Cae siete veces, levántate ocho»',330,18,true);
      star(48,70,11);star(352,70,11);
    }
  } else if(group===13||group===14||group===15){
    // Estudio de japonés: kanji, números y frases por situación
    const jp="'Hiragino Maru Gothic ProN','Hiragino Sans','Yu Gothic','Noto Sans CJK JP','Noto Sans JP',sans-serif";
    const latin="'Avenir Next','Helvetica Neue',Arial,sans-serif";
    const rounded="'Arial Rounded MT Bold','Helvetica Rounded','Arial Black',sans-serif";
    const safe=text=>text.replace(/[^\x20-\x7e]/g,ch=>'&#'+ch.codePointAt(0)+';');
    const big=(text,y,size,x=200,family=jp)=>part+='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="'+family+'" font-weight="700" font-size="'+size+'" fill="'+fill()+'" stroke-width="2.6">'+safe(text)+'</text>';
    const small=(text,y,size,{italic=false,family=latin,x=200,anchor='middle'}={})=>part+='<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="'+family+'" font-weight="600" font-size="'+size+'"'+(italic?' font-style="italic"':'')+' fill="#302634" stroke="none">'+safe(text)+'</text>';
    const sun=(x,y,r)=>{
      for(let i=0;i<8;i++){const a=i*Math.PI/4;path('M'+(x+Math.cos(a)*(r+r*.25))+' '+(y+Math.sin(a)*(r+r*.25))+' L'+(x+Math.cos(a)*(r+r*.65))+' '+(y+Math.sin(a)*(r+r*.65)),false);}
      circle(x,y,r);
    };
    const heart=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M0 10 C-22 -6 -16 -24 0 -12 C16 -24 22 -6 0 10Z'));
    const moon=(x,y,r)=>path('M'+x+' '+(y-r)+' A'+r+' '+r+' 0 1 0 '+x+' '+(y+r)+' A'+(r*.72)+' '+r+' 0 1 1 '+x+' '+(y-r)+'Z');
    const drop=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M0 -14 Q11 3 0 10 Q-11 3 0 -14Z'));
    const fish=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>{path('M-16 0 L-28 -10 Q-24 0 -28 10Z');path('M-20 0 C-10 -12 12 -12 22 0 C12 12 -10 12 -20 0Z');circle(12,-2,2.5);});
    const onigiri=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>{path('M0 -22 Q4 -22 21 9 Q24 17 15 18 H-15 Q-24 17 -21 9 Q-4 -22 0 -22Z');rect(-8,1,16,17,2);});
    const ball=(x,y,s)=>{circle(x,y,18*s);path('M'+(x-18*s)+' '+y+' Q'+x+' '+(y-10*s)+' '+(x+18*s)+' '+y,false);};
    const diamond=(x,y,s)=>path('M'+x+' '+(y-20*s)+' L'+(x+15*s)+' '+y+' L'+x+' '+(y+20*s)+' L'+(x-15*s)+' '+y+'Z');
    const face=(x,y,r)=>{circle(x,y,r);circle(x-r*.35,y-r*.15,r*.09);circle(x+r*.35,y-r*.15,r*.09);path('M'+(x-r*.35)+' '+(y+r*.2)+' q'+(r*.35)+' '+(r*.35)+' '+(r*.7)+' 0',false);};
    const flame=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M0 16 C-16 6 -12 -10 0 -22 C-2 -8 10 -6 8 4 C14 0 14 -6 12 -12 C22 0 18 16 0 16Z'));
    const tree=(x,y,s)=>{rect(x-3*s,y,6*s,18*s,2);circle(x,y-4*s,15*s);};
    const coin=(x,y,s)=>{circle(x,y,16*s);circle(x,y,10*s);};
    const sprout=(x,y,s)=>{path('M'+(x-22*s)+' '+(y+12*s)+' Q'+x+' '+(y-2*s)+' '+(x+22*s)+' '+(y+12*s)+'Z');leaf(x,y+4*s,-35,.5*s);leaf(x,y+4*s,35,.5*s);};
    const paw=(x,y,s)=>{circle(x,y+4*s,9*s);[[-11,-8],[-4,-14],[4,-14],[11,-8]].forEach(([dx,dy])=>circle(x+dx*s,y+dy*s,4*s));};
    const bird=(x,y,s)=>path('M'+(x-14*s)+' '+y+' q'+(7*s)+' '+(-9*s)+' '+(14*s)+' 0 q'+(7*s)+' '+(-9*s)+' '+(14*s)+' 0',false);
    const horseshoe=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>path('M-14 14 V0 A14 14 0 0 1 14 0 V14 H7 V0 A7 7 0 0 0 -7 0 V14Z'));
    const bell=(x,y,s)=>transform('translate('+x+' '+y+') scale('+s+')',()=>{path('M-12 10 Q-12 -12 0 -12 Q12 -12 12 10Z');circle(0,13,3.5);});
    const mountain=(x,y,s)=>path('M'+(x-20*s)+' '+(y+12*s)+' L'+x+' '+(y-14*s)+' L'+(x+20*s)+' '+(y+12*s)+'Z');
    const motifs={
      leaves:(x,y)=>{leaf(x-4,y+14,-30,.75);leaf(x+4,y+14,30,.75);},
      sun:(x,y)=>sun(x,y,13),
      autumn:(x,y)=>leaf(x,y+16,40,.95),
      snow:(x,y)=>star(x,y,15,6),
      cloud:(x,y)=>cloud(x,y,.42),
      wave:(x,y)=>{wave(x,y-6,1);wave(x+6,y+8,.8);},
      drop:(x,y)=>{drop(x-8,y-4,.9);drop(x+8,y+8,.7);},
      pine:(x,y)=>pine(x,y+28,.45),
      mountain:(x,y)=>mountain(x,y,1),
      moon:(x,y)=>moon(x,y,15),
      flame:(x,y)=>flame(x,y,.9),
      tree:(x,y)=>tree(x,y,1),
      coin:(x,y)=>coin(x,y,1),
      sprout:(x,y)=>sprout(x,y,1),
      paw:(x,y)=>paw(x,y,1.1),
      bird:(x,y)=>{bird(x,y-4,1);bird(x+10,y+10,.7);},
      fish:(x,y)=>fish(x,y,1),
      horseshoe:(x,y)=>horseshoe(x,y,1),
      bell:(x,y)=>bell(x,y,1.1),
      heart:(x,y)=>heart(x,y,1.1),
      star:(x,y)=>star(x,y,15),
      sparkle:(x,y)=>{star(x-4,y-2,13);star(x+12,y+12,6);},
      smile:(x,y)=>face(x,y,16)
    };
    if(group===13){
      const [kanji,kun,on,romaji,meaning,motif]=kanjiList[variant];
      motifs[motif](58,62);motifs[motif](342,62);
      big(kanji,236,172);
      small((kun?'くん: '+kun+'　·　':'')+'おん: '+on,286,22,{family:jp});
      small(romaji,316,20);
      small(meaning,344,19,{italic:true});
    } else if(group===14){
      const [kanji,kana,romaji]=numberList[variant];
      const n=variant+1;
      big(String(n),92,56,64,rounded);
      big(kanji,140,98);
      small(kana,188,26,{family:jp});
      small(romaji,216,20);
      const drawers=[(x,y,s)=>star(x,y,22*s,5),(x,y,s)=>heart(x,y,1.3*s),(x,y,s)=>onigiri(x,y,1.1*s),(x,y,s)=>fish(x,y,.95*s),ball,
        (x,y,s)=>leaf(x,y+22*s,0,1.35*s),(x,y,s)=>cloud(x,y+6*s,.58*s),(x,y,s)=>drop(x,y,1.5*s),diamond,(x,y,s)=>moon(x,y,18*s)];
      const draw=drawers[variant];
      const rows=n>5?[Math.ceil(n/2),Math.floor(n/2)]:[n];
      const s=n<=3?1.8:n<=5?1.3:1.1;
      const ys=rows.length>1?[280,344]:[306];
      const gap=n<=3?100:n===4?80:n===5?70:68;
      rows.forEach((count,row)=>{for(let i=0;i<count;i++)draw(200+(i-(count-1)/2)*gap,ys[row],s);});
      star(340,70,14);star(310,104,8);
    } else {
      const [label,lines,romaji,meaning,icon]=phraseList[variant];
      small(label,46,15,{x:36,anchor:'start'});
      const icons={
        bubbles:()=>{path('M140 118 L128 142 L162 120Z');rect(108,64,112,56,18);circle(140,92,5);circle(164,92,5);circle(188,92,5);
          path('M268 136 L284 156 L252 138Z');rect(190,88,110,50,18);},
        bow:()=>{star(132,98,14);heart(200,100,1.7);star(268,98,14);},
        noren:()=>{rect(108,60,184,9,4);[116,174,232].forEach(x=>rect(x,70,52,72,4));circle(200,104,13);},
        water:()=>{path('M168 62 H232 L223 150 H177Z');path('M172 92 H228',false);rect(184,104,15,15,3);rect(204,112,13,13,3);circle(210,134,3);circle(192,138,2.5);path('M214 50 L208 120',false);},
        bowl:()=>{path('M126 96 A74 28 0 0 0 274 96 Z');path('M126 96 Q131 146 200 148 Q269 146 274 96',false);rect(178,146,44,9,3);
          transform('rotate(-14 270 66)',()=>{rect(214,58,120,7,3);rect(214,72,120,7,3);});path('M160 86 q8 -14 0 -26 M200 82 q8 -14 0 -26',false);},
        plate:()=>{path('M116 112 A84 26 0 1 0 284 112 A84 26 0 1 0 116 112Z');path('M146 112 A54 14 0 1 0 254 112 A54 14 0 1 0 146 112Z');
          path('M136 70 L292 90 L291 96 L135 76Z');path('M136 82 L292 102 L291 108 L135 88Z');},
        books:()=>{rect(140,120,122,22,4);rect(150,98,106,22,4);rect(134,76,114,22,4);[[160,120,142],[170,98,120],[154,76,98]].forEach(([x,a,b])=>path('M'+x+' '+a+' V'+b,false));},
        book:()=>{path('M200 82 Q160 64 118 72 V142 Q160 134 200 150Z');path('M200 82 Q240 64 282 72 V142 Q240 134 200 150Z');
          ['M132 90 Q160 84 188 94','M132 108 Q160 102 188 112','M212 94 Q240 84 268 90','M212 112 Q240 102 268 108'].forEach(d=>path(d,false));},
        bag:()=>{path('M182 72 Q182 52 200 52 Q218 52 218 72',false);rect(158,70,84,84,16);path('M158 92 Q158 66 182 66 H218 Q242 66 242 92 V116 H158Z');rect(193,108,14,16,3);},
        question:()=>{path('M180 128 L168 152 L204 130Z');rect(140,60,120,72,24);big('?',118,56,200,rounded);},
        friends:()=>{face(158,102,34);face(242,102,34);heart(200,64,.8);},
        bye:()=>{sun(126,98,22);heart(232,102,1.5);star(292,78,12);star(300,124,8);},
        shop:()=>{path('M164 84 H236 L246 152 H154Z');path('M182 84 Q182 62 200 62 Q218 62 218 84',false);circle(200,118,18);small('¥',126,22);}
      };
      icons[icon]();
      if(lines.length===1){big(lines[0][0],226,lines[0][1]);small(romaji,282,24);small(meaning,316,19,{italic:true});}
      else{big(lines[0][0],216,lines[0][1]);big(lines[1][0],278,lines[1][1]);small(romaji,316,22);small(meaning,344,18,{italic:true});}
    }
  } else {
    if(variant===0){
      circle(200,200,124);circle(200,200,104);star(200,200,95,6);
      for(let i=0;i<6;i++)transform('translate(200 200) rotate('+i*60+')',()=>path('M0 -119 L8 -104 L0 -89 L-8 -104Z'));
      [[65,65],[335,65],[65,335],[335,335]].forEach(([x,y])=>star(x,y,22));
    } else if(variant===1){
      leaf(200,316,-12,6.8);leaf(163,291,-55,3.6);leaf(239,294,55,3.7);
      [[79,77],[321,90],[75,320],[322,331]].forEach(([x,y])=>star(x,y,15));
    } else {
      path('M35 69 Q200 155 365 69',false);
      [79,137,200,263,321].forEach((x,i)=>{const y=[89,104,111,104,89][i];path('M'+(x-24)+' '+y+' H'+(x+24)+' L'+x+' '+(y+49)+'Z');});
      rect(114,214,172,123,10);rect(101,197,198,32,6);rect(184,197,32,140,3);
      path('M200 196 C122 202 145 144 178 162 Q196 174 200 196Z');path('M200 196 C278 202 255 144 222 162 Q204 174 200 196Z');
      star(64,242,19);star(335,265,22);
    }
  }
  return artURL('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="1100" height="1100"><g stroke="#302634" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">'+part+'</g></svg>');
}
const moreNames = {
  7:['Playa al atardecer','Bosque nevado','Campo y granero','Desierto de cactus','Faro en la costa','Globos sobre las colinas','Noche de acampada'],
  8:['Respira','Paso a paso','Hoy es un buen día','Gracias','Sueña en grande','Tú puedes'],
  9:['Mandala sencillo','Mandala de ondas','Mandala detallado','Mandala estrella','Mandala de corazones'],
  10:['Gato de la suerte','Onigiri sonrientes','Peces koi','Daruma','Fuji y la gran ola','Sombrilla y abanico'],
  12:['Konnichiwa · Hola','Itadakimasu · ¡Buen provecho!','Oyasuminasai · Buenas noches','Nihongo · Japonés','Yama to kawa · Montaña y río','Tenki · El tiempo','Tomodachi · Amigos','Mainichi ganbaru · Cada día'],
  11:['Arigatō · Gracias','Ganbatte · ¡Ánimo!','Ohayō · Buenos días','Yume · Sueño','Egao · Sonrisa','Nana korobi ya oki']
};
moreNames[13]=kanjiList.map(([kanji,,,,meaning])=>kanji+' · '+meaning.replace(/[«»]/g,'').split(' · ')[0]);
moreNames[14]=numberList.map(([kanji,,romaji],i)=>(i+1)+' · '+kanji+' · '+romaji.split(' · ')[0]);
moreNames[15]=phraseList.map(([label,lines,romaji])=>label+' · '+romaji);
const extraGroup = {1:[9], 2:[7], 3:[10], 5:[8], 7:[11,12,15], 8:[14], 9:[13]};
const collection = names.flatMap((titles,group)=>{
  const item=(art,variant,title)=>({id:'original-'+art+'-'+variant,title,category:categories[group],base:illustration(art,variant),original:true});
  const items=titles.map((title,variant)=>item(group,variant,title));
  for(const extra of extraGroup[group]||[])items.push(...moreNames[extra].map((title,variant)=>item(extra,variant,title)));
  return items;
});
