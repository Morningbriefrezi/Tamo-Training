import { useState, useEffect, useRef, useCallback } from "react";

/* ════ PEXELS IMAGES — free hotlinking ════ */
const P = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const IMG = {
  /* day covers */
  legs:     P(1552242),  // woman barbell squat
  upper:    P(3837757),  // dumbbell shoulder press
  core:     P(863988),   // woman running treadmill
  glutes:   P(3757954),  // hip thrust / glute
  full:     P(2827400),  // deadlift full gym
  light:    P(1571483),  // woman walking outdoors
  rest:     P(3822906),  // relax wellness

  /* individual exercises */
  squat:    P(1552242, 600),
  legpress: P(3289703, 600),
  lunges:   P(1310360, 600),
  legcurl:  P(4162491, 600),
  tmill:    P(863988,  600),
  lat:      P(4162438, 600),
  shoulder: P(3837757, 600),
  row:      P(4162481, 600),
  bicep:    P(1431282, 600),
  tricep:   P(3289711, 600),
  ellip:    P(1954524, 600),
  plank:    P(3289703, 600),
  twist:    P(4162579, 600),
  lraise:   P(3768916, 600),
  hip:      P(3757954, 600),
  bsplit:   P(1552242, 600),
  kickback: P(4162516, 600),
  legext:   P(3289703, 600),
  stair:    P(1954524, 600),
  deadlift: P(2827400, 600),
  pushup:   P(3289716, 600),
  dbsquat:  P(1552242, 600),
  mtclimb:  P(3768916, 600),
  walk:     P(1571483, 600),
  stretch:  P(3822906, 600),
};

/* ════ QUOTES ════ */
const QUOTES = [
  "ძლიერება არ მოდის სხეულიდან — ის მოდის გაუმტყუნებელი ნებიდან.",
  "ყოველი ვარჯიში გხდის უფრო ძლიერს, ვიდრე გუშინ იყავი.",
  "ტკივილი დროებითია. სიამაყე — სამუდამოა.",
  "შენ უფრო ძლიერი ხარ, ვიდრე ფიქრობ.",
  "წარმატება სწორედ მაშინ მოდის, სადაც ადექი.",
  "ნუ გჩქარება — გაიმარჯვება.",
  "ყოველი დღე ახალი შანსია, გახდე უკეთესი.",
];

/* ════ YOUTUBE IDS ════ */
const YT = {
  squat:"aPYCiuiB4PA", legPress:"IZxyjW7MPJQ", lunges:"QOVaHwm-Q6U",
  legCurl:"1Tq3QdYUuHs", treadmill:"ZGTP-O1iYS4", latPulldown:"CAwf7n6Luuc",
  shoulderPress:"B-aVuyhvLHU", seatedRow:"GZbfZ033f74", bicepsCurl:"ykJmrZ5v0Oo",
  tricepsPush:"2-LAMcpzODU", elliptical:"j8zGSB43fAI", plank:"pSHjTRCQxIw",
  russianTwist:"wkD8rjkodUI", legRaises:"l4kQd9eWclE", hipThrust:"LM8XHLYJoYs",
  bulgarianSplit:"2C-uNgKwPLE", gluteKickback:"SJ1Xuz9D-ZQ", legExtension:"YyvSfVjQeL0",
  deadlift:"ytGaGIn3SjE", pushUps:"IODxDxX7oi4", dbSquat:"MeIiIdhvXT4",
  mountainClimbers:"nmwgirgXLYM",
};

/* ════ WORKOUT TYPES ════ */
const TYPES = {
  LEGS:  { label:"ფეხები",       color:"#FF6B35", soft:"rgba(255,107,53,.22)",  grad:"150deg,#FF6B35,#E03000", icon:"🦵" },
  UPPER: { label:"ზედა ტანი",    color:"#0A84FF", soft:"rgba(10,132,255,.22)",  grad:"150deg,#0A84FF,#0050CC", icon:"💪" },
  CORE:  { label:"კარდ.+მუც.",   color:"#FF2D55", soft:"rgba(255,45,85,.22)",   grad:"150deg,#FF2D55,#C0003A", icon:"🔥" },
  GLUTES:{ label:"დუნდულები",    color:"#BF5AF2", soft:"rgba(191,90,242,.22)",  grad:"150deg,#BF5AF2,#8800CC", icon:"✨" },
  FULL:  { label:"სრული სხეული", color:"#30D158", soft:"rgba(48,209,88,.22)",   grad:"150deg,#30D158,#1A8C3C", icon:"⭐" },
  LIGHT: { label:"მსუბუქი",      color:"#64D2FF", soft:"rgba(100,210,255,.22)", grad:"150deg,#64D2FF,#0090B8", icon:"🚶" },
  REST:  { label:"დასვენება",    color:"#8E8E93", soft:"rgba(142,142,147,.15)", grad:"150deg,#48484A,#3A3A3C", icon:"😴" },
};

/* ════ FULL WORKOUT PLAN ════ */
const WEEK_DAYS = [
  {
    geo:"ორშ", rest:false, label:"ფეხები + კარდიო", type:"LEGS", min:70, kcal:380,
    img:IMG.legs, vid:YT.squat,
    desc:"ქვედა სხეულის ძლიერი ვარჯიში — კვადრიცეფსი, ჰამსტრინგი და კარდიო.",
    equip:["ბარბელი / სმიტ სტენდი","Leg Press მანქანა","Leg Curl მანქანა","Treadmill"],
    moves:[
      {n:"Squat",            s:3,r:"12 გამ.",rest:60,icon:"🏋️",img:IMG.squat,   vid:YT.squat,         tip:"ზურგი სწორი, მუხლი ფეხის ნიშანზე"},
      {n:"Leg Press",        s:3,r:"12 გამ.",rest:60,icon:"🦵", img:IMG.legpress,vid:YT.legPress,       tip:"ტერფი პლატფორმის შუაში, მუხლი 90°"},
      {n:"Walking Lunges",   s:3,r:"10×ფეხ.",rest:60,icon:"🚶", img:IMG.lunges,  vid:YT.lunges,         tip:"ტანი პირდაპირი, ნაბიჯი ფართო"},
      {n:"Leg Curl",         s:3,r:"12 გამ.",rest:60,icon:"💪", img:IMG.legcurl, vid:YT.legCurl,        tip:"მოძრაობა ნელი — განსაკუთრებით ქვევით"},
      {n:"Treadmill კარდიო", s:1,r:"20 წთ", rest:0, icon:"🏃", img:IMG.tmill,   vid:YT.treadmill,      tip:"სიჩქარე 5–7 კმ/სთ, ადექი სწორად"},
    ]
  },
  {
    geo:"სამშ", rest:false, label:"ზედა ტანი", type:"UPPER", min:65, kcal:300,
    img:IMG.upper, vid:YT.latPulldown,
    desc:"ზედა სხეულის კომპლექსი — ზურგი, მხრები, ბიცეფსი, ტრიცეფსი.",
    equip:["Lat Pulldown მანქ.","Seated Row მანქ.","Dumbbells","ველოსიპედი"],
    moves:[
      {n:"Lat Pulldown",             s:3,r:"12 გამ.",rest:60,icon:"🔝",img:IMG.lat,      vid:YT.latPulldown,    tip:"გულმკერდამდე გამოიყვანე, იდაყვი ქვევით"},
      {n:"Dumbbell Shoulder Press",  s:3,r:"12 გამ.",rest:60,icon:"🏋️",img:IMG.shoulder, vid:YT.shoulderPress,  tip:"მხრები არ ასწიო, ბირთვი დაძაბე"},
      {n:"Seated Row",               s:3,r:"12 გამ.",rest:60,icon:"🚣",img:IMG.row,      vid:YT.seatedRow,      tip:"გულმკერდი პირდაპირი, ბეჭები ერთად"},
      {n:"Biceps Curl",              s:3,r:"12 გამ.",rest:60,icon:"💪",img:IMG.bicep,    vid:YT.bicepsCurl,     tip:"იდაყვი ფიქსირებული, ნელა ჩამოშვება"},
      {n:"Triceps Pushdown",         s:3,r:"12 გამ.",rest:60,icon:"🔽",img:IMG.tricep,   vid:YT.tricepsPush,    tip:"სხეული ოდნავ წინ, სრული გაშლა"},
      {n:"ველოსიპედი კარდიო",        s:1,r:"15 წთ", rest:0, icon:"🚴",img:IMG.tmill,    vid:YT.treadmill,      tip:"საშუალო ინტენსივობა, ბლანტი 5–7"},
    ]
  },
  {
    geo:"ოთხ", rest:false, label:"კარდიო + მუცელი", type:"CORE", min:60, kcal:260,
    img:IMG.core, vid:YT.elliptical,
    desc:"კარდიო გამძლეობისთვის და მუცლის ძლიერი ვარჯიში.",
    equip:["Elliptical / Treadmill","ვარჯიშის ხალიჩა"],
    moves:[
      {n:"Elliptical / Treadmill",s:1,r:"30 წთ", rest:0, icon:"🏃",img:IMG.ellip,  vid:YT.elliptical,  tip:"გულისცემა 130–150, სუნთქვა რიტმული"},
      {n:"Plank",                  s:3,r:"45 წმ", rest:45,icon:"🔥",img:IMG.plank,  vid:YT.plank,       tip:"სხეული ხაზივით, დუნდულები დაძაბე"},
      {n:"Russian Twist",          s:3,r:"20 გამ.",rest:45,icon:"🌀",img:IMG.twist,  vid:YT.russianTwist,tip:"ფეხები ოდნავ ასწიე, ბრუნვა ნელი"},
      {n:"Leg Raises",             s:3,r:"15 გამ.",rest:45,icon:"⬆️",img:IMG.lraise, vid:YT.legRaises,   tip:"ზურგი მატრასზე, ფეხი სწორი"},
    ]
  },
  {
    geo:"ხუთ", rest:false, label:"დუნდულები + ფეხები", type:"GLUTES", min:70, kcal:360,
    img:IMG.glutes, vid:YT.hipThrust,
    desc:"გლუტეების და ქვედა სხეულის ინტენსიური ვარჯიში.",
    equip:["Hip Thrust სკამი","ბარბელი","Leg Extension მანქ.","Stairmaster"],
    moves:[
      {n:"Hip Thrust",           s:4,r:"12 გამ.",rest:60,icon:"✨",img:IMG.hip,      vid:YT.hipThrust,      tip:"მხრები სკამზე, ბარძაყი პარალელური"},
      {n:"Bulgarian Split Squat",s:3,r:"10 გამ.",rest:60,icon:"🦵",img:IMG.bsplit,   vid:YT.bulgarianSplit, tip:"ტანი პირდაპირი, წინა მუხლი 90°"},
      {n:"Glute Kickback",       s:3,r:"12 გამ.",rest:45,icon:"🍑",img:IMG.kickback, vid:YT.gluteKickback,  tip:"ბრუნვა გლუტეებიდან, არა ზურგიდან"},
      {n:"Leg Extension",        s:3,r:"12 გამ.",rest:45,icon:"🦵",img:IMG.legext,   vid:YT.legExtension,   tip:"ფეხი სრულად გაშლა, ზევით შეჩერება"},
      {n:"Stairmaster კარდ.",    s:1,r:"15 წთ", rest:0, icon:"🪜",img:IMG.stair,    vid:YT.treadmill,      tip:"სიჩქარე საშუალო, ტანი პირდაპირი"},
    ]
  },
  {
    geo:"პარ", rest:false, label:"მთლიანი სხეული", type:"FULL", min:70, kcal:400,
    img:IMG.full, vid:YT.deadlift,
    desc:"სრული სხეულის ვარჯიში — ბირთვი, ძალა, კარდიო ერთად.",
    equip:["ბარბელი","Dumbbells","ვარჯიშის ხალიჩა","Bike / Treadmill"],
    moves:[
      {n:"Deadlift",          s:3,r:"10 გამ.",rest:90,icon:"🏋️",img:IMG.deadlift,vid:YT.deadlift,         tip:"ზურგი ბრტყელი, ბარი მჭიდრო სხეულთან"},
      {n:"Push Ups",          s:3,r:"10 გამ.",rest:60,icon:"👊",img:IMG.pushup,  vid:YT.pushUps,           tip:"სხეული ხაზივით, იდაყვი 45° კუთხე"},
      {n:"Dumbbell Squat",    s:3,r:"12 გამ.",rest:60,icon:"🦵",img:IMG.dbsquat, vid:YT.dbSquat,           tip:"Dumbbells გვერდზე, სიღრმე ბარძაყამდე"},
      {n:"Mountain Climbers", s:3,r:"30 წმ", rest:45,icon:"🔥",img:IMG.mtclimb, vid:YT.mountainClimbers,  tip:"ბირთვი დაძაბული, სიჩქარე გაზარდე"},
      {n:"Bike / Treadmill",  s:1,r:"20 წთ", rest:0, icon:"🚴",img:IMG.tmill,   vid:YT.treadmill,         tip:"Cool-down — სიჩქარე ნელ-ნელა შეამცირე"},
    ]
  },
  {
    geo:"შაბ", rest:false, label:"მსუბუქი კარდიო", type:"LIGHT", min:50, kcal:180,
    img:IMG.light, vid:YT.treadmill,
    desc:"მსუბუქი აქტიური დასვენება — სხეული მოამზადე მომავალი კვირისთვის.",
    equip:["კომფ. ფეხსაცმელი","ვარჯიშის ხალიჩა"],
    moves:[
      {n:"სწრაფი სიარული", s:1,r:"40–60 წთ",rest:0, icon:"🚶",img:IMG.walk,   vid:YT.treadmill,tip:"120+ ნაბიჯი/წუთ, ხელები ბუნებრივად"},
      {n:"Stretching",     s:1,r:"15 წთ",   rest:0, icon:"🧘",img:IMG.stretch,vid:YT.plank,    tip:"ყველა ძირითადი კუნთი, 30წმ ყოველ პოზაზე"},
    ]
  },
  { geo:"კვი", rest:true, label:"დასვენება 💤", type:"REST" },
];

const PROGRAM = [1,2,3,4].map(w=>({
  w, name:`კვირა ${w}`,
  days: WEEK_DAYS.map((d,i)=>({...d, d:(w-1)*7+i+1}))
}));
const ALL = PROGRAM.flatMap(w=>w.days);

/* ════ HELPERS ════ */
const T = t => TYPES[t] || TYPES.FULL;

const GEO_DAYS = {
  0:"კვირა",1:"ორშაბათი",2:"სამშაბათი",3:"ოთხშაბათი",
  4:"ხუთშაბათი",5:"პარასკევი",6:"შაბათი"
};
const GEO_MONTHS = {
  0:"იანვარი",1:"თებერვალი",2:"მარტი",3:"აპრილი",4:"მაისი",5:"ივნისი",
  6:"ივლისი",7:"აგვისტო",8:"სექტემბერი",9:"ოქტომბერი",10:"ნოემბერი",11:"დეკემბერი"
};
function geoDate(d){return `${GEO_DAYS[d.getDay()]}, ${d.getDate()} ${GEO_MONTHS[d.getMonth()]}`;}
function pad(n){return String(n).padStart(2,"0");}

/* ════ SMART IMAGE COMPONENT ════ */
function GymImg({src, alt="", style={}, opacity=1}){
  const [ok,setOk] = useState(false);
  return (
    <img
      src={src} alt={alt}
      onLoad={()=>setOk(true)}
      onError={e=>{e.target.style.opacity=0;}}
      style={{...style, opacity:ok?opacity:0, transition:"opacity .5s ease"}}
    />
  );
}

/* ════ VIDEO CARD ════ */
function VideoCard({vid}){
  const thumb=`https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
  const url=`https://www.youtube.com/watch?v=${vid}`;
  return(
    <a href={url} target="_blank" rel="noreferrer"
      style={{display:"block",borderRadius:16,overflow:"hidden",
              border:"1px solid rgba(255,255,255,.12)",position:"relative"}}>
      <div style={{position:"relative",aspectRatio:"16/9",background:"#1c1c1e"}}>
        <img src={thumb} alt="video" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.65),transparent 55%)"}}/>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",
          width:52,height:52,borderRadius:"50%",
          background:"rgba(255,255,255,.2)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",
          border:"1.5px solid rgba(255,255,255,.4)",
          display:"flex",alignItems:"center",justifyContent:"center"}}>
          <svg viewBox="0 0 24 24" fill="white" width="20" height="20"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <div style={{position:"absolute",bottom:12,left:14,
          display:"flex",alignItems:"center",gap:5,
          background:"rgba(255,0,0,.88)",borderRadius:5,padding:"3px 9px"}}>
          <svg viewBox="0 0 24 24" width="11" height="11" fill="white">
            <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.9-2-.9C16.4 5 12 5 12 5s-4.4 0-7 .1c-.4 0-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.8C6.8 19 12 19 12 19s4.4 0 7-.1c.4 0 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM10 15V9l6 3-6 3z"/>
          </svg>
          <span style={{fontSize:10,fontWeight:800,color:"#fff",letterSpacing:.3}}>YouTube</span>
        </div>
        <span style={{position:"absolute",bottom:12,right:14,fontSize:10,fontWeight:700,color:"rgba(255,255,255,.85)"}}>ნახვა →</span>
      </div>
    </a>
  );
}

/* ════ REST TIMER COMPONENT ════ */
function RestTimer({seconds, onDone}){
  const [left,setLeft] = useState(seconds);
  useEffect(()=>{
    if(left<=0){onDone();return;}
    const t=setTimeout(()=>setLeft(l=>l-1),1000);
    return()=>clearTimeout(t);
  },[left]);
  const pct=((seconds-left)/seconds)*100;
  const r=28; const circ=2*Math.PI*r;
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"20px 0"}}>
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="5"/>
        <circle cx="40" cy="40" r={r} fill="none" stroke="#30D158" strokeWidth="5"
          strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)}
          strokeLinecap="round" transform="rotate(-90 40 40)"
          style={{transition:"stroke-dashoffset 1s linear"}}/>
        <text x="40" y="46" textAnchor="middle" fill="white" fontSize="20" fontWeight="800">{left}</text>
      </svg>
      <div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.45)",letterSpacing:1,textTransform:"uppercase"}}>დასვენება</div>
      <button onClick={onDone}
        style={{background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.15)",
                borderRadius:10,padding:"7px 18px",color:"rgba(255,255,255,.7)",
                fontSize:12,fontWeight:700,cursor:"pointer"}}>
        გამოტოვება
      </button>
    </div>
  );
}

/* ════ MAIN APP ════ */
export default function App(){
  /* navigation */
  const [tab,    setTab]   = useState("home");
  const [selDay, setSel]   = useState(null);
  const [selMov, setMov]   = useState(null);
  const [from,   setFrom]  = useState("plan");
  /* done tracking */
  const [done,   setDone]  = useState(()=>new Set(JSON.parse(localStorage.getItem("done")||"[]")));
  /* real-time clock */
  const [now,    setNow]   = useState(new Date());
  /* quotes */
  const [qIdx,   setQ]     = useState(0);
  /* rest timer */
  const [resting,setRest]  = useState(false);
  const [restSec,setRestS] = useState(60);
  /* workout stopwatch */
  const [wTimer, setWT]    = useState(0);
  const [wRunning,setWR]   = useState(false);
  const wRef = useRef(null);
  /* weight log */
  const [weight, setWeight]= useState(()=>localStorage.getItem("weight")||"");
  const [wLog,   setWLog]  = useState(()=>JSON.parse(localStorage.getItem("wlog")||"[]"));
  const [showW,  setShowW] = useState(false);

  /* persist done */
  useEffect(()=>{
    localStorage.setItem("done", JSON.stringify([...done]));
  },[done]);

  /* real-time clock tick */
  useEffect(()=>{
    const t=setInterval(()=>setNow(new Date()),1000);
    return()=>clearInterval(t);
  },[]);

  /* quote rotation */
  useEffect(()=>{
    const t=setInterval(()=>setQ(q=>(q+1)%QUOTES.length),5000);
    return()=>clearInterval(t);
  },[]);

  /* workout stopwatch */
  useEffect(()=>{
    if(wRunning){ wRef.current=setInterval(()=>setWT(s=>s+1),1000); }
    else clearInterval(wRef.current);
    return()=>clearInterval(wRef.current);
  },[wRunning]);

  /* helpers */
  const isD  = useCallback(i=>done.has(i),[done]);
  const tog  = useCallback(i=>{
    setDone(p=>{const s=new Set(p); s.has(i)?s.delete(i):s.add(i); return s;});
  },[]);
  const total  = ALL.filter(d=>!d.rest).length;
  const doneC  = done.size;
  const pct    = total?Math.round(doneC/total*100):0;
  const open   = (i,f)=>{ setSel(i); setFrom(f); setTab("detail"); setWT(0); setWR(false); };
  const wkPct  = n=>{
    const wd=PROGRAM[n-1].days, si=ALL.findIndex(d=>d===wd[0]);
    const ww=wd.filter(d=>!d.rest).length;
    return ww?Math.round(wd.filter((d,i)=>!d.rest&&isD(si+i)).length/ww*100):0;
  };

  const day  = selDay!=null ? ALL[selDay] : null;
  const move = selMov!=null && day?.moves ? day.moves[selMov] : null;

  const DAY_ABBR = ["ორშ","სამშ","ოთხ","ხუთ","პარ","შაბ","კვი"];
  const todayGeo = DAY_ABBR[now.getDay()===0?6:now.getDay()-1];
  const todayDay = PROGRAM[0].days.find(d=>d.geo===todayGeo);
  const todayIdx = todayDay ? ALL.indexOf(todayDay) : -1;

  const circ = 2*Math.PI*52;

  const saveWeight = ()=>{
    if(!weight.trim()) return;
    const entry = {w:weight,date:new Date().toLocaleDateString("ka-GE")};
    const next  = [entry,...wLog].slice(0,10);
    setWLog(next);
    localStorage.setItem("wlog",JSON.stringify(next));
    setShowW(false);
  };

  /* ── STYLES ── */
  const S = `
    @import url('https://fonts.googleapis.com/css2?family=SF+Pro+Display:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800;900&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    html,body{background:#000;color:#fff;font-family:'Nunito',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overscroll-behavior:none;}
    ::-webkit-scrollbar{display:none;}
    button{font-family:inherit;cursor:pointer;border:none;outline:none;background:none;color:inherit;-webkit-tap-highlight-color:transparent;}
    a{text-decoration:none;color:inherit;-webkit-tap-highlight-color:transparent;}
    input{font-family:inherit;outline:none;}
    .app{max-width:430px;margin:0 auto;min-height:100vh;background:#000;position:relative;}
    /* orbs */
    .orb{position:fixed;border-radius:50%;filter:blur(90px);pointer-events:none;z-index:0;opacity:.3;}
    .o1{width:360px;height:360px;top:-80px;right:-80px;background:radial-gradient(circle,#0A84FF,transparent 70%);}
    .o2{width:300px;height:300px;bottom:140px;left:-100px;background:radial-gradient(circle,#BF5AF2,transparent 70%);}
    .o3{width:200px;height:200px;top:40%;left:25%;background:radial-gradient(circle,#FF6B35,transparent 70%);opacity:.14;}
    /* glass */
    .g1{background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.11);}
    .g2{background:rgba(44,44,46,.72);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.08);}
    /* scroll */
    .scr{position:relative;z-index:1;overflow-y:auto;padding-bottom:110px;-webkit-overflow-scrolling:touch;}
    .fu{overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:30px;}
    /* nav */
    .nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;padding:0 20px 30px;z-index:200;background:linear-gradient(to top,rgba(0,0,0,.97) 55%,transparent);pointer-events:none;}
    .nav-in{display:flex;gap:4px;align-items:center;background:rgba(20,20,22,.95);backdrop-filter:blur(50px);-webkit-backdrop-filter:blur(50px);border:1px solid rgba(255,255,255,.13);border-radius:28px;padding:8px;pointer-events:all;box-shadow:0 0 0 .5px rgba(255,255,255,.05),0 20px 60px rgba(0,0,0,.95);}
    .ni{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 4px;border-radius:20px;cursor:pointer;transition:background .2s;}
    .ni.on{background:rgba(255,255,255,.1);}
    .ni svg{width:22px;height:22px;transition:all .2s;}
    .ni.on svg path,.ni.on svg rect{stroke:#0A84FF;}
    .ni:not(.on) svg path,.ni:not(.on) svg rect{stroke:rgba(255,255,255,.3);}
    .ni span{font-size:9px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;transition:color .2s;}
    .ni.on span{color:#0A84FF;}
    .ni:not(.on) span{color:rgba(255,255,255,.3);}
    /* back */
    .bk{position:absolute;top:54px;left:16px;z-index:10;width:38px;height:38px;border-radius:50%;background:rgba(0,0,0,.55);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:18px;color:#fff;cursor:pointer;transition:all .15s;}
    .bk:active{background:rgba(255,255,255,.08);}
    /* sections */
    .sec{padding:0 16px;margin-top:20px;}
    .sec-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}
    .sec-t{font-size:18px;font-weight:900;color:#fff;}
    .sec-m{font-size:13px;font-weight:700;color:#0A84FF;cursor:pointer;}
    /* workout item */
    .wi{display:flex;align-items:center;background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:18px;margin-bottom:9px;overflow:hidden;cursor:pointer;transition:transform .15s,border-color .2s;}
    .wi:active:not(.wr){transform:scale(.99);}
    .wr{opacity:.28;cursor:default;}
    .wd{border-color:rgba(48,209,88,.3);}
    .wt{width:78px;height:78px;flex-shrink:0;position:relative;overflow:hidden;}
    .wt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .wb{flex:1;padding:12px 12px;}
    .w-top{display:flex;align-items:center;gap:7px;margin-bottom:3px;}
    .w-day{font-size:10px;font-weight:800;letter-spacing:.5px;color:rgba(255,255,255,.3);}
    .w-pill{font-size:9px;font-weight:800;padding:2px 8px;border-radius:6px;}
    .w-name{font-size:14px;font-weight:800;color:#fff;line-height:1.2;}
    .w-meta{display:flex;gap:10px;margin-top:4px;}
    .w-m{font-size:11px;font-weight:600;color:rgba(255,255,255,.32);}
    .wr2{padding:0 16px;display:flex;flex-direction:column;align-items:center;gap:6px;}
    .chk{width:24px;height:24px;border-radius:50%;border:2px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;transition:all .2s;}
    .chk.on{background:#30D158;border-color:#30D158;color:#000;}
    .wa{font-size:18px;color:rgba(255,255,255,.2);}
    /* detail hero */
    .dh{position:relative;height:290px;overflow:hidden;flex-shrink:0;}
    .dh img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .dh-ov{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.12) 0%,rgba(0,0,0,.92) 100%);}
    .dh-c{position:absolute;bottom:0;left:0;right:0;padding:0 20px 22px;z-index:2;}
    .dh-type{display:flex;align-items:center;gap:7px;margin-bottom:7px;}
    .dh-dot{width:7px;height:7px;border-radius:50%;}
    .dh-lbl{font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;}
    .dh-title{font-size:28px;font-weight:900;color:#fff;line-height:1.1;}
    .dh-desc{font-size:12px;font-weight:600;color:rgba(255,255,255,.55);margin-top:5px;line-height:1.45;}
    /* stats row */
    .st-row{display:flex;gap:8px;padding:0 16px;margin-top:0;}
    .st{flex:1;background:rgba(44,44,46,.72);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.09);border-radius:16px;padding:14px 8px;text-align:center;}
    .st-v{font-size:22px;font-weight:900;color:#fff;line-height:1;}
    .st-l{font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,.32);margin-top:3px;}
    /* section title */
    .ds-t{font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:10px;display:flex;align-items:center;gap:10px;}
    .ds-t::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.06);}
    /* equip */
    .eq{background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:14px 16px;display:flex;gap:12px;align-items:flex-start;}
    .eq-i{font-size:1.8rem;flex-shrink:0;margin-top:2px;}
    .eq-r{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
    .eq-r:last-child{margin-bottom:0;}
    .eq-d{width:5px;height:5px;border-radius:50%;background:#0A84FF;flex-shrink:0;}
    .eq-t{font-size:13px;font-weight:600;color:rgba(255,255,255,.65);}
    /* exercise item */
    .ex{display:flex;align-items:center;background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:18px;overflow:hidden;cursor:pointer;transition:transform .15s;margin-bottom:8px;}
    .ex:active{transform:scale(.99);}
    .ex-th{width:76px;height:76px;flex-shrink:0;position:relative;overflow:hidden;}
    .ex-th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .ex-b{flex:1;padding:0 12px;}
    .ex-n{font-size:14px;font-weight:800;color:#fff;margin-bottom:3px;}
    .ex-tip{font-size:11px;font-weight:600;color:rgba(255,255,255,.4);line-height:1.4;margin-bottom:4px;}
    .ex-tags{display:flex;gap:5px;}
    .ex-tag{font-size:10px;font-weight:700;padding:3px 9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:8px;color:rgba(255,255,255,.55);}
    .ex-arr{padding-right:14px;font-size:18px;color:rgba(255,255,255,.2);}
    /* done btn */
    .db{margin:14px 16px 20px;width:calc(100% - 32px);padding:17px;border-radius:18px;font-family:inherit;font-size:16px;font-weight:900;transition:all .2s;}
    .db.todo{background:linear-gradient(135deg,#30D158,#1faa44);color:#fff;box-shadow:0 6px 24px rgba(48,209,88,.4);}
    .db.todo:active{transform:scale(.98);}
    .db.done2{background:rgba(48,209,88,.1);color:#30D158;border:1.5px solid rgba(48,209,88,.28);}
    /* move detail */
    .mv-h{position:relative;height:265px;overflow:hidden;flex-shrink:0;}
    .mv-h img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .mv-ov{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.08),rgba(0,0,0,.92));}
    .mv-ic{position:absolute;bottom:20px;left:20px;font-size:4rem;z-index:2;filter:drop-shadow(0 4px 20px rgba(0,0,0,.8));}
    .mv-nums{display:flex;background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:18px;overflow:hidden;}
    .mn{flex:1;padding:16px 8px;text-align:center;border-right:1px solid rgba(255,255,255,.08);}
    .mn:last-child{border-right:none;}
    .mn-v{font-size:22px;font-weight:900;color:#fff;line-height:1;}
    .mn-l{font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,.3);margin-top:3px;}
    /* tip box */
    .tip-box{background:rgba(10,132,255,.1);border:1px solid rgba(10,132,255,.25);border-radius:14px;padding:13px 16px;display:flex;gap:10px;align-items:flex-start;}
    .tip-ic{font-size:1.2rem;flex-shrink:0;}
    .tip-t{font-size:13px;font-weight:600;color:rgba(255,255,255,.72);line-height:1.5;}
    /* steps */
    .step{display:flex;gap:13px;align-items:flex-start;margin-bottom:13px;}
    .step-n{width:27px;height:27px;border-radius:50%;flex-shrink:0;background:rgba(10,132,255,.14);border:1px solid rgba(10,132,255,.3);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#0A84FF;}
    .step-t{font-size:13px;font-weight:600;color:rgba(255,255,255,.65);line-height:1.55;padding-top:4px;}
    /* home hero */
    .hh{position:relative;overflow:hidden;margin:16px 16px 0;border-radius:28px;min-height:240px;border:1px solid rgba(255,255,255,.1);}
    .hh img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .hh-ov{position:absolute;inset:0;background:linear-gradient(155deg,rgba(0,0,0,.18),rgba(0,0,0,.8));}
    .hh-c{position:relative;z-index:2;padding:22px 20px 24px;}
    .hh-time{font-size:13px;font-weight:700;color:rgba(255,255,255,.5);margin-bottom:4px;display:flex;align-items:center;gap:8px;}
    .hh-dot{width:7px;height:7px;border-radius:50%;background:#30D158;box-shadow:0 0 8px #30D158;}
    .hh-title{font-size:30px;font-weight:900;color:#fff;line-height:1.1;margin-bottom:5px;}
    .hh-title em{font-style:normal;background:linear-gradient(90deg,#64D2FF,#0A84FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
    .hh-sub{font-size:13px;font-weight:600;color:rgba(255,255,255,.48);margin-bottom:16px;}
    .hh-pills{display:flex;gap:8px;flex-wrap:wrap;}
    .pill{display:flex;align-items:center;gap:5px;background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);border-radius:100px;padding:6px 12px;font-size:11px;font-weight:700;color:#fff;}
    .streak{position:absolute;top:16px;right:16px;z-index:3;display:flex;flex-direction:column;align-items:center;background:rgba(255,107,53,.18);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,107,53,.36);border-radius:16px;padding:10px 14px;}
    .sk-n{font-size:26px;font-weight:900;color:#FF6B35;line-height:1;}
    .sk-l{font-size:8px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:rgba(255,107,53,.85);margin-top:2px;}
    /* ring row */
    .rr{display:flex;align-items:center;gap:14px;background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:16px;margin:10px 16px 0;}
    .ri{flex:1;}
    .ri-t{font-size:15px;font-weight:800;color:#fff;margin-bottom:2px;}
    .ri-s{font-size:12px;font-weight:600;color:rgba(255,255,255,.32);}
    .ri-stats{display:flex;gap:12px;margin-top:10px;}
    .rs{display:flex;flex-direction:column;gap:2px;}
    .rs-v{font-size:22px;font-weight:900;color:#fff;line-height:1;}
    .rs-l{font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:rgba(255,255,255,.3);}
    /* today card */
    .tc{position:relative;overflow:hidden;border-radius:24px;min-height:165px;cursor:pointer;border:1px solid rgba(255,255,255,.1);transition:transform .15s;}
    .tc:active{transform:scale(.98);}
    .tc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .tc-ov{position:absolute;inset:0;background:linear-gradient(130deg,rgba(0,0,0,.1),rgba(0,0,0,.78));}
    .tc-c{position:relative;z-index:2;padding:20px;}
    .tc-ey{display:flex;align-items:center;gap:7px;margin-bottom:8px;}
    .tc-n{font-size:21px;font-weight:900;color:#fff;margin-bottom:12px;line-height:1.1;}
    .tc-row{display:flex;gap:8px;}
    .tc-chip{display:flex;align-items:center;gap:5px;background:rgba(255,255,255,.14);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.24);border-radius:100px;padding:5px 11px;font-size:11px;font-weight:700;color:#fff;}
    .tc-arr{position:absolute;right:18px;bottom:18px;z-index:2;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;}
    /* quote */
    .qt{margin:10px 16px 0;background:linear-gradient(135deg,rgba(10,132,255,.12),rgba(191,90,242,.12));backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.09);border-radius:22px;padding:18px;}
    .qt-m{font-size:40px;line-height:.5;color:rgba(255,255,255,.12);margin-bottom:8px;font-family:Georgia,serif;}
    .qt-t{font-size:13px;font-weight:600;color:rgba(255,255,255,.72);line-height:1.6;font-style:italic;}
    .qt-d{display:flex;gap:5px;margin-top:10px;justify-content:flex-end;}
    .qd{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.2);transition:background .3s;}
    .qd.on{background:#0A84FF;}
    /* rules */
    .rules{background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:4px 0;}
    .rule{display:flex;gap:13px;align-items:flex-start;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.05);}
    .rule:last-child{border-bottom:none;}
    .rule-i{font-size:1.3rem;flex-shrink:0;}
    .rule-t{font-size:13px;font-weight:600;color:rgba(255,255,255,.65);line-height:1.5;}
    .rule-t strong{color:#fff;}
    /* plan */
    .ph{padding:58px 16px 0;}
    .pt{font-size:30px;font-weight:900;color:#fff;margin-bottom:3px;}
    .ps{font-size:12px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:rgba(255,255,255,.3);}
    .wg{margin-top:24px;}
    .wgh{display:flex;justify-content:space-between;align-items:center;padding:0 16px 10px;}
    .wgn{font-size:17px;font-weight:900;color:#fff;}
    .wgp{font-size:13px;font-weight:800;color:#30D158;}
    .wgd{padding:0 16px;}
    /* progress */
    .pgp{padding:58px 16px 24px;}
    .pg-ring{background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:28px;padding:26px;text-align:center;margin-bottom:14px;}
    .pg-big{font-size:52px;font-weight:900;color:#fff;line-height:1;}
    .pg-sub{font-size:11px;font-weight:700;color:rgba(255,255,255,.32);text-transform:uppercase;letter-spacing:1px;margin-top:4px;}
    .wb{background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:16px;margin-bottom:9px;}
    .wb-top{display:flex;justify-content:space-between;margin-bottom:10px;}
    .wb-n{font-size:14px;font-weight:800;color:#fff;}
    .wb-p{font-size:14px;font-weight:900;color:#0A84FF;}
    .wb-tr{height:6px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden;}
    .wb-f{height:100%;border-radius:3px;background:linear-gradient(90deg,#0A84FF,#64D2FF);transition:width .8s cubic-bezier(.4,0,.2,1);}
    .ag{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:12px;}
    .ach{display:flex;flex-direction:column;align-items:center;gap:5px;background:rgba(44,44,46,.72);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px 5px;}
    .ach-i{font-size:1.5rem;}
    .ach-l{font-size:9px;font-weight:800;letter-spacing:.4px;text-align:center;color:rgba(255,255,255,.3);text-transform:uppercase;}
    .ach.e{border-color:rgba(255,215,0,.35);background:rgba(255,215,0,.07);}
    .ach.e .ach-l{color:gold;}
    /* weight tracker */
    .wt-card{background:rgba(28,28,30,.82);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:16px;margin-bottom:9px;}
    .wt-row{display:flex;gap:8px;align-items:center;}
    .wt-input{flex:1;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 14px;font-size:15px;font-weight:700;color:#fff;}
    .wt-btn{background:#0A84FF;border-radius:12px;padding:10px 16px;font-size:14px;font-weight:800;color:#fff;cursor:pointer;white-space:nowrap;}
    .wt-log{margin-top:10px;display:flex;flex-direction:column;gap:6px;}
    .wt-entry{display:flex;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,.05);border-radius:10px;}
    .wt-kg{font-size:14px;font-weight:800;color:#fff;}
    .wt-date{font-size:11px;font-weight:600;color:rgba(255,255,255,.35);}
    /* stopwatch */
    .sw{display:flex;align-items:center;gap:10px;background:rgba(48,209,88,.1);border:1px solid rgba(48,209,88,.25);border-radius:14px;padding:10px 14px;margin:14px 16px 0;}
    .sw-t{font-size:20px;font-weight:900;color:#30D158;font-variant-numeric:tabular-nums;min-width:70px;}
    .sw-btn{background:rgba(48,209,88,.2);border:1px solid rgba(48,209,88,.3);border-radius:10px;padding:6px 14px;font-size:12px;font-weight:800;color:#30D158;cursor:pointer;}
    .sw-rst{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:800;color:rgba(255,255,255,.4);cursor:pointer;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    .fa{animation:fadeUp .38s ease both;}
  `;

  return (
    <>
      <style>{S}</style>
      <div className="orb o1"/><div className="orb o2"/><div className="orb o3"/>
      <div className="app">
        <div className="scr">

          {/* ═══════════════════ HOME ═══════════════════ */}
          {tab==="home" && (
            <div className="fa">
              {/* Hero */}
              <div className="hh">
                {todayDay?.img && (
                  <GymImg src={todayDay.img} alt="hero"
                    style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}
                    opacity={0.55}/>
                )}
                <div className="hh-ov"/>
                <div className="streak">
                  <div className="sk-n">{doneC}</div>
                  <div className="sk-l">🔥 Streak</div>
                </div>
                <div className="hh-c">
                  <div className="hh-time">
                    <div className="hh-dot"/>
                    {geoDate(now)} &nbsp;·&nbsp; {pad(now.getHours())}:{pad(now.getMinutes())}:{pad(now.getSeconds())}
                  </div>
                  <div className="hh-title"><em>სავარჯიშო</em><br/>გეგმა</div>
                  <div className="hh-sub">1 თვიანი პროგრამა · დარბაზი</div>
                  <div className="hh-pills">
                    <div className="pill">💪 4 კვირა</div>
                    <div className="pill">🔥 {doneC}/{total} შეს.</div>
                    <div className="pill">⏱ 60–75 წთ</div>
                    <div className="pill">🎯 55 კგ</div>
                  </div>
                </div>
              </div>

              {/* Progress ring */}
              <div className="rr">
                <svg width="90" height="90" viewBox="0 0 120 120" style={{flexShrink:0}}>
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="10"/>
                  <circle cx="60" cy="60" r="52" fill="none" stroke="url(#rg)" strokeWidth="10"
                    strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)}
                    strokeLinecap="round" transform="rotate(-90 60 60)"
                    style={{transition:"stroke-dashoffset 1.2s ease"}}/>
                  <defs>
                    <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0A84FF"/><stop offset="100%" stopColor="#64D2FF"/>
                    </linearGradient>
                  </defs>
                  <text x="60" y="56" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">{pct}%</text>
                  <text x="60" y="71" textAnchor="middle" fill="rgba(255,255,255,.38)" fontSize="9" fontWeight="700" letterSpacing="1">შეს.</text>
                </svg>
                <div className="ri">
                  <div className="ri-t">საერთო პროგრესი</div>
                  <div className="ri-s">{doneC} ვარჯიში შეასრულე</div>
                  <div className="ri-stats">
                    <div className="rs"><div className="rs-v">{doneC}</div><div className="rs-l">შეს.</div></div>
                    <div className="rs"><div className="rs-v">{total-doneC}</div><div className="rs-l">დარჩ.</div></div>
                    <div className="rs"><div className="rs-v">28</div><div className="rs-l">სულ</div></div>
                  </div>
                </div>
              </div>

              {/* Today */}
              <div className="sec">
                <div className="sec-h"><div className="sec-t">დღევანდელი ვარჯიში</div></div>
                {todayDay && !todayDay.rest ? (()=>{
                  const tp=T(todayDay.type);
                  return (
                    <div className="tc" onClick={()=>open(todayIdx,"home")}>
                      <GymImg src={todayDay.img} alt={todayDay.label}
                        style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} opacity={0.78}/>
                      <div className="tc-ov"/>
                      <div className="tc-c">
                        <div className="tc-ey">
                          <div style={{width:6,height:6,borderRadius:"50%",background:tp.color}}/>
                          <div style={{fontSize:10,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase",color:tp.color}}>{tp.label}</div>
                        </div>
                        <div className="tc-n">{todayDay.label}</div>
                        <div className="tc-row">
                          <div className="tc-chip">⏱ {todayDay.min} წთ</div>
                          <div className="tc-chip">🔥 {todayDay.kcal} კკ</div>
                          <div className="tc-chip">💪 {todayDay.moves?.length} სავ.</div>
                        </div>
                      </div>
                      <div className="tc-arr">›</div>
                    </div>
                  );
                })() : (
                  <div style={{background:"rgba(28,28,30,.82)",backdropFilter:"blur(40px)",WebkitBackdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,.1)",borderRadius:24,padding:20,cursor:"default"}}>
                    <div style={{fontSize:16,fontWeight:800,color:"#fff"}}>😴 დასვენების დღეა</div>
                    <div style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,.35)",marginTop:5}}>სხეულს დასვენება სჭირდება — ხვალ უფრო ძლიერი იქნები!</div>
                  </div>
                )}
              </div>

              {/* This week */}
              <div className="sec">
                <div className="sec-h">
                  <div className="sec-t">ამ კვირის გეგმა</div>
                  <div className="sec-m" onClick={()=>setTab("plan")}>ყველა →</div>
                </div>
                {PROGRAM[0].days.filter(d=>!d.rest).map(d=>{
                  const gi=ALL.indexOf(d); const tp=T(d.type);
                  return (
                    <div key={d.d} className={`wi${isD(gi)?" wd":""}`} onClick={()=>open(gi,"home")}>
                      <div className="wt">
                        <GymImg src={d.img} alt={d.label}
                          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} opacity={0.8}/>
                        <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${tp.grad})`,opacity:.4}}/>
                        <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.7rem"}}>{tp.icon}</div>
                      </div>
                      <div className="wb" style={{flex:1,padding:"12px 12px",background:"none",backdropFilter:"none",border:"none",borderRadius:0}}>
                        <div className="w-top">
                          <span className="w-day">{d.geo}</span>
                          <span className="w-pill" style={{background:tp.soft,color:tp.color}}>{tp.label}</span>
                        </div>
                        <div className="w-name">{d.label}</div>
                        <div className="w-meta">
                          <span className="w-m">⏱ {d.min} წთ</span>
                          <span className="w-m">🔥 {d.kcal} კკ</span>
                        </div>
                      </div>
                      <div className="wr2">
                        <div className={`chk${isD(gi)?" on":""}`}>{isD(gi)?"✓":""}</div>
                        <div className="wa">›</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quote */}
              <div className="sec" style={{marginBottom:2}}>
                <div className="qt">
                  <div className="qt-m">"</div>
                  <div className="qt-t">{QUOTES[qIdx]}</div>
                  <div className="qt-d">{QUOTES.map((_,i)=><div key={i} className={`qd${i===qIdx?" on":""}`}/>)}</div>
                </div>
              </div>

              {/* Rules */}
              <div className="sec" style={{marginBottom:8}}>
                <div className="sec-h"><div className="sec-t">მნიშვნელოვანი წესები</div></div>
                <div className="rules">
                  {[
                    {i:"⚖️",t:<><strong>წონა:</strong> ბოლო 2 გამეორება ძნელად შესრულდეს — ასე ვიზრდები.</>},
                    {i:"🏃",t:<><strong>კარდიო:</strong> კვირაში მინ. 120–150 წუთი.</>},
                    {i:"🥗",t:<><strong>კალორია:</strong> მიზანი 55 კგ → 1400–1600 კკ/დღეს.</>},
                    {i:"📈",t:<><strong>პროგრესი:</strong> ყოველ კვირა გაზარდე წონა ან გამეორება.</>},
                    {i:"💧",t:<><strong>წყალი:</strong> 2–2.5 ლ/დღეს — ვარჯიშის წინ, დროს, შემდეგ.</>},
                  ].map((r,i)=>(
                    <div key={i} className="rule">
                      <div className="rule-i">{r.i}</div>
                      <div className="rule-t">{r.t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════ PLAN ═══════════════════ */}
          {tab==="plan" && (
            <div className="fa">
              <div className="ph">
                <div className="pt">სავარჯიშო გეგმა</div>
                <div className="ps">1 თვიანი პროგრამა · დარბაზი</div>
              </div>
              {PROGRAM.map(w=>(
                <div key={w.w} className="wg">
                  <div className="wgh"><div className="wgn">{w.name}</div><div className="wgp">{wkPct(w.w)}% ✓</div></div>
                  <div className="wgd">
                    {w.days.map(d=>{
                      const gi=ALL.indexOf(d); const tp=T(d.type||"REST");
                      return (
                        <div key={d.d} className={`wi${d.rest?" wr":""}${isD(gi)?" wd":""}`}
                          onClick={()=>!d.rest&&open(gi,"plan")}>
                          <div className="wt">
                            {!d.rest && d.img && (
                              <GymImg src={d.img} alt={d.label}
                                style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} opacity={0.8}/>
                            )}
                            <div style={{position:"absolute",inset:0,background:d.rest?"rgba(30,30,32,.8)":`linear-gradient(135deg,${tp.grad})`,opacity:.45}}/>
                            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.7rem"}}>{tp.icon}</div>
                          </div>
                          <div className="wb" style={{flex:1,padding:"12px 12px",background:"none",backdropFilter:"none",border:"none",borderRadius:0}}>
                            <div className="w-top">
                              <span className="w-day">{d.geo}</span>
                              {!d.rest&&<span className="w-pill" style={{background:tp.soft,color:tp.color}}>{tp.label}</span>}
                            </div>
                            <div className="w-name">{d.label}</div>
                            {!d.rest&&<div className="w-meta"><span className="w-m">⏱ {d.min} წთ</span><span className="w-m">🔥 {d.kcal} კკ</span></div>}
                          </div>
                          {!d.rest&&(
                            <div className="wr2">
                              <div className={`chk${isD(gi)?" on":""}`}>{isD(gi)?"✓":""}</div>
                              <div className="wa">›</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ═══════════════════ DETAIL ═══════════════════ */}
          {tab==="detail" && day && (()=>{
            const tp=T(day.type||"REST");
            return (
              <div className="fu fa">
                {/* Hero image */}
                <div className="dh">
                  {day.img ? (
                    <GymImg src={day.img} alt={day.label}
                      style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} opacity={0.85}/>
                  ) : (
                    <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${tp.grad})`}}/>
                  )}
                  <div className="dh-ov"/>
                  <button className="bk" onClick={()=>setTab(from)}>←</button>
                  <div className="dh-c">
                    <div className="dh-type">
                      <div className="dh-dot" style={{background:tp.color}}/>
                      <div className="dh-lbl" style={{color:tp.color}}>{tp.label}</div>
                    </div>
                    <div className="dh-title">{day.label}</div>
                    {day.desc && <div className="dh-desc">{day.desc}</div>}
                  </div>
                </div>

                {/* Stats */}
                <div className="st-row">
                  <div className="st"><div className="st-v">{day.min}</div><div className="st-l">წუთი</div></div>
                  <div className="st"><div className="st-v">{day.kcal}</div><div className="st-l">კკალ</div></div>
                  <div className="st"><div className="st-v">{day.moves?.length||0}</div><div className="st-l">სავ.</div></div>
                </div>

                {/* Stopwatch */}
                <div className="sw">
                  <div style={{fontSize:12,fontWeight:800,color:"rgba(48,209,88,.8)",letterSpacing:.5}}>⏱ ვარჯიშის დრო</div>
                  <div className="sw-t">{pad(Math.floor(wTimer/60))}:{pad(wTimer%60)}</div>
                  <button className="sw-btn" onClick={()=>setWR(r=>!r)}>{wRunning?"⏸ პაუზა":"▶ დაწყება"}</button>
                  <button className="sw-rst" onClick={()=>{setWR(false);setWT(0);}}>↺</button>
                </div>

                {/* Video */}
                {day.vid && (
                  <div style={{padding:"0 16px",marginTop:20}}>
                    <div className="ds-t">ვიდეო გზამკვლევი</div>
                    <VideoCard vid={day.vid}/>
                  </div>
                )}

                {/* Equipment */}
                {day.equip && (
                  <div style={{padding:"0 16px",marginTop:20}}>
                    <div className="ds-t">საჭირო მოწყობილობა</div>
                    <div className="eq">
                      <div className="eq-i">🏋️</div>
                      <div>
                        {day.equip.map((e,i)=>(
                          <div key={i} className="eq-r">
                            <div className="eq-d"/><div className="eq-t">{e}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Exercises */}
                {day.moves && (
                  <div style={{padding:"0 16px",marginTop:20}}>
                    <div className="ds-t">სავარჯიშოები</div>
                    {day.moves.map((m,mi)=>(
                      <div key={mi} className="ex" onClick={()=>{setMov(mi);setTab("move");}}>
                        <div className="ex-th">
                          <GymImg src={m.img} alt={m.n}
                            style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} opacity={0.85}/>
                          <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${tp.grad})`,opacity:.4}}/>
                          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.7rem"}}>{m.icon}</div>
                        </div>
                        <div className="ex-b">
                          <div className="ex-n">{m.n}</div>
                          {m.tip && <div className="ex-tip">{m.tip}</div>}
                          <div className="ex-tags">
                            <span className="ex-tag">{m.s} სეტი</span>
                            <span className="ex-tag">{m.r}</span>
                            {m.rest>0 && <span className="ex-tag">⏱ {m.rest}წმ</span>}
                          </div>
                        </div>
                        <div className="ex-arr">›</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Rest timer trigger */}
                {resting && (
                  <div style={{padding:"0 16px"}}>
                    <div style={{background:"rgba(28,28,30,.9)",backdropFilter:"blur(40px)",WebkitBackdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,.1)",borderRadius:20,padding:"0 16px 4px"}}>
                      <RestTimer seconds={restSec} onDone={()=>setRest(false)}/>
                    </div>
                  </div>
                )}
                {!resting && day.moves && (
                  <div style={{padding:"0 16px",marginTop:12}}>
                    <button
                      style={{width:"100%",padding:"13px",background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.12)",borderRadius:14,fontSize:13,fontWeight:800,color:"rgba(255,255,255,.6)",cursor:"pointer"}}
                      onClick={()=>{setRestS(60);setRest(true);}}>
                      ⏱ დასვენების ტაიმერი (60 წმ)
                    </button>
                  </div>
                )}

                <button className={`db${isD(selDay)?" done2":" todo"}`}
                  onClick={()=>{tog(selDay);setWR(false);setTab(from);}}>
                  {isD(selDay)?"✅  დასრულდა — კარგი საქმე!":"✓  ვარჯიში დავასრულე"}
                </button>
              </div>
            );
          })()}

          {/* ═══════════════════ MOVE DETAIL ═══════════════════ */}
          {tab==="move" && move && day && (()=>{
            const tp=T(day.type||"FULL");
            return (
              <div className="fu fa">
                <div className="mv-h">
                  {move.img ? (
                    <GymImg src={move.img} alt={move.n}
                      style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} opacity={0.88}/>
                  ) : (
                    <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${tp.grad})`}}/>
                  )}
                  <div className="mv-ov"/>
                  <button className="bk" onClick={()=>setTab("detail")}>←</button>
                  <div className="mv-ic">{move.icon}</div>
                </div>

                <div style={{padding:"16px 16px 0"}}>
                  <div style={{fontSize:26,fontWeight:900,color:"#fff",marginBottom:14,lineHeight:1.1}}>{move.n}</div>
                  <div className="mv-nums">
                    <div className="mn"><div className="mn-v">{move.s}</div><div className="mn-l">სეტი</div></div>
                    <div className="mn"><div className="mn-v">{move.r}</div><div className="mn-l">გამეორება</div></div>
                    <div className="mn"><div className="mn-v">{move.rest>0?`${move.rest}წმ`:"—"}</div><div className="mn-l">დასვ.</div></div>
                  </div>
                </div>

                {/* Pro tip */}
                {move.tip && (
                  <div style={{padding:"14px 16px 0"}}>
                    <div className="tip-box">
                      <div className="tip-ic">💡</div>
                      <div className="tip-t"><strong style={{color:"#64D2FF"}}>პრო რჩევა:</strong> {move.tip}</div>
                    </div>
                  </div>
                )}

                {/* Video */}
                {move.vid && (
                  <div style={{padding:"16px 16px 0"}}>
                    <div className="ds-t">ვიდეო</div>
                    <VideoCard vid={move.vid}/>
                  </div>
                )}

                {/* Rest timer */}
                {move.rest>0 && (
                  <div style={{padding:"14px 16px 0"}}>
                    {resting ? (
                      <div style={{background:"rgba(28,28,30,.9)",backdropFilter:"blur(40px)",WebkitBackdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,.1)",borderRadius:20,padding:"0 16px 4px"}}>
                        <RestTimer seconds={restSec} onDone={()=>setRest(false)}/>
                      </div>
                    ) : (
                      <button
                        style={{width:"100%",padding:"13px",background:"rgba(48,209,88,.1)",border:"1px solid rgba(48,209,88,.25)",borderRadius:14,fontSize:13,fontWeight:800,color:"#30D158",cursor:"pointer"}}
                        onClick={()=>{setRestS(move.rest);setRest(true);}}>
                        ▶ დასვენების ტაიმერი ({move.rest}წმ)
                      </button>
                    )}
                  </div>
                )}

                {/* Instructions */}
                <div style={{padding:"16px 16px 30px"}}>
                  <div className="ds-t" style={{marginBottom:14}}>ინსტრუქცია</div>
                  {[
                    "სწორი პოზიციით დაიწყე — ზურგი სწორი, კისერი ნეიტრალური.",
                    "მოძრაობა ნელი და კონტროლირებული — ნუ ჩქარობ.",
                    "ამოსუნთქვა ძალისხმევის დროს, ჩასუნთქვა — დაბრუნებისას.",
                    "სეტებს შუა დაისვენე — ტაიმერი გამოიყენე.",
                    "ყოველი გამეორება სრულად გამოიყვანე.",
                  ].map((s,i)=>(
                    <div key={i} className="step">
                      <div className="step-n">0{i+1}</div>
                      <div className="step-t">{s}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* ═══════════════════ PROGRESS ═══════════════════ */}
          {tab==="progress" && (
            <div className="fa">
              <div className="pgp">
                <div className="pt" style={{marginBottom:3}}>სავარჯიშო გეგმა</div>
                <div className="ps" style={{marginBottom:20}}>პროგრესის ანგარიში</div>

                {/* Big ring */}
                <div className="pg-ring">
                  <svg width="170" height="170" viewBox="0 0 170 170" style={{display:"block",margin:"0 auto 16px"}}>
                    <circle cx="85" cy="85" r="72" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="12"/>
                    <circle cx="85" cy="85" r="72" fill="none" stroke="url(#rg2)" strokeWidth="12"
                      strokeDasharray={2*Math.PI*72}
                      strokeDashoffset={2*Math.PI*72*(1-pct/100)}
                      strokeLinecap="round" transform="rotate(-90 85 85)"
                      style={{transition:"stroke-dashoffset 1.2s ease"}}/>
                    <defs>
                      <linearGradient id="rg2" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#0A84FF"/>
                        <stop offset="55%" stopColor="#64D2FF"/>
                        <stop offset="100%" stopColor="#30D158"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="pg-big">{pct}%</div>
                  <div className="pg-sub">პროგრამის შესრულება</div>
                  <div style={{display:"flex",justifyContent:"center",gap:20,marginTop:16}}>
                    {[{v:doneC,l:"შეს."},{v:total-doneC,l:"დარჩ."},{v:total,l:"სულ"}].map((s,i)=>(
                      <div key={i} style={{textAlign:"center"}}>
                        <div style={{fontSize:24,fontWeight:900,color:"#fff"}}>{s.v}</div>
                        <div style={{fontSize:10,fontWeight:800,letterSpacing:1,textTransform:"uppercase",color:"rgba(255,255,255,.35)"}}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Week bars */}
                {PROGRAM.map(w=>{
                  const p=wkPct(w.w);
                  return (
                    <div key={w.w} className="wb">
                      <div className="wb-top"><div className="wb-n">{w.name}</div><div className="wb-p">{p}%</div></div>
                      <div className="wb-tr"><div className="wb-f" style={{width:`${p}%`}}/></div>
                    </div>
                  );
                })}

                {/* Weight tracker */}
                <div className="sec-h" style={{marginTop:22}}><div className="sec-t">წონის ჟურნალი ⚖️</div></div>
                <div className="wt-card">
                  {showW ? (
                    <>
                      <div className="wt-row">
                        <input className="wt-input" type="number" placeholder="კგ (მაგ. 63.5)"
                          value={weight} onChange={e=>setWeight(e.target.value)}
                          onKeyDown={e=>e.key==="Enter"&&saveWeight()}/>
                        <button className="wt-btn" onClick={saveWeight}>შენახვა</button>
                        <button style={{padding:"10px",fontSize:14,color:"rgba(255,255,255,.35)",cursor:"pointer"}}
                          onClick={()=>setShowW(false)}>✕</button>
                      </div>
                    </>
                  ) : (
                    <button style={{width:"100%",padding:"12px",background:"rgba(10,132,255,.1)",border:"1px solid rgba(10,132,255,.25)",borderRadius:12,fontSize:14,fontWeight:800,color:"#0A84FF",cursor:"pointer"}}
                      onClick={()=>setShowW(true)}>
                      + დღევანდელი წონის დამატება
                    </button>
                  )}
                  {wLog.length>0 && (
                    <div className="wt-log">
                      {wLog.map((e,i)=>(
                        <div key={i} className="wt-entry">
                          <div className="wt-kg">{e.w} კგ</div>
                          <div className="wt-date">{e.date}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Achievements */}
                <div className="sec-h" style={{marginTop:22}}><div className="sec-t">მიღწევები 🏆</div></div>
                <div className="ag">
                  {[
                    {i:"🏆",l:"პირველი", e:doneC>=1},
                    {i:"🔥",l:"7 ვარ.",  e:doneC>=7},
                    {i:"💪",l:"14 ვარ.", e:doneC>=14},
                    {i:"⭐",l:"28 ვარ.", e:doneC>=28},
                    {i:"🦵",l:"ფეხები",  e:done.has(ALL.findIndex(d=>d.type==="LEGS"))},
                    {i:"💙",l:"ზედა ტ.", e:done.has(ALL.findIndex(d=>d.type==="UPPER"))},
                    {i:"🍑",l:"დუნდ.",   e:done.has(ALL.findIndex(d=>d.type==="GLUTES"))},
                    {i:"🌟",l:"სრ. სხ.", e:done.has(ALL.findIndex(d=>d.type==="FULL"))},
                  ].map((a,i)=>(
                    <div key={i} className={`ach${a.e?" e":""}`}>
                      <div className="ach-i">{a.e?a.i:"🔒"}</div>
                      <div className="ach-l">{a.l}</div>
                    </div>
                  ))}
                </div>

                {/* Nutrition */}
                <div className="sec-h" style={{marginTop:22}}><div className="sec-t">კვების გეგმა 🥗</div></div>
                <div className="rules">
                  {[
                    {i:"🎯",t:<><strong>მიზანი:</strong> წონის კლება</>},
                    {i:"🍽️",t:<><strong>კალორია:</strong> 1400–1600 კკ/დღეს</>},
                    {i:"💧",t:<><strong>წყალი:</strong> 2–2.5 ლ/დღეს</>},
                    {i:"🥩",t:<><strong>ცილა:</strong> 100–120 გ/დღეს</>},
                    {i:"🥦",t:<><strong>ბოსტნეული:</strong> ყოველ ჭამასთან</>},
                  ].map((r,i)=>(
                    <div key={i} className="rule">
                      <div className="rule-i">{r.i}</div>
                      <div className="rule-t">{r.t}</div>
                    </div>
                  ))}
                </div>

                {/* Reset */}
                <div style={{marginTop:20,textAlign:"center"}}>
                  <button
                    style={{background:"rgba(255,59,48,.1)",border:"1px solid rgba(255,59,48,.25)",borderRadius:12,padding:"10px 20px",fontSize:13,fontWeight:800,color:"#FF3B30",cursor:"pointer"}}
                    onClick={()=>{if(window.confirm("ყველა პროგრესი წაიშლება?")){setDone(new Set());localStorage.removeItem("done");}}}>
                    🗑 პროგრესის გასუფთავება
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>{/* end .scr */}

        {/* ═══ BOTTOM NAV ═══ */}
        {tab!=="detail" && tab!=="move" && (
          <div className="nav">
            <div className="nav-in">
              {[
                {id:"home",  l:"მთ.",  svg:<><path d="M3 12L12 3L21 12V20a1 1 0 01-1 1H15v-5H9v5H4a1 1 0 01-1-1V12z" strokeLinecap="round" strokeLinejoin="round"/></>},
                {id:"plan",  l:"გეგ.", svg:<><rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round"/></>},
                {id:"progress",l:"შედ.",svg:<><path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round"/></>},
              ].map(it=>(
                <div key={it.id} className={`ni${tab===it.id?" on":""}`} onClick={()=>setTab(it.id)}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">{it.svg}</svg>
                  <span>{it.l}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
