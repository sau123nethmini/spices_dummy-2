/* =====================================================================
   SUVANDA showcase
   1. Settings and products   <- edit these
   2. Page content            3. Bag and loose pieces
   4. Scroll story            5. Drying slider
   6. Cards, single product, ingredient wave
   7. Products page and enquiry list
   ===================================================================== */
{
/* ---------- 1. Settings and products ---------- */
// WhatsApp number in international format, digits only, e.g. "94771234567".
// While empty, the buttons open WhatsApp and let the visitor choose a chat.
const WHATSAPP = "";

// Photos are in the images folder: bag-<id>.webp, <id>-1.webp to <id>-6.webp, plus one bag-top.webp.
// soft = card colour, deep = hover/detail colour, on = text on deep
// lab = [label colour, sun colour, text colour], bits = how many loose pieces there are, size = how big they look
const PRODUCTS = [
  {id:"cinnamon",bits:6,size:1.2,type:"spice",name:"Cinnamon",si:"කුරුඳු",soft:"#f6dccb",deep:"#c9652c",on:"#2a0716",lab:["#7a2a16","#f7b80c","#fff"],about:"Thin layers of bark rolled into quills. Sweet, light and warm.",uses:["Tea","Rice","Desserts"]},
  {id:"pepper",bits:6,size:0.58,type:"spice",name:"Pepper",si:"ගම්මිරිස්",soft:"#e6e1e4",deep:"#f7b80c",on:"#360a20",lab:["#2c1420","#c81e2c","#fff"],about:"Whole black peppercorns with a sharp, clean heat.",uses:["Black curry","Eggs","Grilled meat"]},
  {id:"cardamom",bits:6,size:0.72,type:"spice",name:"Cardamom",si:"එනසාල්",soft:"#e4efcf",deep:"#2f7a45",on:"#fff",lab:["#d6e58f","#17603f","#17341f"],about:"Green pods with a cool, sweet perfume. Crush just before use.",uses:["Milk tea","Biryani","Watalappan"]},
  {id:"clove",bits:6,size:0.72,type:"spice",name:"Cloves",si:"කරාබු නැටි",soft:"#f7d3d3",deep:"#c81e2c",on:"#fff",lab:["#c81e2c","#f9a9c6","#fff"],about:"Dried flower buds. Strong and warm, so a few go a long way.",uses:["Yellow rice","Curry powder","Baking"]},
  {id:"mango",bits:6,size:1.15,type:"fruit",name:"Mango",si:"අඹ",soft:"#ffe5bd",deep:"#ff9d1e",on:"#360a20",lab:["#ff9d1e","#c81e2c","#360a20"],about:"Soft, chewy strips of ripe mango.",uses:["Snacking","Muesli","Yoghurt"]},
  {id:"pineapple",bits:6,size:1.1,type:"fruit",name:"Pineapple",si:"අන්නාසි",soft:"#fff2ae",deep:"#ffd21f",on:"#360a20",lab:["#ffd21f","#17603f","#17341f"],about:"Whole rings, tangy at first and then very sweet.",uses:["Snacking","Fruit cake","Cocktails"]},
  {id:"banana",bits:6,size:0.85,type:"fruit",name:"Banana",si:"කෙසෙල්",soft:"#f7edcf",deep:"#f9a9c6",on:"#360a20",lab:["#fbe9a8","#c81e2c","#5b1230"],about:"Coins of ripe banana with a caramel taste.",uses:["Cereal","Trail mix","Baking"]},
  {id:"papaya",bits:6,size:0.85,type:"fruit",name:"Papaya",si:"පැපොල්",soft:"#ffd9cc",deep:"#f0532d",on:"#2a0716",lab:["#f9a9c6","#f0532d","#5b1230"],about:"Bright, soft chunks with a mellow sweetness.",uses:["Snacking","Ice cream","Fruit salad"]},
  {id:"gourd",bits:6,size:1.05,type:"veg",name:"Bitter gourd",si:"කරවිල",soft:"#dcefc6",deep:"#8fc93f",on:"#17341f",lab:["#17603f","#c4e36a","#fff"],about:"Crisp rings, ready to fry for a karawila sambol.",uses:["Sambol","Curry","Stir-fry"]},
  {id:"carrot",bits:6,size:0.88,type:"veg",name:"Carrot",si:"කැරට්",soft:"#ffdfc4",deep:"#f27a1a",on:"#2a0716",lab:["#f27a1a","#17603f","#2a0716"],about:"Thin coins that turn tender in hot water.",uses:["Soup","Fried rice","Noodles"]},
  {id:"beet",bits:6,size:0.92,type:"veg",name:"Beetroot",si:"බීට්රූට්",soft:"#f6d0df",deep:"#8f1747",on:"#fff",lab:["#8f1747","#f9a9c6","#fff"],about:"Deep red chips with an earthy, sweet taste.",uses:["Curry","Salad","Snacking"]},
  {id:"moringa",bits:6,size:1.25,type:"veg",name:"Moringa",si:"මුරුංගා කොළ",soft:"#d3e8d8",deep:"#17603f",on:"#fff",lab:["#c4e36a","#17603f","#17341f"],about:"Murunga leaves dried on the stem, ready to crumble.",uses:["Mallung","Soup","Omelette"]}
];
// One entry per scroll stage: background and giant word colour
const STAGES = [
  {bg:"#f7b80c",word:"#d2232c"},
  {bg:"#f9a9c6",word:"#ffdbe7"},
  {bg:"#a90f49",word:"#820737"},
  {bg:"#bfe6cf",word:"#93d0ac"},
  {bg:"#f7b80c",word:"#ffd65c"}
];
const HERO = ["pepper","beet","gourd","papaya","clove"], // bags you can spin through on the first screen
   ORDER = ["beet","papaya","moringa"]; // bags on the last screen

const $ = (q,r=document)=>r.querySelector(q), $$ = (q,r=document)=>[...r.querySelectorAll(q)];
const clamp = (v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix = (a,b,t)=>a+(b-a)*t;
const smooth = (v,a=0,b=1)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const waLink = t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
let seed = 7; const rnd = ()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

/* ---------- 2. Page content ---------- */
$$("[data-wa]").forEach(a=>{a.href=waLink(a.dataset.wa);a.target="_blank";a.rel="noopener"});
$$("[data-list]").forEach(ul=>ul.innerHTML=PRODUCTS.filter(p=>p.type===ul.dataset.list)
  .map(p=>`<li><button data-open="${p.id}">${p.name}<span lang="si">${p.si}</span></button></li>`).join(""));
const SPOTS = [[13,31],[89,24],[96,54],[4,60],[17,93],[84,92]];
const bitSrc = (p,i)=>`images/${p.id}-${i%p.bits+1}.webp`;
const bits = (p,spots=SPOTS)=>spots.map(([x,y],i)=>`<img class="bit" alt="" src="${bitSrc(p,i)}" style="left:${x}%;top:${y}%;--z:${p.size};--i:${i};--r:${i*67-90}deg">`).join("");
const card = p=>`<button class="card" data-open="${p.id}" data-type="${p.type}" style="--soft:${p.soft};--deep:${p.deep};--on:${p.on}"><strong>${p.name}</strong>${bits(p)}<canvas class="bag" width="541" height="696"></canvas></button>`;
$("#rail").innerHTML = PRODUCTS.map(card).join("");
// Products page: one band per group
const GROUPS = [["spice","Spices","Whole spices to grind fresh at home."],["fruit","Dried fruits","Sliced ripe and dried until chewy."],["veg","Dried vegetables","Washed, cut and ready for the pot."]];
$("#shop-list").innerHTML = GROUPS.map(([t,title,text])=>`<section class="band ${t}" data-type="${t}"><div class="band-head"><h3>${title}</h3><p>${text}</p></div><div class="grid">${PRODUCTS.filter(p=>p.type===t).map(p=>`<article class="item">${card(p)}
  <div class="item-text"><p lang="si">${p.si}</p><p>${p.about}</p><p class="uses">Good in ${p.uses.join(", ").toLowerCase()}.</p><div class="item-act"><button class="btn pick" data-pick="${p.id}" aria-label="Add ${p.name} to my list" aria-pressed="false">Add to my list</button><button class="btn line" data-open="${p.id}" aria-label="View ${p.name}">View</button></div></div></article>`).join("")}</div></section>`).join("");

const words = $$("#words b");
function fitWords(){words.forEach(w=>{w.style.fontSize="200px";w.style.fontSize=Math.min(200*innerWidth*.95/w.offsetWidth,innerHeight*.86)+"px"})}

/* ---------- Opening: the sun rises, the bag drops in, the top tears off and the pieces fly out ---------- */
const intro=$("#intro"),skipIntro=calm||scrollY>40||(location.hash&&location.hash!=="#home");
let introT=skipIntro?-1e6:null; // when the opening began, in ms. null = still loading
const introAt=()=>introT===null?0:(performance.now()-introT)/1000;
words[0].innerHTML=[..."Suvanda"].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join("");
function startIntro(){if(introT!==null)return;introT=performance.now();document.body.classList.replace("waiting","play");intro.classList.add("go");setTimeout(()=>intro.remove(),900)}
function endIntro(){intro.remove();introT=-1e6;document.body.classList.remove("waiting","play")}
if(skipIntro)endIntro();else ["wheel","touchmove","keydown"].forEach(e=>addEventListener(e,()=>introT!==-1e6&&introAt()<2.6&&endIntro(),{once:true,passive:true}));

/* ---------- 3. Bag and loose pieces ---------- */
const load = src=>{const i=new Image();i.src=src;return i}, ready = i=>i.complete&&i.naturalWidth>0;
const JW=860, JH=1306;                    // size of a bag photo
const lid = load("images/bag-top.webp");
PRODUCTS.forEach(p=>{p.bag=load(`images/bag-${p.id}.webp`);p.pics=Array.from({length:p.bits},(_,i)=>load(bitSrc(p,i)))});
const byId = id=>PRODUCTS.find(p=>p.id===id);

// The printing on a label. LX, LY, LW and LH are where the label sits on the bag photo.
const LX=158, LY=508, LW=544, LH=443;
function printLabel(p){
  const c=document.createElement("canvas");c.width=LW;c.height=LH;const x=c.getContext("2d"),[,sun,ink]=p.lab,m=LW/2;
  x.save();x.translate(m,138);x.scale(1.2,1.2);x.fillStyle=sun;x.beginPath();x.arc(0,0,40,Math.PI,0);x.fill();
  for(let i=0;i<=8;i++){x.save();x.rotate(-Math.PI/2+i*Math.PI/8);x.beginPath();x.moveTo(-5,-50);x.lineTo(5,-50);x.lineTo(11,i%2?-72:-84);x.lineTo(-11,i%2?-72:-84);x.fill();x.restore()}x.restore();
  x.fillStyle=ink;x.textAlign="center";x.font='800 142px "Gemunu Libre",sans-serif';x.fillText("Suvanda",m,268,LW-50);
  x.font='700 66px "Gemunu Libre",sans-serif';x.fillText(p.name,m,342,LW-70);x.font='600 38px "Yaldevi",sans-serif';x.fillText(p.si,m,398,LW-70);return c}

// Draw a bag centred on 0,0 in photo pixels. turn 0 to 1 flips it once, from product a to product b.
// open 0 to 1 tears the top strip off. sway leans the bag a little.
function drawBag(c,a,b,turn,open,sway=0){
  const f=Math.cos(turn*Math.PI),p=f>=0||!b?a:b,wide=Math.max(.14,Math.abs(f))*(1-Math.abs(sway)*.1),edge=(1-Math.abs(f))*(f>=0?1:-1);if(!p)return;
  c.save();c.transform(wide,edge*.1+sway*.05,sway*.1,1,0,0);
  if(ready(p.bag))c.drawImage(p.bag,-JW/2,-JH/2);p.print||=printLabel(p);c.drawImage(p.print,LX-JW/2,LY-JH/2);
  if(ready(lid)){const y=-JH/2+126;c.translate(JW*.42,y);c.rotate(open*.62);c.translate(-JW*.42+open*150,-y-open*210);c.drawImage(lid,-JW/2,-JH/2)}
  c.restore()}
function bagOn(cv,p){const x=cv.getContext("2d"),go=()=>{const z=Math.min(cv.width/JW,cv.height/JH);x.setTransform(z,0,0,z,cv.width/2,cv.height/2);x.clearRect(-JW,-JH,JW*2,JH*2);drawBag(x,p,null,0,0)};
  go();[p.bag,lid].forEach(i=>ready(i)||i.addEventListener("load",go,{once:true}))}

// Slots: 0 is the first screen, 1 to 12 are the products in order
const SLOT=[byId(HERO[0]),...PRODUCTS];
const WIDE=[[-.25,-.3],[.25,-.27],[-.31,-.03],[.3,.0],[-.085,.43],[.1,.42],[-.41,-.27],[.42,-.2]], TALL=[[-.36,-.19],[.37,-.2],[-.41,.0],[.41,.03],[-.24,.21],[.27,.22]];
const pieces=[];
SLOT.forEach((p,n)=>{if(n)for(let i=0;i<8;i++){const q=p;pieces.push({n,i,p:q,pic:q.pics[i%q.bits],k:.75+rnd()*.5,a:rnd()*6.3,w:(rnd()-.5)*.5,f:rnd()*6.3,front:i%3===1})}});
// First screen: pieces circle the open bag on a tilted ring, passing behind it and in front of it
const ORBIT=Array.from({length:26},(_,i)=>{const p=PRODUCTS[(i*5+1)%12];return{i,p,pic:p.pics[i%6],at:i/26*Math.PI*2+(rnd()-.5)*.22,rad:.84+rnd()*.32,lift:(rnd()-.5)*.2,k:.7+rnd()*.4,a:rnd()*6.3,w:(rnd()-.5)*.8}});
let current=null,from=null; // the product page that is open, and the button that opened it
let spin=null,ptr=[-999,-999]; // spin: the bag change you start by pressing the bag
function flipBag(){if(spin||s>.05||introAt()<2.4)return;const n=HERO[(HERO.indexOf(SLOT[0].id)+1)%HERO.length];if(ready(byId(n).bag))spin={to:byId(n),t0:performance.now()}}
const pours=[1,2,3].flatMap(g=>Array.from({length:14},(_,i)=>{const p=PRODUCTS[(g-1)*4+i%4];return{g,i,p,pic:p.pics[i%p.bits],x:rnd()-.5,a:rnd()*6,w:rnd()*4-2}}));

const cv=$("#stage");let cx=cv.getContext("2d"),W=0,H=0,DPR=1;
function sizeStage(){W=innerWidth;H=cv.clientHeight||innerHeight;DPR=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR)}
function piece(o,x,y,size,ang,flip=1){if(!ready(o.pic)||size<2)return;const k=size*o.p.size/Math.max(o.pic.width,o.pic.height);cx.save();cx.translate(x,y);cx.rotate(ang);cx.scale(k,k*flip);cx.drawImage(o.pic,-o.pic.width/2,-o.pic.height/2);cx.restore()}

const settle=v=>v<=0?0:v>=1?1:1-Math.exp(-6*v)*Math.cos(v*11); // lands, then bounces a little
function drawStage(s,t,time,mx,my){
  const I=introAt();
  cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);
  const narrow=W<800,bob=calm?0:Math.sin(time*.9)*H*.006,jx=W/2,jy=H*(narrow?.32:.5)+bob,size=narrow?Math.min(H*.43,W*.98):H*.74;
  if(s>=3.5){ // last screen: three bags together
    const x0=narrow?W/2:W*.71,z=(narrow?Math.min(H*.36,W*.8):Math.min(H*.6,W*.42))/JH;
    [[1,-.62,-.04,.78,-.1],[2,.62,-.04,.78,.1],[0,0,.03,1,-.02]].forEach(([i,dx,dy,k,r])=>{cx.save();cx.translate(x0+dx*JW*z+mx*8*k,jy+dy*JH*z+(calm?0:Math.sin(time+i)*5));cx.rotate(r);cx.scale(z*k,z*k);drawBag(cx,byId(ORDER[i]),null,0,0,mx*.2);cx.restore()});return}
  const seg=Math.floor(s),f=s-seg,moving=s<3&&f>.001,rest=settle((I-1.05)/1.1)*.5,open=seg?(moving?smooth(f,.03,.24)*(1-smooth(f,.8,.97)):0):mix(rest,1,smooth(f,.03,.24))*(1-smooth(f,.8,.97));
  let n=Math.min(12,Math.floor(t)),fr=t-n,turn=smooth(fr,.12,.88),from=SLOT[n],next=SLOT[n+1];const drop=seg?0:(1-settle((I-.35)/1.15))*-H*1.05;
  if(spin){const q=(performance.now()-spin.t0)/1100;if(q>=1){SLOT[0]=spin.to;spin=null;if(n===0)from=SLOT[0]}else if(n===0&&fr<.05){next=spin.to;turn=smooth(q)}else spin=null}
  const k=size/JH*(1-open*.12),jyy=jy+open*size*.1,mouth=jyy-size*.4*(1-open*.12);
  const homes=narrow?TALL:WIDE,unit=narrow?W*.24:H*.19,front=[];
  for(const o of pieces){const d=t-o.n;if(Math.abs(d)>=1||o.i>=homes.length)continue;
    const h=homes[o.i],hx=jx+h[0]*W+mx*(o.front?-26:-12),hy=jy+h[1]*H+my*(o.front?-18:-8)+(calm?0:Math.sin(time*.8+o.f)*8),ang=o.a+(calm?0:time*o.w*.5)+d*2.2,flip=calm?1:.82+.18*Math.sin(time*.7+o.f);
    let x=hx,y=hy,z=unit*o.k,show=o.front;
    if(d<0){const q=1-Math.pow(1-smooth(1+d,.5,1),2);x=mix(jx,hx,q);y=mix(jyy,hy,q)-Math.sin(q*Math.PI)*H*.06;z*=mix(.3,1,q);show=show&&q>.75}
    else{const q=smooth(d,.02,.62);x=jx+(hx-jx)*(1+q*2.4);y=jy+(hy-jy)*(1+q*2.4);z*=1+q*.5}
    if(show)front.push([o,x,y,z,ang,flip]);else piece(o,x,y,z,ang,flip)}
  if(seg===0&&I>1.05){const out=smooth(I,1.15,2.5),rx=narrow?W*.46:Math.min(W*.42,H*.86),ry=narrow?H*.075:H*.125;
    for(const o of ORBIT){if(narrow&&o.i%2)continue;const q=smooth(f,.05+o.i*.011,.36+o.i*.011);if(q>=1)continue;
      const an=o.at+(calm?0:time*.2)+f*2.5+(1-out)*2.6,sn=Math.sin(an),cs=Math.cos(an),dep=(sn+1)/2,ex=cs*rx*o.rad,ey=sn*ry*o.rad+o.lift*H-(narrow?H*.01:H*.045)+Math.max(0,sn)*(1-Math.min(1,Math.abs(cs)*1.25))*H*(narrow?.1:.16);
      let x=jx+(ex*.985+ey*.17)*out+mx*mix(-8,-30,dep),y=mix(mouth,jyy+ey-ex*.17,out)+my*mix(-6,-20,dep)-Math.sin(out*Math.PI)*H*.22,z=unit*o.k*mix(.62,1.2,dep)*mix(.3,1,out);
      const px=x-ptr[0],py=y-ptr[1],pr=Math.hypot(px,py)||1,push=calm?0:70*Math.exp(-pr*pr/22000);x+=px/pr*push;y+=py/pr*push;
      if(q>0){x=mix(x,jx+(o.rad-1)*90,q);y=mix(y,mouth+size*.05,q)-Math.sin(q*Math.PI)*H*.14;z*=mix(1,.55,q)}
      const g=[o,x,y,z,o.a+(calm?0:time*o.w*.5)+q*3,1];if(sn>.12&&q<.35&&out>.35)front.push(g);else piece(...g)}}
  if(moving)for(const o of pours)if(o.g===seg+1){const q=clamp((f-.2-o.i*.026)/.24);if(q<=0||q>=1)continue; // new harvest drops into the open bag
    piece(o,jx+o.x*W*.5*(1-q)**1.5+o.x*size*.3*q,mix(-H*.15,mouth+size*.2,q*q),unit*.72,o.a+q*o.w*2)}
  if(!seg&&I<.35)return;cx.save();cx.translate(jx,jyy+drop);cx.rotate(-.17*(1-smooth(s,0,.5))+mx*.03);cx.scale(k,k);drawBag(cx,from,next,turn,open,calm?0:mx*.28+Math.sin(time*.5)*.07);cx.restore();
  front.forEach(a=>piece(...a))}

// Product page: the top tears off, the product's own pieces fly out and keep circling the bag
const RINGOF=Array.from({length:13},(_,i)=>({i,at:i/13*Math.PI*2+(rnd()-.5)*.25,rad:.82+rnd()*.3,lift:(rnd()-.5)*.24,k:.75+rnd()*.45,a:rnd()*6.3,w:(rnd()-.5)*1.1}));
let shownAt=0;
function drawDetail(p,time){
  const c=$("#d-pic canvas");if(!c)return;const w=c.clientWidth,h=c.clientHeight,k=Math.min(devicePixelRatio||1,2);if(!w)return;
  if(c.width!==Math.round(w*k)||c.height!==Math.round(h*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}
  const main=cx;cx=c.getContext("2d");cx.setTransform(k,0,0,k,0,0);cx.clearRect(0,0,w,h);
  const I=calm?9:(performance.now()-shownAt)/1000,box=c.getBoundingClientRect(),size=Math.min(h*.76,w*.62*JH/JW),jx=w/2,jy=h*.54+(calm?0:Math.sin(time*1.1)*h*.008),
    open=settle((I-.45)/1.1)*.42,out=smooth(I,.55,1.9),mouth=jy-size*.4,front=[];
  for(const o of RINGOF){if(!out)break;const an=o.at+(calm?0:time*.38)+(1-out)*2.4,sn=Math.sin(an),cs=Math.cos(an),dep=(sn+1)/2;
    let x=jx+cs*w*.4*o.rad*out,y=mix(mouth,jy+sn*h*.1+cs*w*.05+o.lift*h*Math.abs(cs)+Math.max(0,sn)*(1-Math.min(1,Math.abs(cs)*1.1))*h*.24,out)-Math.sin(out*Math.PI)*h*.2;
    const px=x+box.left-ptr[0],py=y+box.top-ptr[1],pr=Math.hypot(px,py)||1,push=calm?0:60*Math.exp(-pr*pr/16000);x+=px/pr*push;y+=py/pr*push;
    const g=[{p,pic:p.pics[o.i%p.bits]},x,y,h*.17*o.k*mix(.62,1.12,dep)*mix(.3,1,out),o.a+(calm?0:time*o.w*.6),1];if(sn>.1&&out>.35)front.push(g);else piece(...g)}
  cx.save();cx.translate(jx,jy);cx.rotate(calm?0:Math.sin(time*.8)*.045);cx.scale(size/JH,size/JH);drawBag(cx,p,null,0,open,calm?0:Math.sin(time*.6)*.16);cx.restore();
  front.forEach(g=>piece(...g));cx=main}

/* ---------- 4. Scroll story ---------- */
const stageEls=$$("[data-stage]"),toneEls=$$("[data-tone]"),rows=PRODUCTS.map(p=>$(`.harvest [data-open="${p.id}"]`));
let stops=[],s=0,t=0,to=[0,0],mx=0,my=0,tx=0,ty=0;
function measure(){stops=stageEls.map(e=>({top:e.offsetTop,end:e.offsetTop+Math.max(0,e.offsetHeight-innerHeight)}));fitWords();sizeStage()}
// Turn the scroll position into [stage, product slot]
function storyAt(y){
  for(let i=0;i<4;i++){const a=stops[i],b=stops[i+1];
    if(y<=a.end){if(!i)return[0,0];const q=clamp((y-a.top)/(a.end-a.top))*4,k=Math.min(3,Math.floor(q));return[i,(i-1)*4+1+k+(k<3?smooth(q-k,.45,1):0)]}
    if(y<b.top){if(i===3)return y>$("#products").offsetTop-innerHeight*.2?[4,12]:[3,12];const f=(y-a.end)/(b.top-a.end);return[i+f,i*4+f]}}
  return[4,12]}
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const blend=(a,b,k)=>{a=hex(a);b=hex(b);return `rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k)))})`};
const leaving=$$(".hero-in,.harvest .pin").slice(0,3);
let then=0;
function frame(ms){
  requestAnimationFrame(frame);if(current&&!$("#detail").hidden){drawDetail(current,ms/1000);return}if(!$("#shop").hidden)return;const dt=Math.min(.25,(ms-then)/1000);then=ms;to=storyAt(scrollY);
  const ease=1-Math.exp(-dt*8);if(calm||Math.abs(to[0]-s)>1.5){s=to[0];t=to[1]}else{s+=(to[0]-s)*ease;t+=(to[1]-t)*ease}
  if(Math.abs(to[0]-s)<.0008)s=to[0];if(Math.abs(to[1]-t)<.0008)t=to[1];mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  const tone=toneEls.find(e=>{const b=e.getBoundingClientRect();return b.top<=40&&b.bottom>40});$("#top").classList.toggle("light",tone?tone.dataset.tone==="light":true);
  // The solid drying and product sections hide the stage, so rest while they fill the screen
  const d=$("#drying").getBoundingClientRect(),p=$("#products").getBoundingClientRect();if(d.top<=0&&p.bottom>=innerHeight)return;
  const a=Math.min(3,Math.floor(s)),f=s-a,rise=$("#bg i");$("#bg").style.background=STAGES[a].bg;rise.style.background=STAGES[a+1].bg;rise.style.transform=`translateY(${(1-f)*106}%)`;
  $("#burst").style.opacity=a?0:1;
  words.forEach((w,i)=>{const k=s-i,on=Math.abs(k)<.98;w.style.visibility=on?"visible":"hidden";if(on){w.style.color=STAGES[i].word;w.style.transform=`translate(-50%,-50%) translate(${-mx*14}px,${-Math.sign(k)*smooth(Math.abs(k))*innerHeight}px) rotate(${k*-7}deg)`}});
  // Text fades as it leaves, so it never runs into the bag or the header
  const narrow=innerWidth<800;leaving.forEach((e,i)=>{const o=1-smooth(to[0]-i,narrow?.12:.45,narrow?.36:.72);e.style.opacity=o;e.style.visibility=o?"":"hidden"});
  const now=Math.round(t)-1;rows.forEach((b,i)=>b.classList.toggle("on",i===now));
  if($("#detail").hidden)drawStage(s,t,ms/1000,mx,my)}
addEventListener("pointermove",e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;ptr=e.pointerType==="mouse"?[e.clientX,e.clientY]:[-999,-999]},{passive:true});
$("#spin").onclick=flipBag;
$("#home").addEventListener("click",e=>{if(!e.target.closest("a,button")&&Math.abs(e.clientX-innerWidth/2)<innerHeight*.28)flipBag()});
let lastW=innerWidth;addEventListener("resize",()=>{if(innerWidth!==lastW||innerWidth>800){lastW=innerWidth;measure()}});

/* ---------- 5. Drying slider ---------- */
const ring=$("#ring"),rx=ring.getContext("2d"),dry=$("#dry");let d0=0,dT=0,steam=[],touched=false,ringOn=false;
const tray=load("images/tray.webp"),RINGS=[0,1,2,3,4,5,6].map(i=>({fresh:load("images/ring-fresh.webp"),dried:load("images/ring-dried.webp"),spin:i*2.1,flip:i%2?-1:1,
  x:i===6?0:Math.cos(i*Math.PI/3)*.278,y:i===6?0:Math.sin(i*Math.PI/3)*.278,lag:[.1,.16,.05,.2,.12,.02,.24][i],turn:[.12,-.1,.06,-.14,.1,-.06,.16][i]}));
const shadowOf=document.createElement("canvas");shadowOf.width=shadowOf.height=160;{const c=shadowOf.getContext("2d"),g=c.createRadialGradient(80,80,40,80,80,80);g.addColorStop(0,"rgba(30,8,4,.75)");g.addColorStop(.55,"rgba(30,8,4,.5)");g.addColorStop(1,"rgba(30,8,4,0)");c.fillStyle=g;c.fillRect(0,0,160,160)}
const puffOf=document.createElement("canvas");puffOf.width=puffOf.height=96;{const c=puffOf.getContext("2d"),g=c.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,"rgba(255,250,240,.5)");g.addColorStop(1,"rgba(255,250,240,0)");c.fillStyle=g;c.fillRect(0,0,96,96)}
function drawRing(){
  const S=ring.clientWidth,k=Math.min(devicePixelRatio||1,2);if(ring.width!==Math.round(S*k))ring.width=ring.height=Math.round(S*k);
  rx.setTransform(k,0,0,k,0,0);rx.clearRect(0,0,S,S);if(ready(tray))rx.drawImage(tray,S*.01,S*.01,S*.98,S*.98);
  for(const o of RINGS){const q=smooth(d0,o.lag*.6,.72+o.lag),D=S*.268*mix(1,.74,q),x=S*(.5+o.x),y=S*(.5+o.y);if(!ready(o.dried)||!ready(o.fresh))continue;
    rx.drawImage(shadowOf,x-D*.6+S*.008,y-D*.6+S*.014,D*1.2,D*1.2);rx.save();rx.translate(x,y);rx.rotate(o.spin+o.turn*q);rx.scale(o.flip,1);
    rx.drawImage(o.dried,-D/2,-D/2,D,D);if(q<1){rx.globalAlpha=1-smooth(q,.15,.95);rx.drawImage(o.fresh,-D/2,-D/2,D,D)}rx.restore()}
  steam=steam.filter(p=>p.l>0); // water leaving as steam
  for(const p of steam){p.l-=.011;p.y-=p.v;p.x+=Math.sin(p.l*7+p.f)*S*.0012;const z=p.r*(2-p.l);rx.globalAlpha=Math.sin(clamp(p.l)*Math.PI)*.42*clamp((p.y-z*1.5)/(S*.12));rx.drawImage(puffOf,p.x-z,p.y-z*1.5,z*2,z*3)}rx.globalAlpha=1;return S}
function dryText(){const g=mix(1000,140/.82,d0);$("#grams").textContent=Math.round(g/10)*10+" g";$("#water").textContent=Math.round((1-140/g)*100)+"% water"}
function dryLoop(){
  if(!ringOn)return;const gap=dT-d0;d0=calm?dT:d0+gap*(touched?.12:.016);if(Math.abs(dT-d0)<.004)d0=dT;
  const S=drawRing();if(!calm&&gap>.02&&steam.length<70){const o=RINGS[Math.floor(Math.random()*7)];steam.push({x:S*(.5+o.x+(Math.random()-.5)*.18),y:S*(.5+o.y),r:S*(.03+Math.random()*.045),v:S*(.0022+Math.random()*.002),f:Math.random()*6,l:1})}
  if(!touched)dry.value=d0*100;dryText();requestAnimationFrame(dryLoop)}
dry.addEventListener("input",()=>{touched=true;dT=dry.value/100});
new IntersectionObserver(([e])=>{const was=ringOn;ringOn=e.isIntersecting;if(ringOn&&!was)dryLoop();if(e.intersectionRatio>.6&&!touched)dT=1},{threshold:[0,.65]}).observe(ring);

/* ---------- 6. Cards, product page, ingredient wave ---------- */
const rail=$("#rail"),pill=$("#pill"),detail=$("#detail");
$$("#products .filters button").forEach(b=>b.onclick=()=>{$$("#products .filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  $$("#rail .card").forEach(c=>c.style.display=b.dataset.f!=="all"&&c.dataset.type!==b.dataset.f?"none":"");rail.scrollTo({left:0});pickCard()});
const slide=d=>rail.scrollBy({left:d*rail.clientWidth*.75,behavior:calm?"auto":"smooth"});
$("#prev").onclick=()=>slide(-1);$("#next").onclick=()=>slide(1);
rail.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();slide(e.key==="ArrowRight"?1:-1)}});
rail.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;pill.style.opacity=e.target.closest(".card")?1:0;pill.style.transform=`translate(${Math.min(e.clientX+16,innerWidth-150)}px,${e.clientY+14}px)`});
rail.addEventListener("pointerleave",()=>pill.style.opacity=0);
// On touch screens the card nearest the middle blooms by itself
const touch=matchMedia("(hover:none)").matches;
function pickCard(){if(!touch)return;const m=innerWidth/2;let best,bd=1e9;$$("#rail .card").forEach(c=>{const b=c.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-m);c.classList.remove("on");if(b.width&&d<bd){bd=d;best=c}});best&&best.classList.add("on")}
let pk;rail.addEventListener("scroll",()=>{clearTimeout(pk);pk=setTimeout(pickCard,90)},{passive:true});

const pow=$("#powder"),px=pow.getContext("2d");let busy=false;
function stampsOf(pics,S,k){ // small copies of the pieces with a soft shadow, quick to draw many times
  return pics.filter(ready).map(o=>{const z=S*k/Math.max(o.width,o.height),c=document.createElement("canvas"),q=14*k;c.width=Math.ceil(o.width*z+q*2);c.height=Math.ceil(o.height*z+q*2);
    const x=c.getContext("2d");x.shadowColor="rgba(25,4,14,.55)";x.shadowBlur=9*k;x.shadowOffsetY=5*k;x.drawImage(o,q,q,o.width*z,o.height*z);return c})}
function carpet(stamps,S,k,base){ // a tightly packed tile of pieces that sits underneath, so no gaps show
  const R=Math.random,T=Math.round(S*5*k),tile=document.createElement("canvas");tile.width=tile.height=T;const tx=tile.getContext("2d");tx.fillStyle=base;tx.fillRect(0,0,T,T);
  if(stamps.length){const n=17,put=[];for(let i=0;i<n*n;i++)put.push([(i%n+R())*T/n,(Math.floor(i/n)+R())*T/n]);put.sort(()=>R()-.5);
    for(const [x,y] of put){const c=stamps[Math.floor(R()*stamps.length)],a=R()*6.3,z=.8+R()*.3,m=S*k*.75;
      for(const dx of [0,x<m?T:x>T-m?-T:0])for(const dy of [0,y<m?T:y>T-m?-T:0]){tx.setTransform(Math.cos(a)*z,Math.sin(a)*z,-Math.sin(a)*z,Math.cos(a)*z,x+dx,y+dy);tx.drawImage(c,-c.width/2,-c.height/2);if(!dx&&!dy&&x>=m&&x<=T-m&&y>=m&&y<=T-m)break}}
    tx.setTransform(1,0,0,1,0,0);tx.fillStyle="rgba(30,5,16,.2)";tx.fillRect(0,0,T,T)}
  return tile}
function sweep(p,swap){ // a wave of the product's own pieces rolls across the screen; the page changes behind it
  if(busy)return;if(calm){swap();return}busy=true;
  const W=innerWidth,H=innerHeight,k=Math.min(devicePixelRatio||1,1.25),t0=performance.now(),TIME=1600;pow.width=Math.round(W*k);pow.height=Math.round(H*k);let done=false;
  const S=Math.max(105,Math.min(W,H)*.2)*Math.min(1.2,Math.max(.8,p.size));
  const R=Math.random,stamps=stampsOf(p.pics,S,k);
  const band=W+S*3.6,bow=y=>Math.sin(clamp(y/H)*Math.PI)*S*.9,list=[];
  const add=(b,y,z,edge)=>list.push({b,y,z,edge,a:R()*6.3,w:(R()-.5)*7,f:R()*6.3,c:stamps[Math.floor(R()*stamps.length)]});
  if(stamps.length){
    const g=S*.7;for(let b=S*.5;b<band-S*.4;b+=g)for(let y=-g*.3;y<H+g;y+=g)add(b+(R()-.5)*g*.7,y+(R()-.5)*g*.7,.9+R()*.35,0);
    for(const at of [0,band])for(let y=-S*.2;y<H+S*.3;y+=S*.2)add(at+(R()-.5)*S*.5,y,.95+R()*.35,1);      // full edges
    for(const at of [-1,1])for(let n=0;n<Math.round(H/S*3.4);n++)add((at<0?0:band)+at*S*(.5+R()*R()*3.2),R()*H,.45+R()*.5,2)} // strays flying ahead and behind
  list.sort((a,b)=>(a.edge?1:0)-(b.edge?1:0)||R()-.5);
  const tile=carpet(stamps,S,k,blend(p.deep,"#360a20",.6));
  const under=px.createPattern(tile,"repeat");
  const step=now=>{const t=clamp((now-t0)/TIME),go=t<.5?.5*(1-Math.pow(1-t*2,1.7)):.5+.5*Math.pow(t*2-1,1.7),head=mix(-S*4.7,W+band+S*3.8,go);
    if(!done&&t>=.5){done=true;swap()}
    px.setTransform(k,0,0,k,0,0);px.clearRect(0,0,W,H);
    px.setTransform(1,0,0,1,head*k,0);px.fillStyle=under;px.beginPath(); // the carpet moves with the wave
    for(let i=0;i<=24;i++)px.lineTo((bow(i/24*H)+S*(Math.sin(i*2.4)*.1-.3))*k,i/24*H*k);for(let i=24;i>=0;i--)px.lineTo((bow(i/24*H)-band+S*(Math.sin(i*2.9)*.1+.3))*k,i/24*H*k);px.fill();
    for(const o of list){const x=head-o.b+bow(o.y),y=o.y+Math.sin(t*9+o.f)*S*(o.edge===2?.28:.07);if(x<-S||x>W+S)continue;
      const an=o.a+t*o.w,cs=Math.cos(an)*o.z,sn=Math.sin(an)*o.z;px.setTransform(cs,sn,-sn,cs,x*k,y*k);px.drawImage(o.c,-o.c.width/2,-o.c.height/2)}
    if(t<1)requestAnimationFrame(step);else{px.setTransform(1,0,0,1,0,0);px.clearRect(0,0,pow.width,pow.height);busy=false}};
  requestAnimationFrame(step)}

function show(p){current=p;detail.style.setProperty("--deep",p.deep);detail.style.setProperty("--on",p.on);
  shownAt=performance.now()+(calm?0:480);$("#d-pic").innerHTML="<canvas></canvas>";
  $("#d-pick").dataset.pick=p.id;showPicked();$("#d-name").textContent=p.name;$("#d-si").textContent=p.si;$("#d-about").textContent=p.about;$("#d-uses").innerHTML=p.uses.map(u=>`<li>${u}</li>`).join("");
  Object.assign($("#d-wa"),{href:waLink(`Hello Suvanda, I would like to ask about ${p.name}.`),target:"_blank",rel:"noopener"});detail.scrollTop=0}
const rest=[$("#main"),$("#top"),$("#foot")],shop=$("#shop");
function layers(){ // only the top page can be scrolled, clicked or reached with the keyboard
  const d=!detail.hidden,p=!shop.hidden;rest.forEach(x=>{x.inert=d||p;x.style.visibility=p?"hidden":""});shop.inert=d;document.documentElement.style.overflow=d||p?"hidden":"";
  $("#pick-bar").classList.toggle("up",picked.size>0&&p&&!d)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b||busy)return;const p=PRODUCTS.find(x=>x.id===b.dataset.open);from=b;pill.style.opacity=0;
  sweep(p,()=>{show(p);detail.hidden=false;layers();$("#d-close").focus({preventScroll:true})})});
function shut(){if(detail.hidden||busy)return;sweep(current,()=>{detail.hidden=true;layers();from&&from.focus({preventScroll:true})})}
$("#d-close").onclick=shut;addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
$("#d-next").onclick=()=>{const p=PRODUCTS[(PRODUCTS.indexOf(current)+1)%PRODUCTS.length];sweep(p,()=>show(p))};

/* ---------- 7. Products page and enquiry list ---------- */
let picked=new Set();try{picked=new Set(JSON.parse(localStorage.getItem("suvanda-list")||"[]").filter(id=>byId(id)))}catch{}
function showPicked(){
  const names=[...picked].map(id=>byId(id).name),n=names.length;
  $$("[data-pick]").forEach(b=>{const on=picked.has(b.dataset.pick);b.setAttribute("aria-pressed",on);b.textContent=on?"In my list":"Add to my list"});
  $("#pick-count").textContent=n===1?"1 bag in my list":n+" bags in my list";$("#pick-names").textContent=names.join(", ");
  Object.assign($("#pick-send"),{href:waLink("Hello Suvanda, please send me the price and delivery for these bags:\n"+names.map(x=>"- "+x).join("\n")),target:"_blank",rel:"noopener"});
  try{localStorage.setItem("suvanda-list",JSON.stringify([...picked]))}catch{}layers()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(!b)return;const id=b.dataset.pick;picked.has(id)?picked.delete(id):picked.add(id);showPicked()});
$("#pick-clear").onclick=()=>{picked.clear();showPicked()};
$$("#shop .filters button").forEach(b=>b.onclick=()=>{$$("#shop .filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));$$("#shop .band").forEach(x=>x.hidden=b.dataset.f!=="all"&&x.dataset.type!==b.dataset.f)});
const MIX={id:"mix",size:1,deep:"#f7b80c",pics:PRODUCTS.map(p=>p.pics[0])}; // the wave for this page mixes every ingredient
function route(now){ // #shop in the address opens the products page, so Back and shared links work
  const want=location.hash==="#shop";if(want===!shop.hidden)return;if(busy){setTimeout(route,150);return}
  const go=()=>{shop.hidden=!want;layers();if(want){shop.scrollTop=0;$("#shop-title").focus({preventScroll:true})}else{let to=null;try{to=location.hash&&$(location.hash)}catch{}to&&to.scrollIntoView({behavior:"instant"})}};
  if(now===true)go();else sweep(MIX,go)}
addEventListener("hashchange",()=>{if(!detail.hidden){detail.hidden=true;layers()}route()});

/* ---------- Start ---------- */
measure();drawRing();requestAnimationFrame(frame);
const fonts=Promise.all(['800 40px "Gemunu Libre"','700 40px "Gemunu Libre"','600 20px "Yaldevi"'].map(f=>document.fonts.load(f,"Suvanda සුවඳ"))).catch(()=>{});
const paint=()=>{PRODUCTS.forEach(p=>{p.print=null;$$(`.card[data-open="${p.id}"] .bag`).forEach(c=>bagOn(c,p))});fitWords()};
paint();fonts.then(paint);pickCard();showPicked();route(true);
addEventListener("load",measure);
if(!skipIntro){ // each ray of the sun lights up as the first pictures arrive
  const need=[lid,SLOT[0].bag,...ORBIT.map(o=>o.pic)],rays=$$("#intro .ray"),t0=performance.now();
  const wait=()=>{if(introT!==null)return;const past=performance.now()-t0,done=need.filter(ready).length/need.length,lit=Math.min(done*9,past/110);
    rays.forEach((r,i)=>r.classList.toggle("lit",i<lit));if((lit>=9&&past>1500)||past>6000)startIntro();else requestAnimationFrame(wait)};wait()}
}
