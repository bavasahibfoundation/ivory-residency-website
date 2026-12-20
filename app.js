
const REMOTE={"ach": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Achankovil_river_from_Achankovil_forest_06.jpg/1280px-Achankovil_river_from_Achankovil_forest_06.jpg", "lake": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Sasthamcotta_Lake_By_ArunElectra.jpg/1280px-Sasthamcotta_Lake_By_ArunElectra.jpg", "ara": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Aranmula_valasadya.JPG/1280px-Aranmula_valasadya.JPG", "kon": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Adavi_Eco_Tourism.jpg/1280px-Adavi_Eco_Tourism.jpg", "mun": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Munroe_Island_Tourism.jpg/1280px-Munroe_Island_Tourism.jpg", "jatayu": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Jatayu_statue.jpg/1280px-Jatayu_statue.jpg", "ashtamudi": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Mangrove_Arch_Boat_Ashtamudi_Kollam_Kerala_Mar22_A7C_01490.jpg/1280px-Mangrove_Arch_Boat_Ashtamudi_Kollam_Kerala_Mar22_A7C_01490.jpg", "then": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Palaruvi_waterfalls.JPG/1280px-Palaruvi_waterfalls.JPG", "houseboat": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Kerala_Backwaters_near_Nedumudy_-_4.jpg/1280px-Kerala_Backwaters_near_Nedumudy_-_4.jpg", "cliff": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Varkala_Cliff_Sunset_by_KS.jpg/1280px-Varkala_Cliff_Sunset_by_KS.jpg", "sab": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Shabarimala.JPG"};
const GRADE={base:{sat:0.62,bsat:0.3,exp:0.84,cp:1.5,teal:0.07,warm:0.05,lift:0.03,vig:0.6,pur:0,gam:1},
 ach:{exp:0.82,cp:1.6},lake:{sat:0.36,exp:0.8,warm:0.02,teal:0.1,cp:1.6},ara:{exp:0.8,cp:1.6,sat:0.55},kon:{exp:0.76,cp:1.65,sat:0.5},mun:{exp:0.8,cp:1.65,sat:0.55},houseboat:{exp:0.78,cp:1.7,sat:0.6,vig:0.65},cliff:{pur:1,sat:0.45,warm:0.06,exp:0.82},sab:{sat:0.6,bsat:0.35,exp:0.98,cp:1.42,teal:0.06,lift:0.035,vig:0.4,gam:0.9}};
const GRADED={};
async function grade(k,W,H){const P=Object.assign({},GRADE.base,GRADE[k]||{});const b=await (await fetch(REMOTE[k],{mode:'cors'})).blob();const bm=await createImageBitmap(b);const r0=W/H;let sw=bm.width,sh=bm.height,sx=0,sy=0;if(sw/sh>r0){sw=sh*r0;sx=(bm.width-sw)/2}else{sh=sw/r0;sy=(bm.height-sh)/2}const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(bm,sx,sy,sw,sh,0,0,W,H);const im=x.getImageData(0,0,W,H),d=im.data;const S=v=>{v=Math.max(0,Math.min(1,v));return v<0.5?0.5*Math.pow(2*v,P.cp):1-0.5*Math.pow(2*(1-v),P.cp)};for(let i=0;i<d.length;i+=4){let r=d[i]/255,g=d[i+1]/255,bl=d[i+2]/255;let L=0.299*r+0.587*g+0.114*bl;const bluish=Math.max(0,Math.min(1,(bl-Math.max(r,g))*4));const purp=P.pur?Math.max(0,Math.min(1,(Math.min(r,bl)-g)*5)):0;const s=(P.sat*(1-bluish)+P.bsat*bluish)*(1-purp*0.8);r=L+(r-L)*s;g=L+(g-L)*s;bl=L+(bl-L)*s;if(P.gam!==1){r=Math.pow(Math.max(0,r),P.gam);g=Math.pow(Math.max(0,g),P.gam);bl=Math.pow(Math.max(0,bl),P.gam)}r*=P.exp;g*=P.exp;bl*=P.exp;r=S(r);g=S(g);bl=S(bl);L=0.299*r+0.587*g+0.114*bl;const a=(1-L)*(1-L),h=L*L;r+=-P.teal*a+P.warm*h;g+=0.25*P.teal*a+0.4*P.warm*h;bl+=0.6*P.teal*a-0.6*P.warm*h;r=P.lift+r*(1-P.lift);g=P.lift+g*(1-P.lift);bl=P.lift*1.1+bl*(1-P.lift);d[i]=r*255;d[i+1]=g*255;d[i+2]=bl*255}x.putImageData(im,0,0);x.globalCompositeOperation='multiply';const g2=x.createRadialGradient(W/2,H/2,Math.min(W,H)*0.35,W/2,H/2,Math.max(W,H)*0.72);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(1,'rgba(10,16,16,'+P.vig+')');x.fillStyle=g2;x.fillRect(0,0,W,H);return c.toDataURL('image/jpeg',0.86)}
class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(s){Object.assign(this.state,s);render()}forceUpdate(){render()}}

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { room: 0, town: 3, nights: 1, guests: 2, date: '', faq: -1, pics: [0, 0, 0], lb: -1, cat: 'All', sec: {} };
  }
  renderVals() {
    const s = this.state;
    const ROOMS = [
      { name: 'Classic Room', pics: ['classic1-a.webp', 'classic2-a.webp', 'classic1-b.webp', 'classic2-b.webp', 'classic1-c.webp', 'classic2-c.webp', 'classic1-bath.webp'], price: '₹1,890', rate: 1890, max: 2, guests: 'Up to 2 guests', count: '2 rooms', g: '#B08A63, #6B4A2A', blurb: 'Bright and quiet, with a spotless bathroom.' },
      { name: 'Deluxe Room', pics: ['deluxe-a.webp', 'deluxe-c.webp', 'deluxe-d.webp', 'deluxe-e.webp', 'deluxe-bath.webp', 'deluxe-bath2.webp'], price: '₹2,290', rate: 2290, max: 2, guests: 'Up to 2 guests', count: '1 room', g: '#C7A882, #7C5A37', blurb: 'Extra space for couples and business trips.' },
      { name: 'Ivory Suite', pics: ['suite-b.webp', 'suite-a.webp', 'suite-c.webp', 'suite-d.webp', 'suite-bath.webp', 'suite-bath2.webp'], price: '₹2,790', rate: 2790, max: 3, guests: 'Up to 3 guests', count: '2 suites', g: '#9C7650, #4A3119', blurb: 'Our largest rooms, ideal for families. ₹3,390 for 3.' }
    ];
    const TOWNS = [
      { name: 'Ezhamkulam', km: '≈ 6 km', note: 'A few minutes from Ezhamkulam. Ideal for temple festival visitors and family functions.' },
      { name: 'Kodumon', km: '≈ 8 km', note: 'Visiting Kodumon? Stay at Central Junction, Adoor, with free parking for your car.' },
      { name: 'Enathu', km: '≈ 10 km', note: 'A short drive down the MC Road from Enathu to Central Junction, Adoor.' },
      { name: 'Pandalam', km: '≈ 11 km', note: 'Just a short drive. Stay in Adoor and reach Pandalam in minutes.' },
      { name: 'Kottarakkara', km: '≈ 17 to 20 km', note: 'Coming up the MC Road from Kottarakkara? We are right on your way.' },
      { name: 'Pathanapuram', km: '≈ 25 km', note: 'An easy drive to a clean, comfortable room at Central Junction.' },
      { name: 'Punalur', km: '≈ 28 km', note: 'Travelling from Punalur or Tamil Nadu? Break your journey with us.' },
      { name: 'Pathanamthitta', km: '≈ 17 km', note: 'Adoor is a calm base for Pathanamthitta and the Sabarimala route.' }
    ];
    const FAQS = [
      { q: 'What are the check in and check out times?', a: 'Check in from 2 pm. Check out by 11 am.' },
      { q: 'Is parking available?', a: 'Yes, parking is free for guests.' },
      { q: 'Is the front desk open at night?', a: 'Yes, our front desk is open 24 hours, and room service is available.' },
      { q: 'Is Adoor on the way to Sabarimala?', a: 'Yes. Pilgrims coming up the MC Road from Thiruvananthapuram and Kottarakkara, or from Tamil Nadu via Punalur, pass through Adoor on the way to Pathanamthitta and Pampa. Sabarimala is about 90 km from the hotel. Our front desk is open 24 hours, so you can arrive late or leave early.' },
      { q: 'Are taxes included in the price?', a: 'Prices are per night. GST is added on top, and you get a GST bill.' }
    ];
    const light = (on) => 'min-height: 46px; padding: 10px 20px; cursor: pointer; font-family: Jost, sans-serif; font-size: 15px; font-weight: 500; ' + (on ? 'background: #5E3F22; color: #FFFFFF; border: 1px solid #5E3F22' : 'background: #FFFFFF; color: #1A1A1A; border: 1px solid #D9D2C7');
    const dark = (on) => 'min-height: 46px; padding: 10px 20px; cursor: pointer; font-family: Jost, sans-serif; font-size: 15px; font-weight: 500; ' + (on ? 'background: #C19A73; color: #2A1A0C; border: 1px solid #C19A73' : 'background: transparent; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.45)');
    const PLACES = [
      { name: 'Achankovil River', km: '≈ 10 km', tag: 'Nature', d: 'Green river valley flowing past Pandalam', img: 'G:ach', credit: 'Photo: Athulvis, CC BY-SA 4.0' },
      { name: 'Sasthamcotta Lake', km: '≈ 17 km', tag: 'Nature', d: 'Golden sunsets on Kerala’s largest freshwater lake', img: 'G:lake', credit: 'Photo: Arunelectra, CC BY-SA 3.0' },
      { name: 'Aranmula', km: '≈ 25 km', tag: 'Heritage', d: 'Snake boats and the famous metal mirror', img: 'G:ara', credit: 'Photo: Nithinmohan, CC BY-SA 3.0' },
      { name: 'Konni and Adavi', km: '≈ 28 km', tag: 'Nature', d: 'Elephants and coracle rides through the forest', img: 'G:kon', credit: 'Photo: Abhijith VG, CC BY-SA 4.0' },
      { name: 'Munroe Island', km: '≈ 30 km', tag: 'Backwaters', d: 'Canal cruises by country boat', img: 'G:mun', credit: 'Photo: Sanu N, CC BY-SA 4.0' },
      { name: 'Jatayu Earth’s Center', km: '≈ 40 km', tag: 'Adventure', d: 'World’s largest bird sculpture', img: 'G:jatayu', credit: 'Photo: cidfromkerala, CC0' },
      { name: 'Ashtamudi Lake', km: '≈ 46 km', tag: 'Backwaters', d: 'Mangrove tunnels and canoe rides', img: 'G:ashtamudi', credit: 'Photo: Timothy A. Gonsalves, CC BY-SA 4.0' },
      { name: 'Thenmala and Palaruvi', km: '≈ 50 km', tag: 'Nature', d: 'Forest waterfalls and eco trails', img: 'G:then', credit: 'Photo: Satheesan.vn, CC BY-SA 3.0' },
      { name: 'Alappuzha', km: '≈ 68 km', tag: 'Backwaters', d: 'Palm lined backwaters and houseboats', img: 'G:houseboat', credit: 'Photo: Ingo Mehling, CC BY-SA 4.0' },
      { name: 'Varkala Cliff', km: '≈ 70 km', tag: 'Beach', d: 'Red cliffs and sunset cafes', img: 'G:cliff', credit: 'Photo: Krissubh, CC BY-SA 4.0' },
      { name: 'Sabarimala', km: '≈ 90 km', tag: 'Heritage', d: 'Hill shrine of Lord Ayyappa', img: 'G:sab', credit: 'Photo: AnjanaMenon, CC BY-SA 3.0' }
    ];
    const CATS = ['All', 'Backwaters', 'Beach', 'Nature', 'Heritage', 'Adventure'];
    const cats = CATS.map((c) => ({ name: c, on: c === s.cat, tab: light(c === s.cat), pick: () => this.setState({ cat: c }) }));
    const places = PLACES.filter((x) => s.cat === 'All' || x.tag === s.cat);
    const stats = [
      { n: '11', t: 'sights within 90 km' },
      { n: '≈ 90 km', t: 'to Thiruvananthapuram airport' },
      { n: '≈ 140 km', t: 'to Kochi airport' }
    ];
    const room = ROOMS[s.room];
    const guests = Math.min(s.guests, room.max);
    const step = (i, d) => { const p = s.pics.slice(); const n = ROOMS[i].pics.length; p[i] = (p[i] + d + n) % n; this.setState({ pics: p }); };
    const rooms = ROOMS.map((r, i) => ({ ...r, on: i === s.room, tab: light(i === s.room),
      est: '₹' + ((r.max === 3 && Math.min(s.guests, r.max) === 3 ? 3390 : r.rate) * s.nights).toLocaleString('en-IN') + ' + GST',
      img: r.pics[s.pics[i]], alt: r.name + ' photo ' + (s.pics[i] + 1),
      counter: (s.pics[i] + 1) + ' / ' + r.pics.length,
      prev: () => step(i, -1), next: () => step(i, 1), zoom: () => this.setState({ lb: i }),
      pick: () => this.setState({ room: i }) }));
    const L = s.lb >= 0 ? ROOMS[s.lb] : null;
    const lb = L ? { open: true, img: L.pics[s.pics[s.lb]], alt: L.name, caption: L.name + ' · ' + (s.pics[s.lb] + 1) + ' / ' + L.pics.length,
      prev: () => step(s.lb, -1), next: () => step(s.lb, 1), close: () => this.setState({ lb: -1 }) } : { open: false };
    const towns = TOWNS.map((t, i) => ({ ...t, on: i === s.town, tab: dark(i === s.town), pick: () => this.setState({ town: i }) }));
    const faqs = FAQS.map((f, i) => ({ ...f, open: i === s.faq, sign: i === s.faq ? '−' : '+', toggle: () => this.setState({ faq: i === s.faq ? -1 : i }) }));
    let dateText = 'date to be confirmed';
    if (s.date) {
      const d = new Date(s.date + 'T00:00:00');
      if (!isNaN(d)) dateText = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
    const rate = room.max === 3 && guests === 3 ? 3390 : room.rate;
    const nTxt = s.nights + (s.nights === 1 ? ' night' : ' nights');
    const message = 'Hello, I would like to book the ' + room.name + ' at The Ivory Residency, Adoor. Check in: ' + dateText + ', ' + nTxt + ', ' + guests + (guests === 1 ? ' guest' : ' guests') + '.';
    const estimate = '≈ ₹' + (rate * s.nights).toLocaleString('en-IN') + ' + GST';
    return {
      rooms, towns, faqs, lb, cats, places, stats, town: TOWNS[s.town],
      op: { rooms: !!s.sec.rooms, explore: !!s.sec.explore, faq: !!s.sec.faq },
      cl: { rooms: s.sec.rooms ? 'open' : '', explore: s.sec.explore ? 'open' : '', faq: s.sec.faq ? 'open' : '' },
      tg: ['rooms', 'explore', 'faq'].reduce((o, k) => { o[k] = () => { const sec = Object.assign({}, s.sec); sec[k] = !sec[k]; justOpened = sec[k] ? k : ''; this.setState({ sec }); if (k === 'explore' && sec[k]) startGrade(); }; return o; }, {}),
      amenities: [
        { k: 'AC', t: 'Air Conditioned', s: 'Every room is AC, cool and quiet.' },
        { k: 'Wi', t: 'Free WiFi', s: 'Stay connected throughout the hotel.' },
        { k: 'P', t: 'Free Parking', s: 'Space for your car, free for guests.' },
        { k: '24', t: '24 Hour Desk', s: 'Arrive any time, day or night.' },
        { k: 'RS', t: 'Room Service', s: 'Ask the front desk whenever you need.' }
      ],
      date: s.date, nights: s.nights, guests, message, estimate,
      waLink: 'https://wa.me/918590072317?text=' + encodeURIComponent(message),
      setDate: (e) => this.setState({ date: e.target.value }),
      nightsUp: () => this.setState({ nights: Math.min(s.nights + 1, 30) }),
      nightsDown: () => this.setState({ nights: Math.max(s.nights - 1, 1) }),
      guestsUp: () => this.setState({ guests: Math.min(guests + 1, room.max) }),
      guestsDown: () => this.setState({ guests: Math.max(guests - 1, 1) })
    };
  }
}

const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const comp=new Component({});const tpl=document.getElementById('tpl');const app=document.getElementById('app');
const HOLE=/\{\{\s*([^}]+?)\s*\}\}/g;
function look(p,sc){p=p.trim();if(p==='true')return true;if(p==='false')return false;if(/^-?\d+(\.\d+)?$/.test(p))return +p;let v=sc;for(const k of p.split('.')){if(v==null)return undefined;v=v[k]}return v}
function build(src,sc,out){for(const n of src.childNodes){if(n.nodeType===3){out.appendChild(document.createTextNode(n.nodeValue.replace(HOLE,(m,p)=>{const v=look(p,sc);return v==null?'':v})))}else if(n.nodeType===1){const t=n.tagName.toLowerCase();if(t==='sc-for'){const L=look(n.getAttribute('list').replace(HOLE,'$1'),sc)||[];const as=n.getAttribute('as');L.forEach((it,i)=>{const s2=Object.create(sc);s2[as]=it;s2.$index=i;build(n,s2,out)})}else if(t==='sc-if'){if(look(n.getAttribute('value').replace(HOLE,'$1'),sc))build(n,sc,out)}else{const el=n.namespaceURI==='http://www.w3.org/2000/svg'?document.createElementNS(n.namespaceURI,n.tagName):document.createElement(t);for(const a of n.attributes){const v=a.value;const whole=v.match(/^\{\{\s*([^}]+?)\s*\}\}$/);if(a.name.startsWith('hint-'))continue;if(a.name.startsWith('on')&&!whole)continue;if(whole){const val=look(whole[1],sc);if(a.name.startsWith('data-on-')){if(typeof val==='function')el.addEventListener(a.name.slice(8),val)}else if(a.name==='value'){el.value=val==null?'':val}else if(a.name.startsWith('on')){}else if(val!=null&&val!==false){el.setAttribute(a.name,String(val))}}else el.setAttribute(a.name,v.replace(HOLE,(m,p)=>{const x=look(p,sc);return x==null?'':x}))}build(n.content||n,sc,el);out.appendChild(el)}}}}
function render(){let v=comp.renderVals();if(v.places)v.places=v.places.map(p=>{const k=String(p.img).replace('G:','');return Object.assign({},p,{img:GRADED[k]||BLANK})});const f=document.createDocumentFragment();build(tpl.content,v,f);const mo=!!app.querySelector('.mmenu[open]');const pg=app.querySelector('.plgrid');const sl=pg?pg.scrollLeft:0;app.replaceChildren(f);if(mo){const m=app.querySelector('.mmenu');if(m)m.open=true}const pg2=app.querySelector('.plgrid');if(pg2&&sl)pg2.scrollLeft=sl;if(justOpened){app.querySelectorAll('#'+justOpened+' .mcol.open').forEach(e=>e.classList.add('anim'));justOpened=''}}
let justOpened='';
render();
document.addEventListener('focusin',e=>{if(e.target.type==='date'&&!e.target.min)e.target.min=new Date().toISOString().slice(0,10)});
let gradeStarted=false;
function startGrade(){if(gradeStarted)return;gradeStarted=true;const phone=matchMedia('(max-width:760px)').matches;const W=phone?640:960,H=phone?440:660;(async()=>{let n=0;for(const k of Object.keys(REMOTE)){try{GRADED[k]=await grade(k,W,H)}catch(e){GRADED[k]=REMOTE[k]}n++;if(n%3===0)render();await new Promise(r=>setTimeout(r,30))}render()})()}
(()=>{const ex=document.getElementById('explore');const phone=matchMedia('(max-width:760px)').matches;if(phone)return;if(!ex||!('IntersectionObserver' in window)){startGrade();return}const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();startGrade()}},{rootMargin:'800px'});io.observe(ex)})();
document.addEventListener('click',e=>{const m=document.querySelector('.mmenu');if(!m||!m.open)return;if(e.target.closest('.mmenu-list a')||!e.target.closest('.mmenu'))m.open=false});
