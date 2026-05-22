import { useState, useEffect, useCallback } from "react";

const GROUP_MATCHES = [
  {id:1,home:"MÉXICO",away:"SUDÁFRICA",stage:"Grupos"},{id:2,home:"COREA DEL SUR",away:"REP. CHECA",stage:"Grupos"},
  {id:3,home:"CANADÁ",away:"BOSNIA Y HERZEG.",stage:"Grupos"},{id:4,home:"ESTADOS UNIDOS",away:"PARAGUAY",stage:"Grupos"},
  {id:5,home:"CATAR",away:"SUIZA",stage:"Grupos"},{id:6,home:"BRASIL",away:"MARRUECOS",stage:"Grupos"},
  {id:7,home:"HAITÍ",away:"ESCOCIA",stage:"Grupos"},{id:8,home:"AUSTRALIA",away:"TURQUÍA",stage:"Grupos"},
  {id:9,home:"ALEMANIA",away:"CURAZAO",stage:"Grupos"},{id:10,home:"PAÍSES BAJOS",away:"JAPÓN",stage:"Grupos"},
  {id:11,home:"COSTA DE MARFIL",away:"ECUADOR",stage:"Grupos"},{id:12,home:"SUECIA",away:"TÚNEZ",stage:"Grupos"},
  {id:13,home:"ESPAÑA",away:"CABO VERDE",stage:"Grupos"},{id:14,home:"BÉLGICA",away:"EGIPTO",stage:"Grupos"},
  {id:15,home:"ARABIA SAUDITA",away:"URUGUAY",stage:"Grupos"},{id:16,home:"IRÁN",away:"NUEVA ZELANDA",stage:"Grupos"},
  {id:17,home:"FRANCIA",away:"SENEGAL",stage:"Grupos"},{id:18,home:"IRAK",away:"NORUEGA",stage:"Grupos"},
  {id:19,home:"ARGENTINA",away:"ARGELIA",stage:"Grupos"},{id:20,home:"AUSTRIA",away:"JORDANIA",stage:"Grupos"},
  {id:21,home:"PORTUGAL",away:"REP. DEL CONGO",stage:"Grupos"},{id:22,home:"INGLATERRA",away:"CROACIA",stage:"Grupos"},
  {id:23,home:"GHANA",away:"PANAMÁ",stage:"Grupos"},{id:24,home:"UZBEKISTÁN",away:"COLOMBIA",stage:"Grupos"},
  {id:25,home:"REP. CHECA",away:"SUDÁFRICA",stage:"Grupos"},{id:26,home:"SUIZA",away:"BOSNIA Y HERZEG.",stage:"Grupos"},
  {id:27,home:"CANADÁ",away:"CATAR",stage:"Grupos"},{id:28,home:"MÉXICO",away:"COREA DEL SUR",stage:"Grupos"},
  {id:29,home:"ESTADOS UNIDOS",away:"AUSTRALIA",stage:"Grupos"},{id:30,home:"ESCOCIA",away:"MARRUECOS",stage:"Grupos"},
  {id:31,home:"BRASIL",away:"HAITÍ",stage:"Grupos"},{id:32,home:"TURQUÍA",away:"PARAGUAY",stage:"Grupos"},
  {id:33,home:"PAÍSES BAJOS",away:"SUECIA",stage:"Grupos"},{id:34,home:"ALEMANIA",away:"COSTA DE MARFIL",stage:"Grupos"},
  {id:35,home:"ECUADOR",away:"CURAZAO",stage:"Grupos"},{id:36,home:"TÚNEZ",away:"JAPÓN",stage:"Grupos"},
  {id:37,home:"ESPAÑA",away:"ARABIA SAUDITA",stage:"Grupos"},{id:38,home:"BÉLGICA",away:"IRÁN",stage:"Grupos"},
  {id:39,home:"URUGUAY",away:"CABO VERDE",stage:"Grupos"},{id:40,home:"NUEVA ZELANDA",away:"EGIPTO",stage:"Grupos"},
  {id:41,home:"ARGENTINA",away:"AUSTRIA",stage:"Grupos"},{id:42,home:"FRANCIA",away:"IRAK",stage:"Grupos"},
  {id:43,home:"NORUEGA",away:"SENEGAL",stage:"Grupos"},{id:44,home:"JORDANIA",away:"ARGELIA",stage:"Grupos"},
  {id:45,home:"PORTUGAL",away:"UZBEKISTÁN",stage:"Grupos"},{id:46,home:"INGLATERRA",away:"GHANA",stage:"Grupos"},
  {id:47,home:"PANAMÁ",away:"CROACIA",stage:"Grupos"},{id:48,home:"COLOMBIA",away:"REP. DEL CONGO",stage:"Grupos"},
  {id:49,home:"SUIZA",away:"CANADÁ",stage:"Grupos"},{id:50,home:"BOSNIA Y HERZEG.",away:"CATAR",stage:"Grupos"},
  {id:51,home:"ESCOCIA",away:"BRASIL",stage:"Grupos"},{id:52,home:"MARRUECOS",away:"HAITÍ",stage:"Grupos"},
  {id:53,home:"REP. CHECA",away:"MÉXICO",stage:"Grupos"},{id:54,home:"SUDÁFRICA",away:"COREA DEL SUR",stage:"Grupos"},
  {id:55,home:"CURAZAO",away:"COSTA DE MARFIL",stage:"Grupos"},{id:56,home:"ECUADOR",away:"ALEMANIA",stage:"Grupos"},
  {id:57,home:"JAPÓN",away:"SUECIA",stage:"Grupos"},{id:58,home:"TÚNEZ",away:"PAÍSES BAJOS",stage:"Grupos"},
  {id:59,home:"TURQUÍA",away:"ESTADOS UNIDOS",stage:"Grupos"},{id:60,home:"PARAGUAY",away:"AUSTRALIA",stage:"Grupos"},
  {id:61,home:"NORUEGA",away:"FRANCIA",stage:"Grupos"},{id:62,home:"SENEGAL",away:"IRAK",stage:"Grupos"},
  {id:63,home:"CABO VERDE",away:"ARABIA SAUDITA",stage:"Grupos"},{id:64,home:"URUGUAY",away:"ESPAÑA",stage:"Grupos"},
  {id:65,home:"EGIPTO",away:"IRÁN",stage:"Grupos"},{id:66,home:"NUEVA ZELANDA",away:"BÉLGICA",stage:"Grupos"},
  {id:67,home:"PANAMÁ",away:"INGLATERRA",stage:"Grupos"},{id:68,home:"CROACIA",away:"GHANA",stage:"Grupos"},
  {id:69,home:"COLOMBIA",away:"PORTUGAL",stage:"Grupos"},{id:70,home:"REP. DEL CONGO",away:"UZBEKISTÁN",stage:"Grupos"},
  {id:71,home:"ARGELIA",away:"AUSTRIA",stage:"Grupos"},{id:72,home:"JORDANIA",away:"ARGENTINA",stage:"Grupos"},
];
const KNOCKOUT_MATCHES = [
  ...Array.from({length:16},(_,i)=>({id:73+i,home:"POR DEFINIR",away:"POR DEFINIR",stage:"Ronda de 32"})),
  ...Array.from({length:8}, (_,i)=>({id:89+i,home:"POR DEFINIR",away:"POR DEFINIR",stage:"Octavos de Final"})),
  ...Array.from({length:4}, (_,i)=>({id:97+i,home:"POR DEFINIR",away:"POR DEFINIR",stage:"Cuartos de Final"})),
  ...Array.from({length:2}, (_,i)=>({id:101+i,home:"POR DEFINIR",away:"POR DEFINIR",stage:"Semifinales"})),
  {id:103,home:"POR DEFINIR",away:"POR DEFINIR",stage:"Tercer Puesto"},
  {id:104,home:"POR DEFINIR",away:"POR DEFINIR",stage:"Final"},
];
const ALL_MATCHES = [...GROUP_MATCHES,...KNOCKOUT_MATCHES];
const STAGE_ORDER = ["Grupos","Ronda de 32","Octavos de Final","Cuartos de Final","Semifinales","Tercer Puesto","Final"];

const AWARDS = [
  {id:"golden_boot",  label:"Bota de Oro ⚽",        desc:"Máximo goleador del torneo",    pts:5},
  {id:"ballon_dor",   label:"Balón de Oro 🌟",        desc:"Mejor jugador del torneo (FIFA)",pts:5},
  {id:"golden_glove", label:"Guante de Oro 🧤",       desc:"Mejor portero del torneo",      pts:5},
  {id:"best_young",   label:"Mejor Jugador Joven 🌱", desc:"Mejor jugador sub-21",          pts:5},
  {id:"fair_play",    label:"Premio Fair Play 🤝",     desc:"Equipo con mejor Fair Play",    pts:5},
  {id:"champion",     label:"Campeón 🏆",             desc:"Ganador del torneo",            pts:10},
];

function calcMatchPoints(pred, result, isKO) {
  if (!pred||pred.home===""||pred.away===""||!result||result.home===""||result.away==="") return 0;
  const ph=parseInt(pred.home),pa=parseInt(pred.away),rh=parseInt(result.home),ra=parseInt(result.away);
  if (isNaN(ph)||isNaN(pa)||isNaN(rh)||isNaN(ra)) return 0;
  const exact=ph===rh&&pa===ra;
  const correct=(ph>pa&&rh>ra)||(ph<pa&&rh<ra)||(ph===pa&&rh===ra);
  if (isKO) return exact?4:correct?2:0;
  return exact?2:correct?1:0;
}

function calcStats(p, results, awardResults) {
  let match=0,award=0,exact=0,koCorrect=0;
  ALL_MATCHES.forEach(m=>{
    const isKO=m.stage!=="Grupos";
    const pts=calcMatchPoints(p.predictions?.[m.id],results?.[m.id],isKO);
    match+=pts;
    if(!isKO&&pts===2) exact++;
    if(isKO&&pts===4) exact++;
    if(isKO&&pts>=2) koCorrect++;
  });
  AWARDS.forEach(a=>{
    const pick=(p.awards?.[a.id]||"").trim().toLowerCase();
    const real=(awardResults?.[a.id]||"").trim().toLowerCase();
    if(pick&&real&&pick===real) award+=a.pts;
  });
  return {match,award,total:match+award,exact,koCorrect};
}

function rankAll(participants,results,awardResults){
  return Object.values(participants)
    .map(p=>({...p,...calcStats(p,results,awardResults)}))
    .sort((a,b)=>b.total-a.total||b.match-a.match||b.award-a.award||b.exact-a.exact||b.koCorrect-a.koCorrect||a.name.localeCompare(b.name));
}

async function load(key,shared=false){try{const r=await window.storage.get(key,shared);return r?JSON.parse(r.value):null;}catch{return null;}}
async function save(key,val,shared=false){try{await window.storage.set(key,JSON.stringify(val),shared);}catch(e){console.error(e);}}

// Crown SVG components
const GoldCrown = () => (
  <svg width="22" height="18" viewBox="0 0 22 18" fill="none" style={{display:"inline-block",verticalAlign:"middle",filter:"drop-shadow(0 0 6px #FFD700)"}}>
    <path d="M1 16L3.5 6L8 11L11 2L14 11L18.5 6L21 16H1Z" fill="url(#gc)" stroke="#B8860B" strokeWidth="1"/>
    <circle cx="1" cy="16" r="1.5" fill="#FFD700"/>
    <circle cx="11" cy="2" r="1.5" fill="#FFD700"/>
    <circle cx="21" cy="16" r="1.5" fill="#FFD700"/>
    <defs><linearGradient id="gc" x1="11" y1="2" x2="11" y2="16" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#FFE566"/><stop offset="100%" stopColor="#C9920A"/>
    </linearGradient></defs>
  </svg>
);

const SilverCrown = () => (
  <svg width="19" height="15" viewBox="0 0 22 18" fill="none" style={{display:"inline-block",verticalAlign:"middle"}}>
    <path d="M1 16L3.5 6L8 11L11 2L14 11L18.5 6L21 16H1Z" fill="url(#sc)" stroke="#888" strokeWidth="1"/>
    <circle cx="1" cy="16" r="1.5" fill="#C0C0C0"/>
    <circle cx="11" cy="2" r="1.5" fill="#C0C0C0"/>
    <circle cx="21" cy="16" r="1.5" fill="#C0C0C0"/>
    <defs><linearGradient id="sc" x1="11" y1="2" x2="11" y2="16" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#E8E8E8"/><stop offset="100%" stopColor="#888"/>
    </linearGradient></defs>
  </svg>
);

const BronzeCrown = () => (
  <svg width="17" height="13" viewBox="0 0 22 18" fill="none" style={{display:"inline-block",verticalAlign:"middle"}}>
    <path d="M1 16L3.5 6L8 11L11 2L14 11L18.5 6L21 16H1Z" fill="url(#bc)" stroke="#7A4A00" strokeWidth="1"/>
    <circle cx="1" cy="16" r="1.5" fill="#CD7F32"/>
    <circle cx="11" cy="2" r="1.5" fill="#CD7F32"/>
    <circle cx="21" cy="16" r="1.5" fill="#CD7F32"/>
    <defs><linearGradient id="bc" x1="11" y1="2" x2="11" y2="16" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#E8A44A"/><stop offset="100%" stopColor="#7A4A00"/>
    </linearGradient></defs>
  </svg>
);

const MiniCrown = () => (
  <svg width="14" height="11" viewBox="0 0 22 18" fill="none" style={{display:"inline-block",verticalAlign:"middle"}}>
    <path d="M1 16L3.5 6L8 11L11 2L14 11L18.5 6L21 16H1Z" fill="#7C3AED" stroke="#5B21B6" strokeWidth="1"/>
    <circle cx="1" cy="16" r="1.5" fill="#A855F7"/>
    <circle cx="11" cy="2" r="1.5" fill="#A855F7"/>
    <circle cx="21" cy="16" r="1.5" fill="#A855F7"/>
  </svg>
);

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#060a14;--sur:#0e1524;--sur2:#161f33;--brd:#1e2d4a;
    --gold:#FFD700;--gold2:#C9920A;--gold3:#FFF0A0;
    --silver:#C0C0C0;--bronze:#CD7F32;
    --grn:#22c55e;--red:#ef4444;--blu:#60a5fa;--pur:#a855f7;
    --txt:#dde4f0;--mut:#5a6a8a;--sub:#8899bb;
  }
  body{background:var(--bg);color:var(--txt);font-family:'Barlow',sans-serif;min-height:100vh}
  h1,h2{font-family:'Bebas Neue',sans-serif;letter-spacing:.06em}
  .app{max-width:1120px;margin:0 auto;padding:14px}

  /* NAV */
  .nav{display:flex;align-items:center;justify-content:space-between;padding:11px 18px;
    background:linear-gradient(135deg,#0e1524,#131d30);
    border:1px solid var(--brd);border-radius:14px;margin-bottom:18px;flex-wrap:wrap;gap:10px;
    box-shadow:0 4px 24px rgba(0,0,0,.4)}
  .logo{display:flex;align-items:center;gap:10px}
  .logo-text{font-family:'Bebas Neue',sans-serif;font-size:1.45rem;letter-spacing:.12em;
    background:linear-gradient(135deg,var(--gold3),var(--gold),var(--gold2));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .logo-sub{color:var(--sub);font-size:.78rem;font-weight:600;display:block;letter-spacing:.06em;margin-top:-2px}
  .tabs{display:flex;gap:5px;flex-wrap:wrap}
  .tab{padding:6px 12px;border-radius:8px;border:1px solid var(--brd);background:transparent;
    color:var(--mut);cursor:pointer;font-family:'Barlow',sans-serif;font-weight:700;font-size:.8rem;
    transition:all .2s;letter-spacing:.03em}
  .tab:hover{border-color:rgba(255,215,0,.4);color:var(--gold)}
  .tab.on{background:linear-gradient(135deg,var(--gold2),var(--gold));color:#000;border-color:var(--gold);
    box-shadow:0 2px 12px rgba(255,215,0,.3)}
  .tab.adm{border-color:rgba(229,83,58,.4);color:#e5533a}
  .tab.adm.on{background:#e5533a;color:#fff;border-color:#e5533a}

  /* HERO */
  .hero{text-align:center;padding:40px 20px 32px;
    background:radial-gradient(ellipse at 50% -20%,rgba(255,215,0,.07) 0%,transparent 60%),
               linear-gradient(180deg,#0a1020 0%,#060a14 100%);
    border:1px solid rgba(255,215,0,.12);border-radius:20px;margin-bottom:20px;position:relative;overflow:hidden}
  .hero::before{content:'';position:absolute;inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.015'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")}
  .hero-badge{display:inline-flex;align-items:center;gap:6px;
    background:rgba(255,215,0,.08);border:1px solid rgba(255,215,0,.25);
    color:var(--gold);border-radius:20px;padding:5px 16px;font-size:.78rem;font-weight:700;
    margin-bottom:16px;letter-spacing:.08em;text-transform:uppercase}
  .hero h1{font-size:clamp(2.4rem,7vw,5rem);line-height:.95;
    background:linear-gradient(135deg,var(--gold3) 0%,var(--gold) 40%,var(--gold2) 100%);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .hero-sub{color:var(--sub);font-size:.95rem;margin-top:10px;font-weight:300}
  .hero-trophy{font-size:3rem;display:block;margin-bottom:8px;filter:drop-shadow(0 0 20px rgba(255,215,0,.5))}

  /* CARDS */
  .card{background:var(--sur);border:1px solid var(--brd);border-radius:14px;padding:20px;margin-bottom:16px;
    box-shadow:0 2px 16px rgba(0,0,0,.25)}
  .ctitle{font-family:'Bebas Neue',sans-serif;font-size:1.25rem;
    background:linear-gradient(90deg,var(--gold),var(--gold2));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
    margin-bottom:14px;border-bottom:1px solid var(--brd);padding-bottom:9px}

  /* LOCKED BANNER */
  .locked{background:linear-gradient(90deg,rgba(239,68,68,.1),transparent);
    border:1px solid rgba(239,68,68,.3);border-radius:10px;padding:10px 14px;
    margin-bottom:13px;display:flex;align-items:center;gap:9px;color:var(--red);font-weight:700;font-size:.88rem}

  /* FORMS */
  .fg{margin-bottom:13px}
  label{display:block;font-weight:700;font-size:.78rem;color:var(--sub);margin-bottom:5px;
    text-transform:uppercase;letter-spacing:.08em}
  input{width:100%;padding:10px 14px;background:var(--sur2);border:1px solid var(--brd);border-radius:9px;
    color:var(--txt);font-family:'Barlow',sans-serif;font-size:.95rem;outline:none;transition:all .2s}
  input:focus{border-color:rgba(255,215,0,.5);box-shadow:0 0 0 3px rgba(255,215,0,.06)}
  input:disabled{opacity:.45;cursor:not-allowed}
  .btn{padding:9px 20px;border-radius:9px;border:none;cursor:pointer;font-family:'Barlow',sans-serif;
    font-weight:700;font-size:.88rem;transition:all .2s;display:inline-flex;align-items:center;gap:6px}
  .bg{background:linear-gradient(135deg,var(--gold2),var(--gold));color:#000;
    box-shadow:0 2px 12px rgba(255,215,0,.25)}.bg:hover{box-shadow:0 4px 20px rgba(255,215,0,.4);transform:translateY(-1px)}
  .bgh{background:transparent;color:var(--mut);border:1px solid var(--brd)}.bgh:hover{border-color:rgba(255,215,0,.3);color:var(--gold)}
  .br{background:linear-gradient(135deg,#c0392b,#e5533a);color:#fff}.br:hover{opacity:.9}
  .btn:disabled{opacity:.4;cursor:not-allowed;transform:none!important}

  /* LEADERBOARD */
  .lb-wrap{display:flex;flex-direction:column;gap:7px}

  /* Position 1 — GOLD */
  .lbr{position:relative;display:grid;grid-template-columns:56px 1fr 68px 68px 84px 52px 52px;gap:6px;
    align-items:center;padding:12px 16px;border-radius:12px;transition:all .3s;overflow:hidden}
  .lbr::before{content:'';position:absolute;inset:0;border-radius:12px;opacity:0;transition:opacity .3s}

  .lbr.p1{background:linear-gradient(135deg,rgba(255,215,0,.18) 0%,rgba(255,215,0,.06) 60%,rgba(255,165,0,.04) 100%);
    border:1px solid rgba(255,215,0,.45);box-shadow:0 0 30px rgba(255,215,0,.15),inset 0 1px 0 rgba(255,215,0,.2)}
  .lbr.p1::before{background:radial-gradient(ellipse at 10% 50%,rgba(255,215,0,.12),transparent 60%);opacity:1}

  .lbr.p2{background:linear-gradient(135deg,rgba(192,192,192,.12) 0%,rgba(192,192,192,.04) 100%);
    border:1px solid rgba(192,192,192,.3);box-shadow:0 0 20px rgba(192,192,192,.08)}

  .lbr.p3{background:linear-gradient(135deg,rgba(205,127,50,.12) 0%,rgba(205,127,50,.04) 100%);
    border:1px solid rgba(205,127,50,.3);box-shadow:0 0 20px rgba(205,127,50,.08)}

  .lbr.p4{background:linear-gradient(135deg,rgba(168,85,247,.1) 0%,rgba(168,85,247,.03) 100%);
    border:1px solid rgba(168,85,247,.25)}

  .lbr.p5{background:linear-gradient(135deg,rgba(168,85,247,.07) 0%,rgba(168,85,247,.02) 100%);
    border:1px solid rgba(168,85,247,.18)}

  .lbr.pn{background:var(--sur2);border:1px solid var(--brd)}
  .lbr.me{box-shadow:0 0 0 2px rgba(255,215,0,.5)!important}

  .rank-num{text-align:center;line-height:1}
  .rank-big{font-family:'Bebas Neue',sans-serif;font-size:1.8rem;display:block}
  .rank-big.r1{background:linear-gradient(180deg,var(--gold3),var(--gold));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .rank-big.r2{color:var(--silver)}
  .rank-big.r3{color:var(--bronze)}
  .rank-big.r4,.rank-big.r5{color:var(--pur)}
  .rank-big.rn{color:var(--mut)}
  .crown-wrap{display:flex;justify-content:center;margin-top:1px}

  .lb-name{font-weight:700;font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .lb-name.n1{background:linear-gradient(90deg,var(--gold3),var(--gold));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .lb-sub{font-size:.72rem;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .lb-col{text-align:right;font-weight:700;font-size:.88rem;color:var(--sub)}
  .lb-total{font-size:1.1rem!important}
  .lb-total.t1{background:linear-gradient(90deg,var(--gold3),var(--gold));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .lb-total.t2{color:var(--silver)}
  .lb-total.t3{color:var(--bronze)}
  .lb-total.t4,.lb-total.t5{color:var(--pur)}
  .lb-total.tn{color:var(--txt)}
  .lbh{display:grid;grid-template-columns:56px 1fr 68px 68px 84px 52px 52px;gap:6px;
    padding:4px 16px;color:var(--mut);font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px}

  /* TOP 5 PRIZE INDICATOR */
  .prize-tag{display:inline-flex;align-items:center;gap:4px;font-size:.68rem;font-weight:700;
    padding:2px 7px;border-radius:6px;margin-left:6px;vertical-align:middle}
  .prize-gold{background:rgba(255,215,0,.15);color:var(--gold);border:1px solid rgba(255,215,0,.3)}
  .prize-pur{background:rgba(168,85,247,.12);color:var(--pur);border:1px solid rgba(168,85,247,.25)}

  /* MATCHES */
  .sh{font-family:'Bebas Neue',sans-serif;font-size:1rem;letter-spacing:.1em;color:var(--mut);
    padding:7px 0 3px;margin-top:14px;border-bottom:1px solid var(--brd);margin-bottom:7px}
  .mr{display:grid;grid-template-columns:1fr 44px 14px 44px 1fr auto;gap:5px;align-items:center;
    padding:8px 11px;border-radius:9px;background:var(--sur2);border:1px solid var(--brd);margin-bottom:4px;
    transition:border-color .2s}
  .mr:focus-within{border-color:rgba(255,215,0,.3)}
  .team{font-weight:700;font-size:.83rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .th{text-align:right}.ta{text-align:left}
  .si{width:44px;text-align:center;padding:5px 3px;font-size:.95rem;font-weight:700}
  .ss{color:var(--mut);font-weight:700;text-align:center}
  .pb{font-size:.7rem;font-weight:700;padding:2px 7px;border-radius:8px;white-space:nowrap}
  .g2p{background:rgba(34,197,94,.12);color:var(--grn);border:1px solid rgba(34,197,94,.25)}
  .g1p{background:rgba(96,165,250,.1);color:var(--blu);border:1px solid rgba(96,165,250,.2)}
  .g4p{background:rgba(255,215,0,.12);color:var(--gold);border:1px solid rgba(255,215,0,.25)}
  .g0p{background:rgba(90,106,138,.07);color:var(--mut);border:1px solid var(--brd)}

  /* AWARDS */
  .ar{display:grid;grid-template-columns:1fr 1fr 52px;gap:10px;align-items:center;
    padding:11px 14px;border-radius:10px;background:var(--sur2);border:1px solid var(--brd);margin-bottom:6px;
    transition:all .2s}
  .ar.won{border-color:rgba(255,215,0,.4);background:rgba(255,215,0,.04);
    box-shadow:0 0 20px rgba(255,215,0,.08)}
  .al{font-weight:700;font-size:.9rem} .ad{font-size:.74rem;color:var(--mut);margin-top:2px}
  .ap{font-family:'Bebas Neue',sans-serif;font-size:1.4rem;
    background:linear-gradient(180deg,var(--gold3),var(--gold2));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-align:center}

  /* ALERTS */
  .alert{padding:10px 14px;border-radius:9px;font-size:.87rem;margin-bottom:12px}
  .as{background:rgba(34,197,94,.08);border:1px solid rgba(34,197,94,.25);color:var(--grn)}
  .ae{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.25);color:var(--red)}
  .ai{background:rgba(96,165,250,.07);border:1px solid rgba(96,165,250,.2);color:var(--blu)}

  /* PROGRESS */
  .pb2{height:4px;background:rgba(255,255,255,.05);border-radius:2px;overflow:hidden;margin-top:6px}
  .pf{height:100%;background:linear-gradient(90deg,var(--gold2),var(--gold),var(--gold3));transition:width .6s cubic-bezier(.4,0,.2,1)}

  /* STATS */
  .sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:9px;margin-bottom:14px}
  .sb{background:var(--sur2);border:1px solid var(--brd);border-radius:11px;padding:13px;text-align:center;
    transition:border-color .2s}.sb:hover{border-color:rgba(255,215,0,.2)}
  .sn{font-family:'Bebas Neue',sans-serif;font-size:2rem;line-height:1;
    background:linear-gradient(180deg,var(--gold3),var(--gold));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .sl{font-size:.7rem;color:var(--mut);font-weight:700;text-transform:uppercase;letter-spacing:.07em;margin-top:3px}

  /* ADMIN */
  .am{display:grid;grid-template-columns:46px 1fr 44px 44px 1fr;gap:5px;align-items:center;
    padding:8px 11px;border-radius:9px;background:var(--sur2);border:1px solid var(--brd);margin-bottom:4px}

  /* SCROLL */
  .sa{max-height:64vh;overflow-y:auto;padding-right:3px}
  .sa::-webkit-scrollbar{width:3px}
  .sa::-webkit-scrollbar-thumb{background:var(--gold2);border-radius:2px}

  /* UTILS */
  .fb{display:flex;align-items:center;gap:8px}
  .fbb{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
  .g2c{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mb8{margin-bottom:8px}.mt8{margin-top:8px}
  .tbox{background:rgba(168,85,247,.06);border:1px solid rgba(168,85,247,.2);border-radius:9px;
    padding:9px 13px;margin-top:11px;font-size:.8rem;color:var(--pur)}

  @media(max-width:640px){
    .g2c{grid-template-columns:1fr}
    .mr{grid-template-columns:1fr 38px 12px 38px 1fr auto;gap:3px}
    .team{font-size:.72rem}
    .lbr,.lbh{grid-template-columns:46px 1fr 60px 60px 72px}
    .lbr>:nth-child(6),.lbr>:nth-child(7),.lbh>:nth-child(6),.lbh>:nth-child(7){display:none}
  }
`;

export default function App() {
  const [tab,setTab]     = useState("inicio");
  const [user,setUser]   = useState(null);
  const [pts,setPts]     = useState({});
  const [res,setRes]     = useState({});
  const [awRes,setAwRes] = useState({});
  const [locked,setLocked] = useState(false);
  const [loading,setLoading] = useState(true);
  const [msg,setMsg]     = useState(null);
  const [admin,setAdmin] = useState(false);
  const [ap,setAp]       = useState("");
  const PW = "mundial2026admin";

  // Auto-refresh every 30s when on leaderboard
  useEffect(()=>{
    if(tab!=="clasificacion") return;
    const id = setInterval(()=>refresh(),30000);
    return ()=>clearInterval(id);
  },[tab]);

  useEffect(()=>{
    (async()=>{
      const p=await load("participants",true); const r=await load("results",true);
      const a=await load("award_results",true); const lk=await load("tournament_locked",true);
      const me=await load("current_user",false);
      if(p)setPts(p); if(r)setRes(r); if(a)setAwRes(a);
      if(lk!==null)setLocked(lk); if(me)setUser(me);
      setLoading(false);
    })();
  },[]);

  const flash=(text,type="success")=>{setMsg({text,type});setTimeout(()=>setMsg(null),3500);};

  const refresh=useCallback(async()=>{
    const p=await load("participants",true); const r=await load("results",true);
    const a=await load("award_results",true); const lk=await load("tournament_locked",true);
    if(p)setPts(p); if(r)setRes(r); if(a)setAwRes(a); if(lk!==null)setLocked(lk);
  },[]);

  // Position styling helpers
  const posClass = i => i===0?"p1":i===1?"p2":i===2?"p3":i===3?"p4":i===4?"p5":"pn";
  const rankClass = i => i===0?"r1":i===1?"r2":i===2?"r3":i===3?"r4":i===4?"r5":"rn";
  const totalClass = i => i===0?"t1":i===1?"t2":i===2?"t3":i===3?"t4":i===4?"t5":"tn";

  const CrownIcon = ({i}) => {
    if(i===0) return <div className="crown-wrap"><GoldCrown/></div>;
    if(i===1) return <div className="crown-wrap"><SilverCrown/></div>;
    if(i===2) return <div className="crown-wrap"><BronzeCrown/></div>;
    if(i===3||i===4) return <div className="crown-wrap"><MiniCrown/></div>;
    return null;
  };

  // REGISTER
  const RegView=()=>{
    const [f,setF]=useState({name:"",lastname:"",email:"",company:"",dept:""});
    const go=async()=>{
      if(locked)return flash("🔒 Registro cerrado — el torneo ya comenzó","error");
      if(!f.name.trim()||!f.lastname.trim()||!f.email.trim())return flash("Nombre, apellido y correo son obligatorios","error");
      if(!f.email.includes("@"))return flash("Correo inválido","error");
      const k=f.email.trim().toLowerCase();
      const fresh=await load("participants",true)||{};
      if(fresh[k])return flash("Este correo ya está registrado","error");
      const fullname=`${f.name.trim()} ${f.lastname.trim()}`;
      const nu={...f,name:fullname,email:k,predictions:{},awards:{},joinedAt:new Date().toISOString()};
      const up={...fresh,[k]:nu};
      await save("participants",up,true); await save("current_user",nu,false);
      setPts(up); setUser(nu); flash(`¡Bienvenido/a ${fullname}! ⚽`); setTab("clasificacion");
    };
    if(locked)return(<div className="card">
      <div className="locked">🔒 Registro cerrado — el torneo ya comenzó</div>
      <p style={{color:"var(--mut)",fontSize:".88rem"}}>Ya no se aceptan nuevos participantes. Inicia sesión si ya tienes cuenta.</p>
    </div>);
    return(<div className="card">
      <div className="ctitle">Crear Perfil</div>
      <div className="g2c">
        <div className="fg"><label>Nombre *</label><input value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Eduardo"/></div>
        <div className="fg"><label>Apellido *</label><input value={f.lastname} onChange={e=>setF({...f,lastname:e.target.value})} placeholder="Herrero"/></div>
        <div className="fg"><label>Correo del trabajo *</label><input type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} placeholder="nombre@empresa.com"/></div>
        <div className="fg"><label>Empresa</label><input value={f.company} onChange={e=>setF({...f,company:e.target.value})} placeholder="Rayco"/></div>
        <div className="fg"><label>Departamento / Área</label><input value={f.dept} onChange={e=>setF({...f,dept:e.target.value})} placeholder="Compras, Retail, Admin..."/></div>
      </div>
      <button className="btn bg" onClick={go}>Registrarme ⚽</button>
    </div>);
  };

  // LOGIN
  const LoginView=()=>{
    const [em,setEm]=useState("");
    const go=async()=>{
      const k=em.trim().toLowerCase();
      const p=await load("participants",true);
      if(!p||!p[k])return flash("Correo no encontrado","error");
      const lk=await load("tournament_locked",true);
      if(lk!==null)setLocked(lk);
      await save("current_user",p[k],false);
      setPts(p); setUser(p[k]);
      flash(`¡Bienvenido/a de vuelta, ${p[k].name}! 👋`);
      setTab("clasificacion");
    };
    return(<div className="card">
      <div className="ctitle">Ya tengo cuenta</div>
      <div className="fg"><label>Correo del trabajo</label>
        <input type="email" value={em} onChange={e=>setEm(e.target.value)} placeholder="nombre@empresa.com"
          onKeyDown={e=>e.key==="Enter"&&go()}/></div>
      <button className="btn bg" onClick={go}>Entrar →</button>
    </div>);
  };

  // LEADERBOARD — always visible, updates every 30s automatically
  const LBView=()=>{
    const [ref2,setRef2]=useState(false);
    const doRef=async()=>{setRef2(true);await refresh();setRef2(false);};
    const ranked=rankAll(pts,res,awRes);
    const total=ranked.length;
    return(<div>
      <div className="sg">
        <div className="sb"><div className="sn">{total}</div><div className="sl">Participantes</div></div>
        <div className="sb"><div className="sn">{Object.keys(res).length}</div><div className="sl">Partidos jugados</div></div>
        <div className="sb"><div className="sn">{ranked[0]?.total||0}</div><div className="sl">Mejor puntaje</div></div>
        <div className="sb"><div className="sn">{locked?"🔒":"🟢"}</div><div className="sl">{locked?"Cerrado":"Abierto"}</div></div>
      </div>

      {/* TOP 3 PODIUM */}
      {ranked.length>=3&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.15fr 1fr",gap:10,marginBottom:16,alignItems:"end"}}>
          {[ranked[1],ranked[0],ranked[2]].map((p,col)=>{
            const realPos=col===0?1:col===1?0:2;
            const colors=["linear-gradient(180deg,rgba(192,192,192,.18),rgba(192,192,192,.04))","linear-gradient(180deg,rgba(255,215,0,.22),rgba(255,215,0,.06))","linear-gradient(180deg,rgba(205,127,50,.18),rgba(205,127,50,.04))"];
            const borders=["rgba(192,192,192,.4)","rgba(255,215,0,.5)","rgba(205,127,50,.4)"];
            const shadows=["0 0 20px rgba(192,192,192,.1)","0 0 30px rgba(255,215,0,.2)","0 0 20px rgba(205,127,50,.1)"];
            const heights=["90px","110px","80px"];
            const crowns=[<SilverCrown/>,<GoldCrown/>,<BronzeCrown/>];
            return(<div key={p.email} style={{background:colors[col],border:`1px solid ${borders[col]}`,
              borderRadius:14,padding:"14px 10px",textAlign:"center",boxShadow:shadows[col],
              minHeight:heights[col],display:"flex",flexDirection:"column",justifyContent:"flex-end",gap:5}}>
              <div style={{marginBottom:3}}>{crowns[col]}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.8rem",lineHeight:1,
                background:col===1?"linear-gradient(180deg,#FFF0A0,#FFD700)":col===0?"#C0C0C0":"#CD7F32",
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{realPos+1}</div>
              <div style={{fontWeight:700,fontSize:".85rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:"var(--txt)"}}>{p.name}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.5rem",
                background:col===1?"linear-gradient(90deg,#FFF0A0,#FFD700)":col===0?"#C0C0C0":"#CD7F32",
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{p.total} pts</div>
            </div>);
          })}
        </div>
      )}

      <div className="fbb" style={{marginBottom:8}}>
        <div style={{fontSize:".78rem",color:"var(--mut)"}}>🔄 Auto-actualiza cada 30s</div>
        <button className="btn bgh" onClick={doRef} disabled={ref2} style={{fontSize:".78rem",padding:"5px 10px"}}>{ref2?"...":"🔄 Actualizar ahora"}</button>
      </div>

      <div className="lbh">
        <span>#</span><span>Participante</span>
        <span style={{textAlign:"right"}}>Partidos</span><span style={{textAlign:"right"}}>Premios</span>
        <span style={{textAlign:"right"}}>Total</span><span style={{textAlign:"right"}}>Exactos</span>
        <span style={{textAlign:"right"}}>KO✓</span>
      </div>

      <div className="lb-wrap">
        {ranked.map((p,i)=>{
          const isMe=p.email===user?.email;
          const isTop5=i<5;
          return(<div key={p.email} className={`lbr ${posClass(i)}${isMe?" me":""}`}>
            <div className="rank-num">
              <span className={`rank-big ${rankClass(i)}`}>{i+1}</span>
              <CrownIcon i={i}/>
            </div>
            <div style={{minWidth:0}}>
              <div className="fb" style={{gap:4,flexWrap:"nowrap"}}>
                <span className={`lb-name ${i===0?"n1":""}`}>{p.name}{isMe?" (tú)":""}</span>
                {isTop5&&<span className={`prize-tag ${i===0?"prize-gold":"prize-pur"}`}>🏆 Premio</span>}
              </div>
              <div className="lb-sub">{p.email}{p.dept?` · ${p.dept}`:""}</div>
            </div>
            <div className="lb-col">{p.match}</div>
            <div className="lb-col">{p.award}</div>
            <div className={`lb-col lb-total ${totalClass(i)}`}>{p.total}</div>
            <div className="lb-col" style={{color:"var(--mut)"}}>{p.exact}</div>
            <div className="lb-col" style={{color:"var(--mut)"}}>{p.koCorrect}</div>
          </div>);
        })}
        {ranked.length===0&&<div style={{textAlign:"center",color:"var(--mut)",padding:"40px",fontSize:".9rem"}}>
          Aún no hay participantes registrados.<br/>¡Sé el primero en registrarte! ⚽</div>}
      </div>
      <div className="tbox" style={{marginTop:12}}>
        ⚖️ <b>Desempate (sin empates posibles):</b> Pts totales → Pts partidos → Pts premios → Exactos → Aciertos KO → Alfabético
        &nbsp;·&nbsp; 🏆 <b>Top 5 reciben premios</b>
      </div>
    </div>);
  };

  // PREDICTIONS
  const PredsView=()=>{
    const [pr,setPr]=useState(user?.predictions||{});
    const [sav,setSav]=useState(false);
    const [fil,setFil]=useState("Grupos");
    const upd=(id,side,val)=>{if(locked)return;const v=val.replace(/\D/,"").slice(0,2);setPr(prev=>({...prev,[id]:{...prev[id],[side]:v}}));};
    const saveAll=async()=>{
      if(locked)return flash("🔒 Predicciones cerradas","error");
      setSav(true);
      const fresh=await load("participants",true)||{};
      const up={...fresh,[user.email]:{...fresh[user.email],predictions:pr}};
      await save("participants",up,true); await save("current_user",{...user,predictions:pr},false);
      setPts(up); setUser(u=>({...u,predictions:pr})); setSav(false); flash("¡Predicciones guardadas! ✅");
    };
    const sm=ALL_MATCHES.filter(m=>m.stage===fil);
    const filled=ALL_MATCHES.filter(m=>{const p=pr[m.id];return p&&p.home!==""&&p.away!==""}).length;
    return(<div>
      {locked&&<div className="locked">🔒 El torneo comenzó — predicciones cerradas.</div>}
      <div className="fbb mb8">
        <div className="fb" style={{gap:4,flexWrap:"wrap"}}>
          {STAGE_ORDER.map(s=><button key={s} onClick={()=>setFil(s)} className="btn bgh" style={{
            padding:"4px 9px",fontSize:".74rem",...(fil===s?{background:"linear-gradient(135deg,var(--gold2),var(--gold))",color:"#000",border:"1px solid var(--gold)"}:{})}}>{s}</button>)}
        </div>
        {!locked&&<button className="btn bg" onClick={saveAll} disabled={sav}>{sav?"Guardando...":"💾 Guardar"}</button>}
      </div>
      <div className="card" style={{padding:"9px 13px",marginBottom:9}}>
        <div className="fbb">
          <span style={{fontSize:".82rem",color:"var(--mut)"}}>Completados: <b style={{color:"var(--gold)"}}>{filled}</b>/{ALL_MATCHES.length}</span>
          <span style={{fontSize:".72rem",color:"var(--mut)"}}>Grupos: resultado=1pt, exacto=2pts · Elim: resultado=2pts, exacto=4pts · Campeón=10pts</span>
        </div>
        <div className="pb2 mt8"><div className="pf" style={{width:`${filled/ALL_MATCHES.length*100}%`}}/></div>
      </div>
      <div className="sa">
        {sm.map(m=>{
          const p=pr[m.id]||{home:"",away:""}; const r2=res[m.id];
          const isKO=m.stage!=="Grupos"; const pts2=calcMatchPoints(p,r2,isKO);
          const pc=pts2===0?"g0p":pts2===1?"g1p":pts2===2?"g2p":pts2===4?"g4p":"g2p";
          return(<div key={m.id} className="mr">
            <span className="team th">{m.home}</span>
            <input className="si" value={p.home} onChange={e=>upd(m.id,"home",e.target.value)} placeholder="–" disabled={locked}
              style={{background:locked||r2?"var(--sur)":"var(--sur2)"}}/>
            <span className="ss">:</span>
            <input className="si" value={p.away} onChange={e=>upd(m.id,"away",e.target.value)} placeholder="–" disabled={locked}
              style={{background:locked||r2?"var(--sur)":"var(--sur2)"}}/>
            <span className="team ta">{m.away}</span>
            {r2?<span className={`pb ${pc}`}>{pts2}pts ({r2.home}:{r2.away})</span>
              :<span style={{fontSize:".67rem",color:"var(--mut)"}}>pendiente</span>}
          </div>);
        })}
      </div>
    </div>);
  };

  // AWARDS
  const AwardsView=()=>{
    const [pk,setPk]=useState(user?.awards||{}); const [sav,setSav]=useState(false);
    const saveAw=async()=>{
      if(locked)return flash("🔒 Predicciones cerradas","error");
      setSav(true);
      const fresh=await load("participants",true)||{};
      const up={...fresh,[user.email]:{...fresh[user.email],awards:pk}};
      await save("participants",up,true); await save("current_user",{...user,awards:pk},false);
      setPts(up); setUser(u=>({...u,awards:pk})); setSav(false); flash("¡Premios guardados! 🏅");
    };
    return(<div>
      {locked&&<div className="locked">🔒 Predicciones de premios cerradas.</div>}
      <div className="fbb mb8">
        <p style={{color:"var(--mut)",fontSize:".84rem"}}>Predice el ganador de cada premio. Cada uno vale 5 pts (Campeón 10 pts).</p>
        {!locked&&<button className="btn bg" onClick={saveAw} disabled={sav}>{sav?"Guardando...":"💾 Guardar"}</button>}
      </div>
      {AWARDS.map(a=>{
        const pick=(pk[a.id]||""); const actual=(awRes[a.id]||"");
        const won=actual&&pick.trim().toLowerCase()===actual.trim().toLowerCase();
        return(<div key={a.id} className={`ar ${won?"won":""}`}>
          <div><div className="al">{a.label}</div><div className="ad">{a.desc}</div>
            {actual&&<div style={{fontSize:".76rem",marginTop:4,color:won?"var(--grn)":"var(--red)"}}>
              {won?"✅ ¡Acertaste!":"❌ Real:"} <b>{actual}</b></div>}</div>
          <input value={pick} onChange={e=>setPk({...pk,[a.id]:e.target.value})}
            placeholder="Nombre del jugador / equipo..." disabled={locked}/>
          <div className="ap">+{a.pts}</div>
        </div>);
      })}
    </div>);
  };

  // MY SPACE
  const MyView=()=>{
    if(!user)return null;
    const {match,award,total,exact,koCorrect}=calcStats(user,res,awRes);
    const ranked=rankAll(pts,res,awRes); const pos=ranked.findIndex(p=>p.email===user.email)+1; const tot=ranked.length;
    const isTop5=pos<=5;
    return(<div>
      <div className="card" style={isTop5?{border:"1px solid rgba(255,215,0,.3)",boxShadow:"0 0 30px rgba(255,215,0,.1)"}:{}}>
        <div className="fbb mb8">
          <div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.7rem",lineHeight:1,
              background:"linear-gradient(90deg,#FFF0A0,var(--gold))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{user.name}</div>
            <div style={{color:"var(--mut)",fontSize:".82rem",marginTop:3}}>{user.email}{user.dept?` · ${user.dept}`:""}</div>
            {isTop5&&<span className="prize-tag prize-gold" style={{marginLeft:0,marginTop:5,display:"inline-flex"}}>🏆 Top 5 — Premio asegurado</span>}
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"3rem",lineHeight:1,
              background:"linear-gradient(180deg,#FFF0A0,var(--gold))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{total}</div>
            <div style={{color:"var(--mut)",fontSize:".76rem"}}>puntos totales</div>
          </div>
        </div>
        <div className="sg">
          <div className="sb"><div className="sn">#{pos}</div><div className="sl">Posición</div></div>
          <div className="sb"><div className="sn">{match}</div><div className="sl">Pts Partidos</div></div>
          <div className="sb"><div className="sn">{award}</div><div className="sl">Pts Premios</div></div>
          <div className="sb"><div className="sn">{exact}</div><div className="sl">Exactos</div></div>
          <div className="sb"><div className="sn">{koCorrect}</div><div className="sl">Aciertos KO</div></div>
        </div>
        <div className="pb2"><div className="pf" style={{width:tot>1?`${((tot-pos)/(tot-1)||0)*100}%`:"50%"}}/></div>
        <div style={{fontSize:".74rem",color:"var(--mut)",marginTop:4,textAlign:"right"}}>{pos} de {tot} participantes</div>
      </div>
    </div>);
  };

  // ADMIN
  const AdminView=()=>{
    const [lr,setLr]=useState(res); const [la,setLa]=useState(awRes);
    const [sec,setSec]=useState("lock"); const [sav,setSav]=useState(false);
    const upR=(id,side,val)=>setLr(prev=>({...prev,[id]:{...prev[id],[side]:val.replace(/\D/,"").slice(0,2)}}));
    const saveR=async()=>{setSav(true);await save("results",lr,true);setRes(lr);setSav(false);flash("✅ Resultados guardados");};
    const saveA=async()=>{setSav(true);await save("award_results",la,true);setAwRes(la);setSav(false);flash("✅ Premios guardados");};
    const toggleLock=async()=>{const n=!locked;await save("tournament_locked",n,true);setLocked(n);
      flash(n?"🔒 Torneo bloqueado":"🔓 Torneo desbloqueado","info");};
    const bs=a=>a?{background:"#e5533a",color:"#fff",border:"none"}:{background:"transparent",color:"var(--mut)",border:"1px solid var(--brd)"};
    return(<div>
      <div className="alert ae" style={{marginBottom:9}}>🔐 Panel de Administrador</div>
      <div className="fb mb8" style={{flexWrap:"wrap",gap:5}}>
        {[["lock","🔒 Control"],["matches","⚽ Resultados"],["awards","🏅 Premios"],["players","👥 Participantes"]].map(([id,lb])=>(
          <button key={id} className="btn" onClick={()=>setSec(id)} style={bs(sec===id)}>{lb}</button>))}
      </div>
      {sec==="lock"&&(<div className="card"><div className="ctitle">Control del Torneo</div>
        <div style={{marginBottom:14}}>
          <div style={{marginBottom:8}}>Estado: <span style={{marginLeft:8,fontWeight:700,color:locked?"var(--red)":"var(--grn)"}}>
            {locked?"🔒 CERRADO":"🟢 ABIERTO — predicciones habilitadas"}</span></div>
          <p style={{color:"var(--mut)",fontSize:".85rem",marginBottom:14,lineHeight:1.5}}>
            Bloquea cuando empiece el torneo para congelar todas las apuestas.</p>
          <button className={`btn ${locked?"bg":"br"}`} onClick={toggleLock}>
            {locked?"🔓 Desbloquear":"🔒 Bloquear — El torneo comienza"}</button></div>
        <div style={{fontSize:".8rem",color:"var(--mut)",borderTop:"1px solid var(--brd)",paddingTop:10}}>
          Participantes: <b style={{color:"var(--txt)"}}>{Object.keys(pts).length}</b></div>
      </div>)}
      {sec==="matches"&&(<div>
        <div className="fbb mb8">
          <span style={{color:"var(--mut)",fontSize:".83rem"}}>Ingresa los marcadores reales después de cada partido.</span>
          <button className="btn br" onClick={saveR} disabled={sav}>{sav?"...":"💾 Guardar"}</button></div>
        <div className="sa">{STAGE_ORDER.map(stage=>{const ms=ALL_MATCHES.filter(m=>m.stage===stage);return(<div key={stage}>
          <div className="sh">{stage}</div>
          {ms.map(m=>{const r2=lr[m.id]||{home:"",away:""};return(<div key={m.id} className="am">
            <span style={{fontSize:".73rem",color:"var(--mut)",textAlign:"center",fontWeight:700}}>#{m.id}</span>
            <span style={{fontWeight:700,fontSize:".83rem",textAlign:"right",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{m.home}</span>
            <input className="si" value={r2.home} onChange={e=>upR(m.id,"home",e.target.value)} placeholder="0"
              style={{background:"rgba(229,83,58,.08)",border:"1px solid rgba(229,83,58,.28)"}}/>
            <input className="si" value={r2.away} onChange={e=>upR(m.id,"away",e.target.value)} placeholder="0"
              style={{background:"rgba(229,83,58,.08)",border:"1px solid rgba(229,83,58,.28)"}}/>
            <span style={{fontWeight:700,fontSize:".83rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{m.away}</span>
          </div>);})}
        </div>);})}
        </div></div>)}
      {sec==="awards"&&(<div>
        <div className="fbb mb8">
          <span style={{color:"var(--mut)",fontSize:".83rem"}}>Ingresa los ganadores reales al final del torneo.</span>
          <button className="btn br" onClick={saveA} disabled={sav}>{sav?"...":"💾 Guardar"}</button></div>
        {AWARDS.map(a=>(<div key={a.id} className="ar">
          <div><div className="al">{a.label}</div><div className="ad">{a.desc} · +{a.pts} pts</div></div>
          <input value={la[a.id]||""} onChange={e=>setLa({...la,[a.id]:e.target.value})} placeholder="Nombre del ganador real..."/>
          <div className="ap">+{a.pts}</div>
        </div>))}
      </div>)}
      {sec==="players"&&(<div className="sa">
        <div style={{color:"var(--mut)",fontSize:".83rem",marginBottom:7}}>{Object.keys(pts).length} participantes</div>
        {rankAll(pts,res,awRes).map((p,i)=>(
          <div key={p.email} style={{padding:"9px 13px",background:"var(--sur2)",border:"1px solid var(--brd)",borderRadius:9,marginBottom:4,
            display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:5}}>
            <div><div style={{fontWeight:700}}>#{i+1} {p.name}</div>
              <div style={{fontSize:".74rem",color:"var(--mut)"}}>{p.email}{p.dept?` · ${p.dept}`:""}</div></div>
            <div style={{display:"flex",gap:11,fontSize:".84rem"}}>
              <span>Partidos: <b style={{color:"var(--blu)"}}>{p.match}</b></span>
              <span>Premios: <b style={{color:"var(--gold)"}}>{p.award}</b></span>
              <span>Total: <b style={{color:"var(--gold)"}}>{p.total}</b></span>
            </div>
          </div>))}
      </div>)}
    </div>);
  };

  if(loading)return(<div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",
    flexDirection:"column",gap:14,fontFamily:"'Bebas Neue',sans-serif",color:"var(--gold)",background:"var(--bg)"}}>
    <style>{CSS}</style>
    <span style={{fontSize:"3rem",filter:"drop-shadow(0 0 20px rgba(255,215,0,.5))"}}>🏆</span>
    <span style={{fontSize:"1.6rem",letterSpacing:".1em"}}>RAY WORLD CUP 2026</span>
    <span style={{fontSize:".9rem",color:"var(--mut)",fontFamily:"'Barlow',sans-serif"}}>Cargando...</span>
  </div>);

  const ltabs=[{id:"clasificacion",l:"🏆 Clasificación"},{id:"predicciones",l:"📝 Predicciones"},
    {id:"premios",l:"🏅 Premios"},{id:"miespacio",l:"👤 Mi Espacio"}];

  return(<div style={{background:"var(--bg)",minHeight:"100vh"}}><style>{CSS}</style>
    <div className="app">
      <nav className="nav">
        <div className="logo">
          <span style={{fontSize:"1.6rem",filter:"drop-shadow(0 0 8px rgba(255,215,0,.4))"}}>🏆</span>
          <div>
            <div className="logo-text">RAY WORLD CUP 2026</div>
            <span className="logo-sub">Torneo de Predicciones · Rayco</span>
          </div>
        </div>
        <div className="tabs">
          {!user&&<button className={`tab ${tab==="inicio"?"on":""}`} onClick={()=>setTab("inicio")}>Inicio</button>}
          {!user&&<button className={`tab ${tab==="clasificacion"?"on":""}`} onClick={()=>setTab("clasificacion")}>🏆 Clasificación</button>}
          {user&&ltabs.map(t=><button key={t.id} className={`tab ${tab===t.id?"on":""}`} onClick={()=>setTab(t.id)}>{t.l}</button>)}
          <button className={`tab adm ${admin?"on":""}`} onClick={()=>setTab(admin?"admin":"admin_login")}>🔐</button>
          {user&&<button className="btn bgh" style={{fontSize:".78rem",padding:"5px 10px"}}
            onClick={async()=>{await save("current_user",null,false);setUser(null);setAdmin(false);setTab("inicio");}}>Salir</button>}
        </div>
      </nav>

      {msg&&<div className={`alert ${msg.type==="success"?"as":msg.type==="error"?"ae":"ai"}`}>{msg.text}</div>}

      {tab==="inicio"&&!user&&(<>
        <div className="hero">
          <span className="hero-trophy">🏆</span>
          <div className="hero-badge">⚽ FIFA WORLD CUP 2026 · USA · CANADA · MEXICO</div>
          <h1>RAY WORLD CUP<br/>2026</h1>
          <p className="hero-sub">Torneo de Predicciones Oficial de Rayco · 104 partidos · 6 premios · Top 5 ganan</p>
        </div>
        {locked&&<div className="locked" style={{marginBottom:14}}>🔒 El torneo ya comenzó — registro cerrado.</div>}
        <div className="g2c" style={{alignItems:"start"}}>
          {!locked&&<RegView/>}
          <LoginView/>
        </div>
      </>)}
      {tab==="inicio"&&user&&(<div className="card">
        <div className="ctitle">👋 ¡Hola, {user.name}!</div>
        <p style={{color:"var(--mut)",marginBottom:14}}>{locked?"El torneo ya comenzó. ¡Sigue la clasificación!":"Carga tus predicciones antes de que empiece el torneo."}</p>
        <div className="fb" style={{gap:8,flexWrap:"wrap"}}>
          <button className="btn bg" onClick={()=>setTab("clasificacion")}>🏆 Ver Clasificación</button>
          {!locked&&<><button className="btn bg" onClick={()=>setTab("predicciones")}>📝 Predicciones</button>
          <button className="btn bg" onClick={()=>setTab("premios")}>🏅 Premios</button></>}
        </div>
      </div>)}

      {tab==="clasificacion"&&<LBView/>}
      {tab==="predicciones"&&(user?<PredsView/>:<div className="card"><p style={{color:"var(--mut)"}}>Inicia sesión primero.</p><br/><LoginView/></div>)}
      {tab==="premios"&&(user?<AwardsView/>:<div className="card"><p style={{color:"var(--mut)"}}>Inicia sesión primero.</p><br/><LoginView/></div>)}
      {tab==="miespacio"&&(user?<MyView/>:<div className="card"><p style={{color:"var(--mut)"}}>Inicia sesión primero.</p></div>)}

      {tab==="admin_login"&&(<div className="card" style={{maxWidth:380}}>
        <div className="ctitle">🔐 Panel de Administrador</div>
        <div className="fg"><label>Contraseña</label>
          <input type="password" value={ap} onChange={e=>setAp(e.target.value)} placeholder="Contraseña del organizador"
            onKeyDown={e=>{if(e.key==="Enter"){if(ap===PW){setAdmin(true);setTab("admin");flash("Bienvenido, admin 🔐")}else flash("Contraseña incorrecta","error")}}}/>
        </div>
        <button className="btn br" onClick={()=>{if(ap===PW){setAdmin(true);setTab("admin");flash("Bienvenido, admin 🔐")}else flash("Contraseña incorrecta","error");}}>Entrar</button>
        <p style={{marginTop:9,fontSize:".74rem",color:"var(--mut)"}}>Contraseña: <code>mundial2026admin</code></p>
      </div>)}
      {tab==="admin"&&admin&&<AdminView/>}
    </div>
  </div>);
}
