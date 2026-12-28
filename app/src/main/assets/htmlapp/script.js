
const $=id=>document.getElementById(id);
const read=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));if(window.onSaved)window.onSaved(k)}catch{}};

// 2026 Custom Vector Icon Library (emoji o‘rniga)
const ICONS={
  plus:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  back:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  close:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  clock:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  coin:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".22"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4" stroke-linecap="round"/></svg>`,
  target:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
  school:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6"/></svg>`,
  music:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>`,
  settings:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  star:`<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.8 5.9 6.5.8-4.8 4.5 1.2 6.5L12 17l-5.7 3.2 1.2-6.5-4.8-4.5 6.5-.8L12 2.5z"/></svg>`,
  spark:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"/></svg>`,
  bell:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>`,
  volume:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg>`,
  folder:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>`,
  lock:`<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>`,
  shop:`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1.5 11a2 2 0 01-2 2H6.5a2 2 0 01-2-2L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>`,
  // Avatars (2026 stylized emblems)
  av0:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M5 19.5c.8-3.8 3.6-5.5 7-5.5s6.2 1.7 7 5.5"/></svg>`,
  av1:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16M5 11c0 2.8 1.5 4.2 3.2 4.2S11.4 13.8 12 11c.6 2.8 1.8 4.2 3.5 4.2S19 13.8 19 11"/><path d="M6 7.5c1.5-2 10.5-2 12 0M9 18.5c1.5 1 4.5 1 6 0"/></svg>`,
  av2:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 2.8l7.5 3.2v5.4c0 4.8-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5-7.5-9.8V6L12 2.8z"/><path d="M9.5 11.5l1.8 1.8 3.5-3.8" stroke-linecap="round"/></svg>`,
  av3:`<svg viewBox="0 0 24 24" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3.5 18L2.5 8l5.5 4 4-6.5 4 6.5 5.5-4-1 10h-17z"/><path d="M5 20.5h14" stroke-linecap="round"/></svg>`,
  av4:`<svg viewBox="0 0 24 24" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l2.7 6 6.5.8-4.8 4.5 1.3 6.4L12 17l-5.7 3.2 1.3-6.4L2.8 9.3l6.5-.8L12 2.5z"/></svg>`
};

// Static UI icon mount
$("coinIcon").innerHTML=ICONS.coin;
$("clockBadge").innerHTML=ICONS.spark;
$("taskHeaderIcon").innerHTML=ICONS.target;
$("addTaskBtn").innerHTML=ICONS.plus;
$("quickSchoolIcon").innerHTML=ICONS.school;
$("quickMusicIcon").innerHTML=ICONS.music;
$("schoolHeaderIcon").innerHTML=ICONS.school;
$("settingsHeaderIcon").innerHTML=ICONS.settings;
$("proHeaderIcon").innerHTML=ICONS.star;
$("shopHeaderIcon").innerHTML=ICONS.shop;
$("shopBackBtn").innerHTML=ICONS.back;
$("notifyBtn").innerHTML=ICONS.bell+" Ruxsat berish";
$("soundBtn").innerHTML=ICONS.volume+" Ovoz sozlamalari";
$("fileBtn").innerHTML=ICONS.folder+" Fayldan tiklash";

// SHU IKKITASINI O'ZGARTIRING
const PRO_PRICE="narxni yozing",PRO_CONTACT="Telegram: @username";
const PRO_KEY={"kty": "EC", "crv": "P-256", "x": "exh9x4fJOAibU-iFKZIaeJPiPp-Eqnmp_VCH19-cR1I", "y": "kojAaBHZhnKKt7DLkf1gp1y4ZQD80vSfih0n25rrq7I"};
const native=window.Android;
let isPro=false;

const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2400)}
function copyText(text,msg="Nusxalandi"){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>toast(msg)).catch(()=>legacyCopy(text,msg));
  }else legacyCopy(text,msg);
}
function legacyCopy(text,msg){
  const ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
  document.body.append(ta);ta.select();document.execCommand("copy");ta.remove();toast(msg);
}

const DAYS=[["dushanba","Du"],["seshanba","Se"],["chorshanba","Cho"],["payshanba","Pay"],["juma","Ju"],["shanba","Sha"]];
// Bugungi hafta kunidan boshlanadi (yakshanbada -> dushanba)
const jsDay=new Date().getDay();
let activeDay=DAYS[jsDay>=1&&jsDay<=6?jsDay-1:0][0];
let lastPage="home",tracks=[];

function syncReminders(){
  if(!native)return;
  const items=[];
  const add=(id,title,text,time,extra)=>{
    if(!time)return;
    const [hour,minute]=time.split(":").map(Number);
    items.push({id,title,text,hour,minute,...extra});
  };
  tasks().forEach(t=>add(t.id,"Vazifa vaqti",t.title,t.time,{doneDate:t.doneDate||""}));
  DAYS.forEach(([key],i)=>(schedule()[key]||[]).forEach(l=>add(l.id,"5 daqiqadan so‘ng dars",l.title,l.time,{weekday:i+2,before:5})));
  native.sync(JSON.stringify(items));
}

function clock(){
  const d=new Date();
  $("clock").textContent=d.toLocaleTimeString("uz-UZ",{hour:"2-digit",minute:"2-digit",hour12:false});
  $("date").textContent=d.toLocaleDateString("uz-UZ",{weekday:"long",day:"numeric",month:"long"});
  const h=d.getHours();
  $("clockMessage").textContent=
    h<6?"Tungi vaqt — dam olishni unutmang":
    h<11?"Xayrli tong! Kuningizni g‘alaba bilan boshlang":
    h<17?"Kun davom etmoqda — omad yor bo‘lsin":
    h<22?"Kechqurun rejalarni yakunlash vaqti":
    "Yaxshi dam oling";
}

function coins(){return read("coins",0)}
function setCoins(n,skipRender){
  const val=Math.max(0,n);
  write("coins",val);
  $("coins").textContent=val;
  $("shopBalance").textContent=val;
  if(!skipRender)renderShop();
}

const defaults=[
  {id:"t1",title:"10 min telefon",time:"18:00",doneDate:""},
  {id:"t2",title:"10 min kitob o‘qish",time:"18:30",doneDate:""},
  {id:"t3",title:"Sport",time:"19:00",doneDate:""}
];
function tasks(){return read("tasks",defaults).map(t=>({...t,done:t.doneDate===today()}))}
function saveTasks(a){write("tasks",a.map(({done,...rest})=>rest));syncReminders()}
function reward(id){
  let log=read("rewardLog",{});
  if(log.date!==today())log={date:today(),ids:[]};
  if(log.ids.includes(id)||log.ids.length>=5)return;
  log.ids.push(id);write("rewardLog",log);
  const n=isPro?10:5;setCoins(coins()+n);toast("+"+n+" tanga");
}

function renderTasks(){
  const el=$("taskList");el.innerHTML="";
  const all=tasks();
  all.forEach(t=>{
    const row=document.createElement("div");row.className="task"+(t.done?" done":"");
    const info=document.createElement("label");info.className="task-info";
    const cb=document.createElement("input");cb.type="checkbox";cb.checked=t.done;
    cb.onchange=()=>{
      const a=tasks(),x=a.find(x=>x.id===t.id);if(!x)return;
      x.doneDate=cb.checked?today():"";saveTasks(a);
      if(cb.checked)reward(x.id);
      renderTasks();
    };
    const text=document.createElement("div"),strong=document.createElement("strong");strong.textContent=t.title;text.append(strong);
    if(t.time){const sm=document.createElement("small");sm.innerHTML=ICONS.clock+" ";sm.append(t.time);text.append(sm)}
    const del=document.createElement("button");del.className="task-delete";del.innerHTML=ICONS.close;del.setAttribute("aria-label","O‘chirish");
    del.onclick=()=>{if(!confirm(`"${t.title}" vazifasini o‘chirasizmi?`))return;saveTasks(tasks().filter(x=>x.id!==t.id));renderTasks()};
    info.append(cb,text);row.append(info,del);el.append(row);
  });
  const done=all.filter(t=>t.done).length;
  $("progressBar").style.width=(all.length?done/all.length*100:0)+"%";
  $("progressText").textContent=all.length?`Bugun: ${done}/${all.length} bajarildi`:"";
}

$("addTaskBtn").onclick=()=>{
  const open=$("addTaskForm").classList.toggle("open");
  $("addTaskBtn").setAttribute("aria-expanded",open);
};
$("addTaskForm").onsubmit=e=>{
  e.preventDefault();
  const title=$("taskTitleInput").value.trim();if(!title)return;
  const a=tasks();a.push({id:"t"+Date.now(),title,time:$("taskTimeInput").value,doneDate:""});
  saveTasks(a);e.target.reset();e.target.classList.remove("open");
  $("addTaskBtn").setAttribute("aria-expanded","false");renderTasks();toast("Vazifa qo‘shildi");
};

function schedule(){return read("schedule",{})}
function renderLessons(){
  const list=$("lessonList");list.innerHTML="";
  (schedule()[activeDay]||[]).slice().sort((a,b)=>(a.time||"99").localeCompare(b.time||"99")).forEach(l=>{
    const r=document.createElement("div");r.className="task";
    const inf=document.createElement("div"),s=document.createElement("strong");s.textContent=l.title;inf.append(s);
    if(l.time){const sm=document.createElement("small");sm.innerHTML=ICONS.clock+" ";sm.append(l.time);inf.append(sm)}
    const del=document.createElement("button");del.className="task-delete";del.innerHTML=ICONS.close;del.setAttribute("aria-label","O‘chirish");
    del.onclick=()=>{
      if(!confirm(`"${l.title}" darsini o‘chirasizmi?`))return;
      const a=schedule();a[activeDay]=(a[activeDay]||[]).filter(x=>x.id!==l.id);
      write("schedule",a);syncReminders();renderLessons();
    };
    r.append(inf,del);list.append(r);
  });
}
function renderDays(){
  $("dayTabs").innerHTML="";
  DAYS.forEach(([key,label])=>{
    const b=document.createElement("button");b.className="day-tab"+(key===activeDay?" active":"");
    b.textContent=label;b.onclick=()=>{activeDay=key;renderDays();renderLessons()};
    $("dayTabs").append(b);
  });
}
$("addLessonForm").onsubmit=e=>{
  e.preventDefault();
  const title=$("lessonTitleInput").value.trim();if(!title)return;
  const a=schedule();a[activeDay]??=[];a[activeDay].push({id:"l"+Date.now(),title,time:$("lessonTimeInput").value});
  write("schedule",a);syncReminders();e.target.reset();renderLessons();toast("Dars qo‘shildi");
};

$("nameForm").onsubmit=e=>{
  e.preventDefault();
  const n=$("nameInput").value.trim();
  if(!n){toast("Ism kiriting");return}
  write("userName",n);applyName();$("nameInput").blur();toast("Ism saqlandi");
};
function applyName(){
  const n=read("userName","");
  $("userName").textContent=n||"Mening Kunim";
  $("welcome").textContent=n?"Xush kelibsiz":"Ismingizni Sozlamalarda kiriting";
  $("nameInput").value=n;
}

const avatars=[["a0","av0","Odatiy",0],["a1","av1","Salqin",299],["a2","av2","Qahramon",799],["a3","av3","Shoh",1299],["a4","av4","Yulduz",1899]];
const frames=[["f0","","Oddiy",0],["f1","frame-neon","Neon",899],["f2","frame-gold","Oltin",1299],["f3","frame-diamond","Olmos",1999]];
const owned=(k,def)=>read(k,def);
function applyAvatar(){
  const a=avatars.find(x=>x[0]===read("activeAvatar","a0"))||avatars[0];
  $("avatarIcon").innerHTML=ICONS[a[1]];
  $("avatarBtn").className="avatar-frame";
  const f=frames.find(x=>x[0]===read("activeFrame","f0"));
  if(f&&f[1])$("avatarBtn").classList.add(f[1]);
}
function renderShop(){
  if(!$("avatarShop"))return;
  $("shopBalance").textContent=coins();
  const oa=owned("ownedAvatars",["a0"]),of=owned("ownedFrames",["f0"]);
  const activeAv=read("activeAvatar","a0"),activeFr=read("activeFrame","f0");

  $("avatarShop").innerHTML="";
  avatars.forEach(a=>{
    const is=activeAv===a[0],has=oa.includes(a[0]);
    const c=document.createElement("div");c.className="shop-item";
    const p=document.createElement("div");p.className="shop-preview";p.innerHTML=ICONS[a[1]];
    const label=document.createElement("p");label.textContent=a[2];
    const price=document.createElement("div");price.className="shop-price";price.innerHTML=a[3]?ICONS.coin+" "+a[3]:"Bepul";
    const b=document.createElement("button");
    b.textContent=is?"Tanlangan":has?"Tanlash":coins()>=a[3]?"Sotib olish":"Tanga yetarli emas";
    b.disabled=is||(!has&&coins()<a[3]);
    b.onclick=()=>{
      if(!has){write("ownedAvatars",[...oa,a[0]]);setCoins(coins()-a[3],true)}
      write("activeAvatar",a[0]);applyAvatar();renderShop();
    };
    c.append(p,label,price,b);$("avatarShop").append(c);
  });

  $("frameShop").innerHTML="";
  frames.forEach(f=>{
    const is=activeFr===f[0],has=of.includes(f[0]);
    const c=document.createElement("div");c.className="shop-item "+f[1];
    const p=document.createElement("div");p.className="shop-preview";p.innerHTML=ICONS.av0;
    const label=document.createElement("p");label.textContent=f[2];
    const price=document.createElement("div");price.className="shop-price";price.innerHTML=f[3]?ICONS.coin+" "+f[3]:"Bepul";
    const b=document.createElement("button");
    b.textContent=is?"Tanlangan":has?"Tanlash":coins()>=f[3]?"Sotib olish":"Tanga yetarli emas";
    b.disabled=is||(!has&&coins()<f[3]);
    b.onclick=()=>{
      if(!has){write("ownedFrames",[...of,f[0]]);setCoins(coins()-f[3],true)}
      write("activeFrame",f[0]);applyAvatar();renderShop();
    };
    c.append(p,label,price,b);$("frameShop").append(c);
  });
}


// Jonli suzuvchi 2026 vektor ikonalar (har bir bo‘limda 15 ta qimirlab turadigan element)
const FLOAT_ICONS={
  home:["spark","star","target","clock"],
  school:["school","spark","target","star"],
  music:["music","spark","star","volume"],
  settings:["settings","bell","spark","star"],
  shop:["coin","av3","av4","spark"]
};
const FLOAT_COLORS=["var(--plight)","var(--accent)","var(--pink)","var(--gold)"];
function setFloaters(page){
  const box=$("floaters");if(!box)return;box.innerHTML="";
  const list=FLOAT_ICONS[page]||FLOAT_ICONS.home;
  for(let i=0;i<15;i++){
    const s=document.createElement("span");
    s.className="float-item";
    const key=list[i%list.length];
    s.innerHTML=ICONS[key]||ICONS.spark;
    const size=15+(i*7)%18;
    const dx=((i%2===0?1:-1)*(18+(i*9)%38))+"px";
    const dur=9+(i*2.3)%9;
    const delay=-((i*3.1)%14);
    s.style.cssText=`left:${(i*31+4)%94}%;width:${size}px;height:${size}px;color:${FLOAT_COLORS[i%4]};--dx:${dx};animation-duration:${dur}s;animation-delay:${delay}s`;
    box.append(s);
  }
}
function go(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  if(page!=="shop")lastPage=page;else renderShop();
  window.scrollTo(0,0);
  if(page==="music")loadSongs();
  setFloaters(page);
}
document.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>go(b.dataset.page));
$("coinBox").onclick=$("avatarBtn").onclick=()=>go("shop");
$("shopBackBtn").onclick=()=>go(lastPage);

// Music
let songs=[],seeking=false,shownSong="",shuffle=read("shuffle",false),repeat=read("repeat",false),searchTimer;
const fmt=ms=>Math.floor(ms/60000)+":"+String(Math.floor(ms/1000)%60).padStart(2,"0");
const hue=t=>[...t].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);

function loadSongs(){
  if(!native){$("musicHint").textContent="Qo‘shiqlar faqat Android ilovada chiqadi.";return}
  let list=null;
  try{list=JSON.parse(native.songs())}catch{list=[]}
  $("allowMusic").hidden=list!==null;
  if(list===null){$("musicHint").textContent="Telefoningizdagi qo‘shiqlarni ko‘rsatish uchun ruxsat kerak.";return}
  songs=list;renderSongs();
}
function renderSongs(){
  const q=$("songSearch").value.trim().toLowerCase(),list=$("trackList");list.innerHTML="";
  $("songCount").textContent="QO‘SHIQLAR · "+songs.length;
  const found=songs.filter(t=>(t.title+" "+t.artist).toLowerCase().includes(q));
  $("musicHint").textContent=found.length?"":songs.length?"Hech narsa topilmadi":"Telefonda qo‘shiq topilmadi.";
  const frag=document.createDocumentFragment();
  found.forEach(t=>{
    const row=document.createElement("button");row.className="song"+(t.id===shownSong?" current":"");row.dataset.id=t.id;
    const cover=document.createElement("span");cover.className="cover";
    cover.style.background=`linear-gradient(135deg,hsl(${hue(t.title)} 70% 55%),hsl(${(hue(t.title)+60)%360} 70% 30%))`;
    cover.textContent=(t.title.match(/[\p{L}\p{N}]/u)||["?"])[0].toUpperCase();
    const text=document.createElement("span");text.className="song-text";
    const n=document.createElement("strong");n.textContent=t.title;
    const a=document.createElement("small");a.textContent=(t.artist?t.artist+" · ":"")+fmt(t.duration);
    text.append(n,a);row.append(cover,text);
    row.onclick=()=>{native.modes(shuffle,repeat);native.play(t.id);updatePlayer()};
    frag.append(row);
  });
  list.append(frag);
}
function updatePlayer(){
  $("shuffleBtn").classList.toggle("on",shuffle);
  $("repeatBtn").classList.toggle("on",repeat);
  if(!native)return;
  let st;try{st=JSON.parse(native.musicState())}catch{return}
  $("player").classList.toggle("playing",st.playing);
  if(st.id!==shownSong){
    shownSong=st.id;
    $("nowPlaying").textContent=st.title||"Qo‘shiq tanlang";
    $("artist").textContent=st.artist||"\u00a0";
    $("disc").style.setProperty("--hue",hue(st.title||""));
    document.querySelectorAll(".song").forEach(r=>r.classList.toggle("current",r.dataset.id===st.id));
  }
  $("curTime").textContent=fmt(st.position||0);
  $("durTime").textContent=fmt(st.duration||0);
  if(!seeking)$("seek").value=st.duration?st.position/st.duration*1000:0;
}
$("playBtn").onclick=()=>{if(!native)return;if(shownSong)native.toggle();else if(songs.length){native.modes(shuffle,repeat);native.play(songs[0].id)}updatePlayer()};
$("nextBtn").onclick=()=>{if(native){native.step(1);updatePlayer()}};
$("prevBtn").onclick=()=>{if(native){native.step(-1);updatePlayer()}};
const setModes=()=>{write("shuffle",shuffle);write("repeat",repeat);if(native)native.modes(shuffle,repeat);updatePlayer()};
$("shuffleBtn").onclick=()=>{shuffle=!shuffle;setModes()};
$("repeatBtn").onclick=()=>{repeat=!repeat;setModes()};
$("seek").oninput=()=>seeking=true;
$("seek").onchange=()=>{seeking=false;if(native)native.seek($("seek").value/1000)};
$("songSearch").oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(renderSongs,140)};
$("allowMusic").onclick=()=>native.askMusic();
window.onMusicPermission=loadSongs;
setInterval(()=>{if(!document.hidden&&$("page-music").classList.contains("active"))updatePlayer()},500);
updatePlayer();

// PRO
function deviceId(){if(native)return native.deviceId();let d=read("device","");if(!d){d=Math.random().toString(16).slice(2,18);write("device",d)}return d}
async function checkCode(code){
  try{
    const raw=Uint8Array.from(atob(code.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
    const key=await crypto.subtle.importKey("jwk",PRO_KEY,{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
    return await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},key,raw,new TextEncoder().encode("mk-pro:"+deviceId()));
  }catch{return false}
}
const THEMES=[["","Binafsha"],["ocean","Okean"],["forest","O‘rmon"],["sunset","Shafaq"]];
function applyPro(){
  const theme=isPro?read("theme",""):"";
  document.body.dataset.theme=theme;
  document.body.classList.toggle("pro",isPro);
  $("proBuy").hidden=isPro;
  $("proTitle").textContent=isPro?"Pro faol":"Mening Kunim Pro";
  $("themes").innerHTML="";
  THEMES.forEach(([k,n])=>{
    const b=document.createElement("button");
    b.innerHTML=(k&&!isPro?ICONS.lock+" ":"")+n;
    b.className=k===theme?"on":"";
    b.onclick=()=>{if(k&&!isPro){toast("Bu mavzu Pro uchun");return}write("theme",k);applyPro()};
    $("themes").append(b);
  });
}
$("proForm").onsubmit=async e=>{
  e.preventDefault();const code=$("proCode").value.trim();
  if(await checkCode(code)){isPro=true;write("proCode",code);applyPro();toast("Pro faollashdi")}
  else toast("Kod noto‘g‘ri");
};
$("copyBtn").onclick=()=>copyText($("deviceId").textContent,"Qurilma kodi nusxalandi");
$("notifyBtn").onclick=()=>{if(native){native.askPermission();syncReminders()}else toast("Faqat Android ilovada ishlaydi")};
$("testBtn").onclick=()=>{if(native)native.test();else toast("Faqat Android ilovada ishlaydi")};
$("soundBtn").onclick=()=>{if(native&&native.soundSettings)native.soundSettings();else toast("Faqat Android ilovada ishlaydi")};
$("proPrice").textContent=PRO_PRICE;$("proContact").textContent=PRO_CONTACT;$("deviceId").textContent=deviceId();
applyPro();
(async()=>{isPro=await checkCode(read("proCode",""));applyPro()})();

window.appBack=()=>{const p=document.querySelector(".page.active").id;if(p==="page-home")return false;go(p==="page-shop"?lastPage:"home");return true};

// Vaqt tanlash (backdrop va Bekor qilish bilan)
let timeTarget=null;const two=n=>String(n).padStart(2,"0");
function buildWheel(el,count){
  for(let i=0;i<count;i++){
    const b=document.createElement("button");b.type="button";b.textContent=two(i);
    b.onclick=()=>el.scrollTo({top:i*44,behavior:"smooth"});el.append(b);
  }
  el.onscroll=()=>[...el.children].forEach((b,i)=>b.classList.toggle("on",i===Math.round(el.scrollTop/44)));
}
const wheelValue=el=>Math.min(el.children.length-1,Math.round(el.scrollTop/44));
function setWheels(h,m){$("hourWheel").scrollTop=h*44;$("minWheel").scrollTop=m*44;$("hourWheel").onscroll();$("minWheel").onscroll()}
buildWheel($("hourWheel"),24);buildWheel($("minWheel"),60);
const timeLabel=b=>{const v=$(b.dataset.for).value;b.innerHTML=ICONS.clock+" "+(v||"Vaqt")};
document.querySelectorAll(".time-btn").forEach(b=>{
  timeLabel(b);
  b.onclick=()=>{
    timeTarget=b;$("sheet").hidden=false;
    const d=new Date(),[h,m]=($(b.dataset.for).value||two(d.getHours())+":"+two(d.getMinutes())).split(":").map(Number);
    setWheels(h,m);
  };
  b.form.addEventListener("reset",()=>setTimeout(()=>timeLabel(b)));
});
const closeSheet=v=>{if(v!==null){$(timeTarget.dataset.for).value=v;timeLabel(timeTarget)}$("sheet").hidden=true};
$("timeOk").onclick=()=>closeSheet(two(wheelValue($("hourWheel")))+":"+two(wheelValue($("minWheel"))));
$("timeNo").onclick=()=>closeSheet("");
$("timeCancel").onclick=()=>closeSheet(null);
$("sheet").onclick=e=>{if(e.target===$("sheet"))closeSheet(null)};
document.querySelectorAll("#timeChips button").forEach(c=>c.onclick=()=>{
  const d=new Date(Date.now()+15*60000);
  const [h,m]=(c.dataset.t==="soon"?two(d.getHours())+":"+two(d.getMinutes()):c.dataset.t).split(":").map(Number);
  setWheels(h,m);
});

// Zaxira nusxa
const BACKUP=["tasks","schedule","coins","userName","ownedAvatars","ownedFrames","activeAvatar","activeFrame","rewardLog","theme","proCode"];
const backupJSON=()=>{const data={};BACKUP.forEach(k=>{const v=read(k,null);if(v!==null)data[k]=v});return JSON.stringify(data)};
function restore(text){
  try{
    const data=JSON.parse(text);
    if(!Array.isArray(data.tasks)&&!data.schedule&&data.coins===undefined)throw 0;
    window.onSaved=null;BACKUP.forEach(k=>{if(k in data)write(k,data[k])});
    syncReminders();location.reload();
  }catch{toast("Zaxira noto‘g‘ri")}
}
$("backupBtn").onclick=()=>{const s=backupJSON();$("backupText").value=s;copyText(s,"Zaxira nusxasi olindi")};
$("restoreBtn").onclick=()=>restore($("backupText").value);
$("fileBtn").onclick=()=>$("backupFile").click();
$("backupFile").onchange=async()=>{const f=$("backupFile").files[0];if(f)restore(await f.text());$("backupFile").value=""};
let backupTimer;
window.onSaved=k=>{
  if(!BACKUP.includes(k)||!native||!native.autoBackup)return;
  clearTimeout(backupTimer);
  backupTimer=setTimeout(()=>{$("backupStatus").textContent=native.autoBackup(backupJSON())?"Oxirgi zaxira: "+new Date().toTimeString().slice(0,5):"Avtomatik zaxira ishlamadi"},800);
};


// 3D paralaks (telefonda egilganda va sichqonchada sahna qimirlaydi)
const rootStyle=document.documentElement.style;
function setParallax(nx,ny){
  rootStyle.setProperty("--ry",(nx*4.5).toFixed(2)+"deg");
  rootStyle.setProperty("--rx",(-ny*3.5).toFixed(2)+"deg");
  rootStyle.setProperty("--px",(-nx*10).toFixed(1)+"px");
  rootStyle.setProperty("--py",(-ny*8).toFixed(1)+"px");
}
window.addEventListener("pointermove",e=>{
  if(e.pointerType==="touch")return;
  setParallax(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);
},{passive:true});
window.addEventListener("deviceorientation",e=>{
  if(e.gamma===null||e.beta===null)return;
  const nx=Math.max(-1,Math.min(1,e.gamma/28));
  const ny=Math.max(-1,Math.min(1,(e.beta-45)/28));
  setParallax(nx,ny);
},{passive:true});

// Init
let shownDay=today();
setInterval(()=>{if(shownDay!==today()){shownDay=today();renderTasks()}},30000);
clock();setInterval(clock,1000);
applyName();$("coins").textContent=coins();$("shopBalance").textContent=coins();
renderTasks();renderDays();renderLessons();applyAvatar();renderShop();setFloaters("home");syncReminders();

// Ilova o'chirilib qayta o'rnatilsa, ma'lumotlarni qaytarish
if(native&&native.readBackup){
const fresh=["tasks","schedule","userName","coins","rewardLog"].every(k=>read(k,null)===null)&&!read("started",false);
const autoSave=window.onSaved;
const start=()=>{write("started",true);$("welcomeBack").hidden=true;window.onSaved=autoSave;autoSave("tasks")};
const tryRestore=()=>{const text=native.readBackup();if(!text)return false;write("started",true);restore(text);return true};
const showKeep=()=>$("keepBtn").hidden=native.hasFiles();
let asked=false;
window.onFilesPermission=()=>{showKeep();if(!native.hasFiles()){toast("Ruxsat berilmadi");return}if($("welcomeBack").hidden)autoSave("tasks");else if(!tryRestore()){toast("Zaxira fayli topilmadi");start()}};
$("keepBtn").onclick=()=>native.askFiles();
$("wbRestore").onclick=()=>{if(!native.hasFiles())native.askFiles();else if(!tryRestore()){toast("Zaxira fayli topilmadi");start()}};
$("wbNew").onclick=()=>{native.keepOldBackup();start()};
showKeep();
if(fresh){window.onSaved=null;if(!(native.hasFiles()&&tryRestore()))$("welcomeBack").hidden=false}
}else $("keepBtn").hidden=true;
