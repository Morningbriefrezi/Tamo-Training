import { useState } from "react";

/* ─── YouTube IDs from the training plan ─── */
const YT = {
  squat:        "aPYCiuiB4PA",
  legPress:     "IZxyjW7MPJQ",
  lunges:       "QOVaHwm-Q6U",
  legCurl:      "1Tq3QdYUuHs",
  treadmill:    "ZGTP-O1iYS4",
  latPulldown:  "CAwf7n6Luuc",
  shoulderPress:"B-aVuyhvLHU",
  seatedRow:    "GZbfZ033f74",
  bicepsCurl:   "ykJmrZ5v0Oo",
  tricepsPush:  "2-LAMcpzODU",
  elliptical:   "j8zGSB43fAI",
  plank:        "pSHjTRCQxIw",
  russianTwist: "wkD8rjkodUI",
  legRaises:    "l4kQd9eWclE",
  hipThrust:    "LM8XHLYJoYs",
  bulgarianSplit:"2C-uNgKwPLE",
  gluteKickback:"SJ1Xuz9D-ZQ",
  legExtension: "YyvSfVjQeL0",
  deadlift:     "ytGaGIn3SjE",
  pushUps:      "IODxDxX7oi4",
  dbSquat:      "MeIiIdhvXT4",
  mountainClimbers:"nmwgirgXLYM",
};

const TYPES = {
  LEGS:   { label:"ფეხები",  color:"#6C8EF5", bg:"rgba(108,142,245,.15)", icon:"🦵", grad:"135deg,#6C8EF5,#3D5BD9" },
  UPPER:  { label:"ზედა ტანი", color:"#4ECDC4", bg:"rgba(78,205,196,.15)", icon:"💪", grad:"135deg,#4ECDC4,#1A9E96" },
  CARDIO: { label:"კარდიო",  color:"#FF6B6B", bg:"rgba(255,107,107,.15)", icon:"🏃", grad:"135deg,#FF6B6B,#CC3333" },
  CORE:   { label:"მუცელი",  color:"#FFD93D", bg:"rgba(255,217,61,.15)",  icon:"🔥", grad:"135deg,#FFD93D,#CC9E00" },
  GLUTES: { label:"დუნდულები", color:"#C77DFF", bg:"rgba(199,125,255,.15)", icon:"✨", grad:"135deg,#C77DFF,#9333EA" },
  FULL:   { label:"სრული სხეული", color:"#52FFA8", bg:"rgba(82,255,168,.15)", icon:"⭐", grad:"135deg,#52FFA8,#00C853" },
  REST:   { label:"დასვენება", color:"#555570", bg:"rgba(85,85,112,.1)",   icon:"😴", grad:"135deg,#555570,#33334A" },
  LIGHT:  { label:"მსუბუქი",  color:"#88BBFF", bg:"rgba(136,187,255,.15)", icon:"🚶", grad:"135deg,#88BBFF,#4488DD" },
};

/* Weekly workout plan based on the document */
const PROGRAM = [
  {
    w: 1, name: "კვირა 1", days: [
      {
        d: 1, geo: "ორშ", rest: false, label: "ფეხები + კარდიო", type: "LEGS", min: 70, kcal: 380,
        vid: YT.squat,
        equip: ["ბარბელი / სკამი", "ლეგ პრეს მანქანა", "ლეგ კერლ მანქანა", "Treadmill"],
        moves: [
          { n: "Squat", s: 3, r: "12 გამ.", icon: "🦵", vid: YT.squat },
          { n: "Leg Press", s: 3, r: "12 გამ.", icon: "🦵", vid: YT.legPress },
          { n: "Walking Lunges", s: 3, r: "10 × ფეხ.", icon: "🦵", vid: YT.lunges },
          { n: "Leg Curl", s: 3, r: "12 გამ.", icon: "🦵", vid: YT.legCurl },
          { n: "Treadmill კარდიო", s: 1, r: "20 წუთი", icon: "🏃", vid: YT.treadmill },
        ]
      },
      {
        d: 2, geo: "სამშ", rest: false, label: "ზედა ტანი", type: "UPPER", min: 65, kcal: 300,
        vid: YT.latPulldown,
        equip: ["Lat Pulldown მანქ.", "სავარჯ. სკამი", "Seated Row მანქ.", "Dumbbells", "ველოსიპედი"],
        moves: [
          { n: "Lat Pulldown", s: 3, r: "12 გამ.", icon: "💪", vid: YT.latPulldown },
          { n: "Dumbbell Shoulder Press", s: 3, r: "12 გამ.", icon: "💪", vid: YT.shoulderPress },
          { n: "Seated Row", s: 3, r: "12 გამ.", icon: "💪", vid: YT.seatedRow },
          { n: "Biceps Curl", s: 3, r: "12 გამ.", icon: "💪", vid: YT.bicepsCurl },
          { n: "Triceps Pushdown", s: 3, r: "12 გამ.", icon: "💪", vid: YT.tricepsPush },
          { n: "ველოსიპედი კარდიო", s: 1, r: "15 წუთი", icon: "🏃", vid: YT.treadmill },
        ]
      },
      {
        d: 3, geo: "ოთხ", rest: false, label: "კარდიო + მუცელი", type: "CORE", min: 60, kcal: 260,
        vid: YT.elliptical,
        equip: ["Elliptical / Treadmill", "ვარჯ. ხალიჩა"],
        moves: [
          { n: "Elliptical / Treadmill", s: 1, r: "30 წუთი", icon: "🏃", vid: YT.elliptical },
          { n: "Plank", s: 3, r: "30–45 წმ.", icon: "🔥", vid: YT.plank },
          { n: "Russian Twist", s: 3, r: "20 გამ.", icon: "🔥", vid: YT.russianTwist },
          { n: "Leg Raises", s: 3, r: "15 გამ.", icon: "🔥", vid: YT.legRaises },
        ]
      },
      {
        d: 4, geo: "ხუთ", rest: false, label: "დუნდულები + ფეხები", type: "GLUTES", min: 70, kcal: 360,
        vid: YT.hipThrust,
        equip: ["Hip Thrust სკამი", "ბარბელი", "Leg Extension მანქ.", "Stairmaster"],
        moves: [
          { n: "Hip Thrust", s: 4, r: "12 გამ.", icon: "✨", vid: YT.hipThrust },
          { n: "Bulgarian Split Squat", s: 3, r: "10 გამ.", icon: "🦵", vid: YT.bulgarianSplit },
          { n: "Glute Kickback", s: 3, r: "12 გამ.", icon: "✨", vid: YT.gluteKickback },
          { n: "Leg Extension", s: 3, r: "12 გამ.", icon: "🦵", vid: YT.legExtension },
          { n: "Stairmaster კარდიო", s: 1, r: "15 წუთი", icon: "🏃", vid: YT.treadmill },
        ]
      },
      {
        d: 5, geo: "პარ", rest: false, label: "მთლიანი სხეული", type: "FULL", min: 70, kcal: 400,
        vid: YT.deadlift,
        equip: ["ბარბელი", "Dumbbells", "ვარჯ. ხალიჩა", "Bike / Treadmill"],
        moves: [
          { n: "Deadlift", s: 3, r: "10 გამ.", icon: "⭐", vid: YT.deadlift },
          { n: "Push Ups", s: 3, r: "10 გამ.", icon: "💪", vid: YT.pushUps },
          { n: "Dumbbell Squat", s: 3, r: "12 გამ.", icon: "🦵", vid: YT.dbSquat },
          { n: "Mountain Climbers", s: 3, r: "30 წმ.", icon: "🔥", vid: YT.mountainClimbers },
          { n: "Bike / Treadmill", s: 1, r: "20 წუთი", icon: "🏃", vid: YT.treadmill },
        ]
      },
      {
        d: 6, geo: "შაბ", rest: false, label: "მსუბუქი კარდიო", type: "LIGHT", min: 50, kcal: 180,
        vid: YT.treadmill,
        equip: ["კომფ. ფეხსაცმელი"],
        moves: [
          { n: "სწრაფი სიარული", s: 1, r: "40–60 წუთი", icon: "🚶", vid: YT.treadmill },
          { n: "Stretching", s: 1, r: "10 წუთი", icon: "🤸", vid: YT.plank },
        ]
      },
      { d: 7, geo: "კვი", rest: true, label: "დასვენება", type: "REST" },
    ]
  },
];

/* Repeat week structure for 4 weeks */
const FULL_PROGRAM = [
  { ...PROGRAM[0], w: 1, name: "კვირა 1" },
  { ...PROGRAM[0], w: 2, name: "კვირა 2", days: PROGRAM[0].days.map(d => ({ ...d, d: d.d + 7 })) },
  { ...PROGRAM[0], w: 3, name: "კვირა 3", days: PROGRAM[0].days.map(d => ({ ...d, d: d.d + 14 })) },
  { ...PROGRAM[0], w: 4, name: "კვირა 4", days: PROGRAM[0].days.map(d => ({ ...d, d: d.d + 21 })) },
];

const ALL = FULL_PROGRAM.flatMap(w => w.days);

function VideoCard({ vid }) {
  const thumb = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
  const link = `https://www.youtube.com/watch?v=${vid}`;
  const [ok, setOk] = useState(false);
  return (
    <a href={link} target="_blank" rel="noreferrer"
      style={{
        display: "block", borderRadius: 16, overflow: "hidden",
        position: "relative", aspectRatio: "16/9",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,.12)", cursor: "pointer",
        backdropFilter: "blur(12px)", textDecoration: "none"
      }}>
      <img src={thumb} alt="ვიდეო" onLoad={() => setOk(true)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: ok ? "block" : "none" }} />
      {!ok && (
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(255,255,255,0.04)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{ fontSize: 36 }}>🎬</div>
        </div>
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,.6) 0%,transparent 55%)" }} />
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: 52, height: 52, borderRadius: "50%",
        background: "rgba(255,255,255,.18)", backdropFilter: "blur(10px)",
        border: "1.5px solid rgba(255,255,255,.4)",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <div style={{ width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderLeft: "15px solid #fff", marginLeft: 3 }} />
      </div>
      <div style={{ position: "absolute", bottom: 12, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "rgba(255,0,0,.85)", borderRadius: 4, padding: "3px 8px", display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{ width: 0, height: 0, borderTop: "4px solid transparent", borderBottom: "4px solid transparent", borderLeft: "7px solid #fff" }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: "#fff" }}>YouTube</span>
        </div>
        <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,.75)" }}>ვიდეოს ნახვა →</span>
      </div>
    </a>
  );
}

export default function TAMO() {
  const [tab, setTab] = useState("home");
  const [selDay, setSelDay] = useState(null);
  const [selMov, setSelMov] = useState(null);
  const [prevTab, setPrevTab] = useState("plan");
  const [done, setDone] = useState(new Set());

  const day = selDay !== null ? ALL[selDay] : null;
  const move = selMov !== null && day && day.moves ? day.moves[selMov] : null;
  const isD = i => done.has(i);
  const tog = i => setDone(p => { const s = new Set(p); s.has(i) ? s.delete(i) : s.add(i); return s; });

  const totalW = ALL.filter(d => !d.rest).length;
  const doneC = done.size;
  const pct = totalW ? Math.round(doneC / totalW * 100) : 0;

  const openDay = (i, from) => { setSelDay(i); setPrevTab(from); setTab("detail"); };

  const weekPct = n => {
    const wd = FULL_PROGRAM[n - 1].days;
    const si = ALL.findIndex(d => d === wd[0]);
    const ww = wd.filter(d => !d.rest).length;
    const done2 = wd.filter((d, i) => !d.rest && isD(si + i)).length;
    return ww ? Math.round(done2 / ww * 100) : 0;
  };

  const T = type => TYPES[type] || TYPES.FULL;

  const days = ["ორშ", "სამშ", "ოთხ", "ხუთ", "პარ", "შაბ", "კვი"];
  const todayIdx = new Date().getDay();
  const geoToday = days[todayIdx === 0 ? 6 : todayIdx - 1];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html,body{
          background: linear-gradient(135deg, #0a0f1e 0%, #0d1b35 40%, #0a1628 70%, #0e0f1e 100%);
          min-height:100vh;
          color:#E8EDF8;
          font-family:'Outfit',sans-serif;
          -webkit-font-smoothing:antialiased;
        }
        ::-webkit-scrollbar{display:none;}
        button{font-family:'Outfit',sans-serif;cursor:pointer;border:none;outline:none;background:none;color:inherit;}
        a{text-decoration:none;color:inherit;}

        .app{
          max-width:420px;margin:0 auto;min-height:100vh;
          display:flex;flex-direction:column;position:relative;
          background: linear-gradient(160deg, rgba(30,50,100,0.18) 0%, rgba(10,20,50,0.12) 100%);
        }
        .screen{flex:1;overflow-y:auto;padding-bottom:90px;}

        /* Glass utility */
        .glass{
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.12);
        }
        .glass-dark{
          background: rgba(10,15,35,0.55);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255,255,255,0.09);
        }

        /* ─ NAV ─ */
        .nav{
          position:fixed;bottom:0;left:50%;transform:translateX(-50%);
          width:100%;max-width:420px;
          padding:0 20px 20px;
          z-index:200;
          background: linear-gradient(to top, rgba(10,15,35,0.95) 60%, transparent);
          pointer-events:none;
        }
        .nav-inner{
          display:flex;align-items:center;gap:4px;
          background: rgba(20,30,60,0.75);
          border:1px solid rgba(255,255,255,0.13);
          border-radius:20px;padding:6px;
          backdrop-filter:blur(30px);
          -webkit-backdrop-filter:blur(30px);
          width:100%;
          pointer-events:all;
          box-shadow: 0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1);
        }
        .nitem{
          flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;
          padding:9px 4px;border-radius:14px;cursor:pointer;transition:all .25s;
        }
        .nitem.on{
          background: rgba(255,255,255,0.1);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.15);
        }
        .nitem svg{width:20px;height:20px;stroke-width:2;transition:stroke .25s;}
        .nitem.on svg{stroke:#88CCFF;}
        .nitem:not(.on) svg{stroke:rgba(255,255,255,0.3);}
        .nitem span{font-size:9px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;transition:color .25s;}
        .nitem.on span{color:#88CCFF;}
        .nitem:not(.on) span{color:rgba(255,255,255,0.3);}

        /* ─ HOME ─ */
        .hero-block{
          margin:20px 16px 0;
          border-radius:24px;overflow:hidden;position:relative;
          background: linear-gradient(135deg, rgba(40,80,160,0.5) 0%, rgba(20,50,120,0.4) 100%);
          border:1px solid rgba(255,255,255,0.15);
          backdrop-filter:blur(20px);
          box-shadow: 0 8px 40px rgba(0,0,30,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
        }
        .hero-inner{padding:26px 22px 24px;}
        .hero-date{font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.45);margin-bottom:12px;}
        .hero-greeting{font-size:13px;font-weight:500;color:rgba(255,255,255,0.5);margin-bottom:4px;}
        .hero-name{font-family:'Space Grotesk',sans-serif;font-size:30px;font-weight:700;color:#fff;line-height:1.05;}
        .hero-name em{
          font-style:normal;
          background: linear-gradient(90deg,#52D8FF,#88AAFF);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .hero-stats-row{display:flex;gap:8px;margin-top:18px;}
        .hsr-item{
          flex:1;
          background:rgba(255,255,255,0.07);
          border-radius:14px;padding:12px 8px;text-align:center;
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(10px);
        }
        .hsr-v{font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:700;color:#fff;line-height:1;}
        .hsr-l{font-size:9px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:rgba(255,255,255,0.35);margin-top:3px;}
        .hsr-item.accent .hsr-v{color:#52D8FF;}

        /* progress bar */
        .prog-block{
          margin:12px 16px 0;
          background:rgba(255,255,255,0.05);
          border-radius:16px;padding:14px 16px;
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(16px);
        }
        .pb-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}
        .pb-label{font-size:13px;font-weight:600;color:#E8EDF8;}
        .pb-pct{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:700;color:#52D8FF;}
        .pb-track{height:5px;background:rgba(255,255,255,0.08);border-radius:3px;overflow:hidden;}
        .pb-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,#52D8FF,#88AAFF);transition:width .8s cubic-bezier(.4,0,.2,1);}

        /* section */
        .section{padding:0 16px;margin-top:22px;}
        .section-title{font-size:15px;font-weight:700;color:#E8EDF8;margin-bottom:12px;}

        /* today card */
        .today-card{
          border-radius:18px;overflow:hidden;position:relative;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.12);
          backdrop-filter:blur(20px);
          cursor:pointer;
          transition:all .2s;
        }
        .today-card:hover{border-color:rgba(100,180,255,0.35);background:rgba(255,255,255,0.08);}
        .tc-band{height:5px;background:linear-gradient(90deg,#52D8FF,#88AAFF);}
        .tc-body{padding:16px;}
        .tc-label{font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:6px;}
        .tc-name{font-size:16px;font-weight:700;color:#fff;margin-bottom:10px;}
        .tc-meta{display:flex;gap:10px;}
        .tc-chip{font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.65);border:1px solid rgba(255,255,255,0.1);}

        /* week scroll */
        .week-scroll{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;}
        .wkcard{
          flex-shrink:0;width:100px;border-radius:16px;overflow:hidden;position:relative;cursor:pointer;
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(16px);
          transition:all .2s;
        }
        .wkcard:hover{border-color:rgba(100,180,255,0.35);background:rgba(255,255,255,0.1);}
        .wkc-top{height:72px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;}
        .wkc-body{padding:8px 10px 10px;}
        .wkc-n{font-size:11px;font-weight:700;color:#fff;}
        .wkc-p{font-size:10px;font-weight:600;color:#52D8FF;margin-top:1px;}
        .wkc-bar{height:2px;background:rgba(255,255,255,0.1);border-radius:1px;margin-top:6px;overflow:hidden;}
        .wkc-bf{height:100%;background:linear-gradient(90deg,#52D8FF,#88AAFF);}

        /* recent items */
        .recent-item{
          display:flex;align-items:center;gap:12px;
          background:rgba(255,255,255,0.05);
          border-radius:16px;padding:13px;margin-bottom:8px;
          border:1px solid rgba(255,255,255,0.09);
          cursor:pointer;transition:all .18s;
          backdrop-filter:blur(16px);
        }
        .recent-item:hover{border-color:rgba(100,180,255,0.25);background:rgba(255,255,255,0.08);}
        .ri-icon{width:46px;height:46px;border-radius:12px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1.3rem;}
        .ri-body{flex:1;}
        .ri-name{font-size:14px;font-weight:600;color:#E8EDF8;}
        .ri-meta{display:flex;align-items:center;gap:6px;margin-top:3px;}
        .ri-m{font-size:11px;font-weight:500;color:rgba(255,255,255,0.35);}
        .ri-tag{font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;letter-spacing:.3px;}
        .ri-arr{font-size:16px;color:rgba(255,255,255,0.2);}
        .ri-done{color:#52D8FF;font-size:18px;font-weight:700;}

        /* ─ PLAN ─ */
        .plan-header{padding:50px 16px 0;}
        .plan-title{font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:700;color:#E8EDF8;margin-bottom:2px;}
        .plan-sub{font-size:11px;font-weight:600;letter-spacing:0.5px;color:rgba(255,255,255,0.3);text-transform:uppercase;}

        .week-group{margin-top:20px;}
        .wg-header{display:flex;justify-content:space-between;align-items:center;padding:0 16px 10px;}
        .wg-n{font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:700;color:#E8EDF8;}
        .wg-pct{font-size:12px;font-weight:700;color:#52D8FF;}

        .day-item{
          display:flex;align-items:center;margin:0 16px 8px;
          border-radius:16px;overflow:hidden;
          border:1px solid rgba(255,255,255,0.08);
          background:rgba(255,255,255,0.04);
          backdrop-filter:blur(16px);
          cursor:pointer;transition:all .18s;
        }
        .day-item:hover:not(.day-rest){border-color:rgba(100,180,255,0.25);background:rgba(255,255,255,0.08);}
        .day-rest{opacity:0.3;cursor:default;}
        .day-done{border-color:rgba(82,216,255,0.3);background:rgba(82,216,255,0.04);}
        .di-thumb{width:68px;height:68px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1.6rem;}
        .di-body{flex:1;padding:0 10px;}
        .di-top{display:flex;align-items:center;gap:6px;margin-bottom:2px;}
        .di-day{font-size:10px;font-weight:700;color:rgba(255,255,255,0.25);letter-spacing:.5px;}
        .di-pill{font-size:9px;font-weight:700;padding:2px 7px;border-radius:5px;letter-spacing:.3px;}
        .di-name{font-size:13px;font-weight:600;color:#E8EDF8;}
        .di-meta{display:flex;gap:8px;margin-top:3px;}
        .di-mi{font-size:10px;font-weight:500;color:rgba(255,255,255,0.3);}
        .di-right{padding:0 14px;display:flex;flex-direction:column;align-items:center;gap:7px;}
        .chk{width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.2);
          display:flex;align-items:center;justify-content:center;
          font-size:10px;font-weight:900;transition:all .2s;}
        .chk.on{background:linear-gradient(135deg,#52D8FF,#88AAFF);border-color:transparent;color:#0a0f1e;}
        .di-arr{font-size:16px;color:rgba(255,255,255,0.18);}

        /* ─ DETAIL ─ */
        .fu{flex:1;overflow-y:auto;}
        .det-hero{
          height:220px;position:relative;overflow:hidden;
          display:flex;align-items:center;justify-content:center;font-size:5.5rem;flex-shrink:0;
        }
        .det-hero-g{
          position:absolute;inset:0;
          background:linear-gradient(to bottom,rgba(10,15,35,0.2) 0%,rgba(10,15,35,0.95) 100%);
          pointer-events:none;
        }
        .back{
          position:absolute;top:48px;left:16px;
          width:36px;height:36px;border-radius:50%;
          background:rgba(10,15,35,0.6);backdrop-filter:blur(12px);
          border:1px solid rgba(255,255,255,0.15);
          display:flex;align-items:center;justify-content:center;
          font-size:16px;color:#E8EDF8;z-index:30;cursor:pointer;transition:all .15s;
        }
        .back:hover{background:rgba(10,15,35,0.9);}

        .det-info{padding:0 16px 16px;}
        .det-tag-row{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
        .det-dot{width:6px;height:6px;border-radius:50%;}
        .det-tag{font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;}
        .det-title{font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:700;color:#E8EDF8;line-height:1.1;margin-bottom:14px;}
        .det-stats{display:flex;gap:8px;}
        .ds-cell{
          flex:1;
          background:rgba(255,255,255,0.06);
          border-radius:12px;padding:12px 8px;text-align:center;
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(12px);
        }
        .ds-v{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:700;color:#E8EDF8;}
        .ds-l{font-size:9px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,0.3);margin-top:2px;}

        .det-sec{padding:0 16px;margin-bottom:18px;}
        .det-sec-t{
          font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;
          color:rgba(255,255,255,0.3);margin-bottom:10px;
          display:flex;align-items:center;gap:8px;
        }
        .det-sec-t::after{content:'';flex:1;height:1px;background:rgba(255,255,255,0.07);}

        .equip-row{
          display:flex;gap:12px;align-items:flex-start;
          background:rgba(255,255,255,0.05);
          border-radius:14px;padding:14px;
          border:1px solid rgba(255,255,255,0.09);
          backdrop-filter:blur(12px);
        }
        .eq-icon{width:52px;height:52px;border-radius:12px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex-shrink:0;}
        .eq-items{display:flex;flex-direction:column;gap:6px;}
        .eq-item{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:rgba(255,255,255,0.65);}
        .eq-dot{width:4px;height:4px;border-radius:50%;background:#52D8FF;flex-shrink:0;}

        .move-list{display:flex;flex-direction:column;gap:6px;}
        .move-item{
          display:flex;align-items:center;
          background:rgba(255,255,255,0.04);
          border-radius:14px;overflow:hidden;
          border:1px solid rgba(255,255,255,0.08);
          cursor:pointer;transition:all .18s;
          backdrop-filter:blur(12px);
        }
        .move-item:hover{border-color:rgba(100,180,255,0.25);background:rgba(255,255,255,0.08);}
        .mi-icon{width:64px;height:64px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1.6rem;}
        .mi-body{flex:1;padding:0 10px;}
        .mi-name{font-size:13px;font-weight:600;color:#E8EDF8;}
        .mi-tags{display:flex;gap:6px;margin-top:4px;}
        .mi-tag{font-size:9px;font-weight:600;padding:2px 8px;background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.5);border-radius:5px;border:1px solid rgba(255,255,255,0.08);}
        .mi-arr{padding-right:14px;font-size:16px;color:rgba(255,255,255,0.2);}

        .done-btn{
          margin:8px 16px 28px;width:calc(100% - 32px);padding:15px;border-radius:14px;
          font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:700;letter-spacing:.5px;
          transition:all .2s;
        }
        .done-btn.todo{
          background:linear-gradient(135deg,#52D8FF,#88AAFF);color:#080c1a;
          box-shadow: 0 4px 20px rgba(82,216,255,0.3);
        }
        .done-btn.todo:hover{opacity:.9;transform:translateY(-1px);box-shadow:0 6px 28px rgba(82,216,255,0.4);}
        .done-btn.done2{
          background:rgba(255,255,255,0.06);color:#52D8FF;
          border:1px solid rgba(82,216,255,0.25);
          backdrop-filter:blur(10px);
        }

        /* ─ MOVE DETAIL ─ */
        .mv-hero{
          height:220px;position:relative;overflow:hidden;
          display:flex;align-items:center;justify-content:center;font-size:6rem;flex-shrink:0;
        }
        .mv-hero-g{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,rgba(10,15,35,0.98) 100%);pointer-events:none;}
        .mv-info{padding:0 16px 20px;}
        .mv-name{font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:700;color:#E8EDF8;line-height:1.1;margin-bottom:14px;}
        .mv-nums{
          display:flex;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.1);
          border-radius:14px;overflow:hidden;
          backdrop-filter:blur(12px);
        }
        .mn-cell{flex:1;padding:14px 8px;text-align:center;border-right:1px solid rgba(255,255,255,0.08);}
        .mn-cell:last-child{border-right:none;}
        .mn-v{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:700;color:#E8EDF8;}
        .mn-l{font-size:9px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,0.3);margin-top:3px;}

        .steps{padding:0 16px 24px;}
        .step{display:flex;gap:14px;align-items:flex-start;margin-bottom:14px;}
        .step-n{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:700;color:rgba(82,216,255,0.4);flex-shrink:0;min-width:32px;}
        .step-t{font-size:13px;font-weight:500;color:rgba(255,255,255,0.65);line-height:1.5;}

        /* ─ PROGRESS ─ */
        .prog-page{padding:50px 16px 24px;}
        .ring-center{display:flex;justify-content:center;margin:24px 0;}
        .ring-rel{position:relative;display:flex;align-items:center;justify-content:center;}
        .ring-in{position:absolute;text-align:center;}
        .rip{font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;color:#52D8FF;}
        .ril{font-size:10px;font-weight:600;color:rgba(255,255,255,0.35);text-transform:uppercase;letter-spacing:1px;}
        .wk-grid{display:flex;flex-direction:column;gap:10px;}
        .wk-gi{
          background:rgba(255,255,255,0.05);
          border-radius:14px;padding:14px 16px;
          border:1px solid rgba(255,255,255,0.09);
          backdrop-filter:blur(12px);
        }
        .wkgi-l{font-size:13px;font-weight:600;color:#E8EDF8;margin-bottom:8px;}
        .wkgi-bw{height:4px;background:rgba(255,255,255,0.08);border-radius:2px;overflow:hidden;flex:1;}
        .wkgi-bf{height:100%;background:linear-gradient(90deg,#52D8FF,#88AAFF);border-radius:2px;transition:width .6s ease;}
        .wkgi-row{display:flex;align-items:center;gap:10px;}
        .wkgi-p{font-size:12px;font-weight:700;color:#52D8FF;min-width:36px;text-align:right;}

        /* rules block */
        .rules-block{
          margin:0 16px;
          background:rgba(255,255,255,0.04);
          border-radius:16px;padding:16px;
          border:1px solid rgba(255,255,255,0.09);
          backdrop-filter:blur(12px);
        }
        .rule-item{display:flex;gap:12px;align-items:flex-start;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);}
        .rule-item:last-child{border-bottom:none;}
        .rule-num{font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:700;color:#52D8FF;min-width:24px;}
        .rule-text{font-size:12px;font-weight:500;color:rgba(255,255,255,0.6);line-height:1.5;}
      `}</style>

      <div className="app">
        <div className="screen">

          {/* ══ HOME ══ */}
          {tab === "home" && (
            <>
              <div className="hero-block">
                <div className="hero-inner">
                  <div className="hero-date">{new Date().toLocaleDateString('ka-GE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
                  <div className="hero-greeting">გამარჯობა,</div>
                  <div className="hero-name">შენი <em>სავარჯიშო</em> გეგმა</div>
                  <div className="hero-stats-row">
                    <div className="hsr-item">
                      <div className="hsr-v">{doneC}</div>
                      <div className="hsr-l">შეს. ვარ.</div>
                    </div>
                    <div className="hsr-item accent">
                      <div className="hsr-v">{totalW - doneC}</div>
                      <div className="hsr-l">დარჩ.</div>
                    </div>
                    <div className="hsr-item">
                      <div className="hsr-v">4</div>
                      <div className="hsr-l">კვირა</div>
                    </div>
                    <div className="hsr-item">
                      <div className="hsr-v">28</div>
                      <div className="hsr-l">დღე</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="prog-block">
                <div className="pb-row">
                  <div className="pb-label">საერთო პროგრესი</div>
                  <div className="pb-pct">{pct}%</div>
                </div>
                <div className="pb-track">
                  <div className="pb-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>

              {/* Today's workout */}
              <div className="section">
                <div className="section-title">დღევანდელი ვარჯიში</div>
                {(() => {
                  const td = ALL.find(d => d.geo === geoToday && FULL_PROGRAM[0].days.includes(ALL.find(x => x === d)));
                  const todayDay = FULL_PROGRAM[0].days.find(d => d.geo === geoToday);
                  const todayIdx2 = ALL.indexOf(todayDay);
                  if (!todayDay || todayDay.rest) {
                    return (
                      <div className="today-card" style={{ cursor: "default" }}>
                        <div className="tc-band" style={{ background: "rgba(255,255,255,0.15)" }} />
                        <div className="tc-body">
                          <div className="tc-label">დღეს</div>
                          <div className="tc-name">😴 დასვენების დღე</div>
                          <div className="tc-meta"><div className="tc-chip">გჭირდება დასვენება!</div></div>
                        </div>
                      </div>
                    );
                  }
                  const tp = T(todayDay.type);
                  return (
                    <div className="today-card" onClick={() => openDay(todayIdx2, "home")}>
                      <div className="tc-band" style={{ background: `linear-gradient(90deg,${tp.color},${tp.color}88)` }} />
                      <div className="tc-body">
                        <div className="tc-label" style={{ color: tp.color }}>{tp.label}</div>
                        <div className="tc-name">{todayDay.label}</div>
                        <div className="tc-meta">
                          <div className="tc-chip">⏱ {todayDay.min} წთ</div>
                          <div className="tc-chip">🔥 {todayDay.kcal} კკალ</div>
                          <div className="tc-chip">{todayDay.moves?.length} სავარჯ.</div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Week overview */}
              <div className="section">
                <div className="section-title">კვირები</div>
                <div className="week-scroll">
                  {FULL_PROGRAM.map(w => {
                    const p = weekPct(w.w);
                    const activeTypes = w.days.filter(d => !d.rest && d.type);
                    const mainIcon = activeTypes.length ? T(activeTypes[0].type).icon : "💪";
                    return (
                      <div key={w.w} className="wkcard" onClick={() => setTab("plan")}>
                        <div className="wkc-top">{mainIcon}</div>
                        <div className="wkc-body">
                          <div className="wkc-n">{w.name}</div>
                          <div className="wkc-p">{p}%</div>
                          <div className="wkc-bar"><div className="wkc-bf" style={{ width: `${p}%` }} /></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming */}
              <div className="section">
                <div className="section-title">ამ კვირის ვარჯიშები</div>
                {FULL_PROGRAM[0].days.filter(d => !d.rest).map((d) => {
                  const gi = ALL.indexOf(d);
                  const tp = T(d.type);
                  return (
                    <div key={d.d} className="recent-item" onClick={() => openDay(gi, "home")}>
                      <div className="ri-icon" style={{ background: `linear-gradient(135deg,${tp.grad})` }}>
                        {tp.icon}
                      </div>
                      <div className="ri-body">
                        <div className="ri-name">{d.label}</div>
                        <div className="ri-meta">
                          <span className="ri-m">{d.geo} · {d.min} წთ · {d.kcal} კკალ</span>
                          <span className="ri-tag" style={{ background: tp.bg, color: tp.color }}>{tp.label}</span>
                        </div>
                      </div>
                      {isD(gi) ? <div className="ri-done">✓</div> : <div className="ri-arr">›</div>}
                    </div>
                  );
                })}
              </div>

              {/* Rules */}
              <div className="section" style={{ marginBottom: 8 }}>
                <div className="section-title">მნიშვნელოვანი წესები</div>
                <div className="rules-block">
                  {[
                    { num: "1", text: "წონა: ბოლო 2 გამეორება ძნელად შესრულდეს — ასე ვიზრდებით." },
                    { num: "2", text: "კარდიო: კვირაში მინიმუმ 120–150 წუთი." },
                    { num: "3", text: "კალორიები: მიზანი 55 კგ → 1400–1600 კკალ/დღეში." },
                    { num: "4", text: "პროგრესი: ყოველ კვირა გაზარდე წონა ან გამეორებები." },
                  ].map(r => (
                    <div key={r.num} className="rule-item">
                      <div className="rule-num">{r.num}</div>
                      <div className="rule-text">{r.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ PLAN ══ */}
          {tab === "plan" && (
            <>
              <div className="plan-header">
                <div className="plan-title">1 თვიანი გეგმა</div>
                <div className="plan-sub">სავარჯიშო პროგრამა · დარბაზი</div>
              </div>

              {FULL_PROGRAM.map(w => (
                <div key={w.w} className="week-group">
                  <div className="wg-header">
                    <div className="wg-n">{w.name}</div>
                    <div className="wg-pct">{weekPct(w.w)}%</div>
                  </div>
                  {w.days.map((d, di) => {
                    const gi = ALL.indexOf(d);
                    const tp = T(d.type || "REST");
                    return (
                      <div key={d.d}
                        className={`day-item${d.rest ? " day-rest" : ""}${isD(gi) ? " day-done" : ""}`}
                        onClick={() => !d.rest && openDay(gi, "plan")}>
                        <div className="di-thumb"
                          style={d.rest ? {} : { background: `linear-gradient(135deg,${tp.grad})` }}>
                          {tp.icon}
                        </div>
                        <div className="di-body">
                          <div className="di-top">
                            <div className="di-day">{d.geo}</div>
                            {!d.rest && (
                              <div className="di-pill" style={{ background: tp.bg, color: tp.color }}>{tp.label}</div>
                            )}
                          </div>
                          <div className="di-name">{d.label}</div>
                          {!d.rest && (
                            <div className="di-meta">
                              <div className="di-mi">⏱ {d.min} წთ</div>
                              <div className="di-mi">🔥 {d.kcal} კკალ</div>
                            </div>
                          )}
                        </div>
                        {!d.rest && (
                          <div className="di-right">
                            <div className={`chk${isD(gi) ? " on" : ""}`}>{isD(gi) ? "✓" : ""}</div>
                            <div className="di-arr">›</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </>
          )}

          {/* ══ DETAIL ══ */}
          {tab === "detail" && day && (() => {
            const tp = T(day.type || "REST");
            return (
              <div className="fu">
                <div className="det-hero" style={{ background: `linear-gradient(135deg,${tp.grad})` }}>
                  <span style={{ position: "relative", zIndex: 2, filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.5))" }}>{tp.icon}</span>
                  <div className="det-hero-g" />
                  <button className="back" onClick={() => setTab(prevTab)}>←</button>
                </div>

                <div className="det-info">
                  <div className="det-tag-row">
                    <div className="det-dot" style={{ background: tp.color }} />
                    <div className="det-tag" style={{ color: tp.color }}>{tp.label}</div>
                  </div>
                  <div className="det-title">{day.label}</div>
                  <div className="det-stats">
                    <div className="ds-cell"><div className="ds-v">{day.min}</div><div className="ds-l">წუთი</div></div>
                    <div className="ds-cell"><div className="ds-v">{day.kcal}</div><div className="ds-l">კკალ</div></div>
                    <div className="ds-cell"><div className="ds-v">{day.moves?.length || 0}</div><div className="ds-l">სავარ.</div></div>
                  </div>
                </div>

                {day.vid && (
                  <div className="det-sec">
                    <div className="det-sec-t">ვიდეო გზამკვლევი</div>
                    <VideoCard vid={day.vid} />
                  </div>
                )}

                {day.equip && (
                  <div className="det-sec">
                    <div className="det-sec-t">საჭირო მოწყობილობა</div>
                    <div className="equip-row">
                      <div className="eq-icon">🏋️</div>
                      <div className="eq-items">
                        {day.equip.map((eq, i) => (
                          <div key={i} className="eq-item"><div className="eq-dot" />{eq}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {day.moves && (
                  <div className="det-sec">
                    <div className="det-sec-t">ვარჯიშები</div>
                    <div className="move-list">
                      {day.moves.map((m, mi) => (
                        <div key={mi} className="move-item"
                          onClick={() => { setSelMov(mi); setTab("move"); }}>
                          <div className="mi-icon" style={{ background: `linear-gradient(135deg,${tp.grad})` }}>
                            {m.icon}
                          </div>
                          <div className="mi-body">
                            <div className="mi-name">{m.n}</div>
                            <div className="mi-tags">
                              <span className="mi-tag">{m.s} სეტი</span>
                              <span className="mi-tag">{m.r}</span>
                            </div>
                          </div>
                          <div className="mi-arr">›</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button className={`done-btn${isD(selDay) ? " done2" : " todo"}`}
                  onClick={() => { tog(selDay); setTab(prevTab); }}>
                  {isD(selDay) ? "✓  დასრულდა" : "ვარჯიში დავასრულე"}
                </button>
              </div>
            );
          })()}

          {/* ══ MOVE ══ */}
          {tab === "move" && move && day && (() => {
            const tp = T(day.type || "FULL");
            return (
              <div className="fu">
                <div className="mv-hero" style={{ background: `linear-gradient(135deg,${tp.grad})` }}>
                  <span style={{ position: "relative", zIndex: 2 }}>{move.icon}</span>
                  <div className="mv-hero-g" />
                  <button className="back" onClick={() => setTab("detail")}>←</button>
                </div>
                <div className="mv-info">
                  <div className="mv-name">{move.n}</div>
                  <div className="mv-nums">
                    <div className="mn-cell"><div className="mn-v">{move.s}</div><div className="mn-l">სეტი</div></div>
                    <div className="mn-cell"><div className="mn-v">{move.r}</div><div className="mn-l">გამეორ.</div></div>
                    <div className="mn-cell"><div className="mn-v">45 წმ</div><div className="mn-l">დასვენება</div></div>
                  </div>
                </div>

                {move.vid && (
                  <div style={{ padding: "0 16px 16px" }}>
                    <VideoCard vid={move.vid} />
                  </div>
                )}

                <div className="steps">
                  <div className="det-sec-t" style={{ marginBottom: 12 }}>ინსტრუქცია</div>
                  {[
                    "სწორი პოზიციით დაიწყე — ზურგი სწორი, კისერი ნეიტრალური.",
                    "მოძრაობა ნელი და კონტროლირებული — ნუ ჩქარობ.",
                    "ამოსუნთქვა ძალისხმევის დროს, ჩასუნთქვა — დაბრუნებისას.",
                    "სეტებს შუა 45–60 წამი დაისვენე.",
                    "ყოველი გამეორება ბოლომდე გამოიყვანე."
                  ].map((s, i) => (
                    <div key={i} className="step">
                      <div className="step-n">0{i + 1}</div>
                      <div className="step-t">{s}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* ══ PROGRESS ══ */}
          {tab === "progress" && (
            <div className="fu">
              <div className="prog-page">
                <div className="plan-title">პროგრესი</div>
                <div className="plan-sub" style={{ marginBottom: 0 }}>{doneC} / {totalW} ვარჯიში შესრულდა</div>

                <div className="ring-center">
                  <div className="ring-rel">
                    <svg width="150" height="150" viewBox="0 0 150 150">
                      <circle cx="75" cy="75" r="58" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
                      <circle cx="75" cy="75" r="58" fill="none" stroke="url(#rg)" strokeWidth="10"
                        strokeDasharray={`${2 * Math.PI * 58}`}
                        strokeDashoffset={`${2 * Math.PI * 58 * (1 - pct / 100)}`}
                        strokeLinecap="round"
                        transform="rotate(-90 75 75)" />
                      <defs>
                        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#52D8FF" />
                          <stop offset="100%" stopColor="#88AAFF" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="ring-in">
                      <div className="rip">{pct}%</div>
                      <div className="ril">შეს.</div>
                    </div>
                  </div>
                </div>

                <div className="wk-grid">
                  {FULL_PROGRAM.map(w => {
                    const p = weekPct(w.w);
                    return (
                      <div key={w.w} className="wk-gi">
                        <div className="wkgi-l">{w.name}</div>
                        <div className="wkgi-row">
                          <div className="wkgi-bw"><div className="wkgi-bf" style={{ width: `${p}%` }} /></div>
                          <div className="wkgi-p">{p}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Calorie stats */}
                <div style={{ marginTop: 20 }}>
                  <div className="section-title" style={{ marginBottom: 12 }}>კვების სახელმძღვანელო</div>
                  <div className="rules-block">
                    <div className="rule-item">
                      <div className="rule-num">🎯</div>
                      <div className="rule-text">სამიზნე წონა: <strong style={{ color: "#52D8FF" }}>55 კგ</strong></div>
                    </div>
                    <div className="rule-item">
                      <div className="rule-num">🍽️</div>
                      <div className="rule-text">დღიური კალორია: <strong style={{ color: "#52D8FF" }}>1400–1600 კკალ</strong></div>
                    </div>
                    <div className="rule-item">
                      <div className="rule-num">🏃</div>
                      <div className="rule-text">კარდიო კვირაში: <strong style={{ color: "#52D8FF" }}>120–150 წუთი</strong></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ══ BOTTOM NAV ══ */}
        {tab !== "detail" && tab !== "move" && (
          <div className="nav">
            <div className="nav-inner">
              {[
                {
                  id: "home", label: "მთ.",
                  svg: <path d="M3 12L12 3L21 12V20a1 1 0 01-1 1H15v-5H9v5H4a1 1 0 01-1-1V12z" strokeLinecap="round" strokeLinejoin="round" />
                },
                {
                  id: "plan", label: "გეგ.",
                  svg: <><rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" /></>
                },
                {
                  id: "progress", label: "შედ.",
                  svg: <path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round" />
                },
              ].map(item => (
                <div key={item.id} className={`nitem${tab === item.id ? " on" : ""}`} onClick={() => setTab(item.id)}>
                  <svg viewBox="0 0 24 24" fill="none">{item.svg}</svg>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
