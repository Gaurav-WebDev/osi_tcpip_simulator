const LAYER_COLORS = {
  app: "#6d28d9",
  transport: "#0e7490",
  network: "#b45309",
  link: "#1d4ed8",
  physical: "#047857",
  error: "#dc2626"
};

const SVG_ICONS = {
  app: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  pres: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  sess: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  trans: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
  net: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>`,
  link: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  phys: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
};

const OSI_LAYERS = [
  {
    id: "app",
    name: "Application",
    role: "Message tayar karti hai",
    pdu: "Data",
    icon: SVG_ICONS.app,
    icoClass: "ico-app",
    family: "app",
    depth: 1,
    tcpMap: [0],
    simple: "Ye aapka app hai jo screen par dikhta hai. Yahan aapka type kiya hua text ek digital message ban kar bhejne ke liye ready hota hai.",
    whatsapp: "Aapne WhatsApp khola, 'Hi Mom! Ghar aa gaya' likha aur Send button dabaya.",
    post: "Jaise aapne saaf kagaz par apni chitti (letter) likh kar tayar ki.",
    terms: [
      { w: "Payload", m: "Aapka asli message (chitti ka content)" },
      { w: "Protocol", m: "Baat karne ke pakke rules (jaise HTTP ya WhatsApp)" }
    ]
  },
  {
    id: "pres",
    name: "Presentation",
    role: "Format & Lock (Encrypt)",
    pdu: "Data",
    icon: SVG_ICONS.pres,
    icoClass: "ico-app",
    family: "app",
    depth: 1,
    tcpMap: [0],
    simple: "Ye layer message ko aisi bhasha (format) mein badalti hai jo dono phone samjhein, aur us par taala (encryption) lagati hai taaki beech mein koi padh na sake.",
    whatsapp: "WhatsApp aapke chat ko End-to-End Encrypt karta hai—'Hi Mom!' secret code '#9xK!2' ban jata hai.",
    post: "Chitti ko dost ki bhasha mein likh kar ek locked security pouch mein band karna.",
    terms: [
      { w: "Encryption", m: "Message ko secret code mein badalna taaki koi chori se na padh sake" },
      { w: "UTF-8", m: "Text aur emojis ko computer format mein likhne ka tareeka" }
    ]
  },
  {
    id: "sess",
    name: "Session",
    role: "Baat shuru & track kare",
    pdu: "Data",
    icon: SVG_ICONS.sess,
    icoClass: "ico-app",
    family: "app",
    depth: 1,
    tcpMap: [0],
    simple: "Ye dono apps ke beech ek active connection shuru karti hai aur dhyan rakhti hai ki baat beech mein toot na jaye.",
    whatsapp: "WhatsApp check karta hai ki aap logged-in hain aur Mom ke chat ke saath line khuli hai.",
    post: "Jaise chitti bhejne se pehle dost ko phone par bolna: 'Main parcel bhej raha hoon, ready rehna!'",
    terms: [
      { w: "Session", m: "Dono apps ke beech chal rahi active baat-cheet (conversation)" }
    ]
  },
  {
    id: "trans",
    name: "Transport",
    role: "App Room # (Port) lagaye",
    pdu: "Segment",
    icon: SVG_ICONS.trans,
    icoClass: "ico-transport",
    family: "transport",
    depth: 2,
    tcpMap: [1],
    simple: "Bade data ko chhote tukdon mein baant-ti hai, upar Port Number (kaunse app ko dena hai) likhti hai, aur TCP mein har tukde ki safety check karti hai.",
    whatsapp: "WhatsApp TCP use karta hai taaki saare shabd sahi order mein pahunchein—koi shabd kho jaye to dobara bhejta hai!",
    post: "Box par Building ke andar ka Flat Number (Port #) likhna aur 'Signature Required' tracking lagana.",
    terms: [
      { w: "Port #", m: "Phone ke andar sahi app ka door number (jaise 443 = WhatsApp/HTTPS)" },
      { w: "TCP / UDP", m: "TCP = pakka aur safe; UDP = tez bina ruke" }
    ]
  },
  {
    id: "net",
    name: "Network",
    role: "IP Address (Rasta) likhe",
    pdu: "Packet",
    icon: SVG_ICONS.net,
    icoClass: "ico-network",
    family: "network",
    depth: 3,
    tcpMap: [2],
    simple: "Is layer par Aapka IP Address aur Destination IP Address likha jata hai, taaki internet ke Routers sahi shehar aur network tak rasta dikha sakein.",
    whatsapp: "Phone aapka IP (192.168.1.10) aur Server ka IP (93.184.216.34) box ke bahar chipka deta hai.",
    post: "Lifafe ke bahar poora Gali, Shehar aur Pin Code likhna taaki daakiya sahi shehar bhej sake.",
    terms: [
      { w: "IP Address", m: "Internet par har device ka global pata (ghar ke address jaisa)" },
      { w: "Router", m: "Traffic police jo IP padh kar sahi rasta chunta hai" }
    ]
  },
  {
    id: "link",
    name: "Data Link",
    role: "Local MAC & Error Seal",
    pdu: "Frame",
    icon: SVG_ICONS.link,
    icoClass: "ico-link",
    family: "link",
    depth: 4,
    tcpMap: [3],
    simple: "Sirf agle chhote step (jaise phone se ghar ke Wi-Fi tak) ke liye MAC Address lagati hai, aur aakhir mein ek Error Seal (FCS) lagati hai.",
    whatsapp: "Phone aapke packet par ghar ke Wi-Fi router ka MAC ID chipka kar Wi-Fi Frame banata hai.",
    post: "Local delivery scooter par parcel rakhna jo sirf aapke ghar se mohalle ke post office tak jata hai.",
    terms: [
      { w: "MAC Address", m: "Wi-Fi/LAN chip ka pakka ID, sirf agle local stop ke liye" },
      { w: "FCS Seal", m: "Ek math check jisse pata chalta hai ki rasta mein data kharab to nahi hua" }
    ]
  },
  {
    id: "phys",
    name: "Physical",
    role: "1s & 0s ko signal banaye",
    pdu: "Bits",
    icon: SVG_ICONS.phys,
    icoClass: "ico-physical",
    family: "physical",
    depth: 5,
    tcpMap: [3],
    simple: "Yahan koi box ya label nahi hota—sab kuch 1 aur 0 (Bits) mein badal kar bijli, light flashes, ya Wi-Fi radio waves ban kar hawa/wire mein chalta hai.",
    whatsapp: "Phone ka Wi-Fi antenna aapke message ko radio waves bana kar router ki taraf bhejta hai.",
    post: "Asli sadak, train ki patri, ya hawai jahaz jis par parcel chal kar jata hai.",
    terms: [
      { w: "Bits", m: "Sirf 1 aur 0—yahi ek bhasha hai jo wires aur Wi-Fi samajhte hain" }
    ]
  }
];

const TCP_LAYERS = [
  {
    id: "tcp-app",
    name: "Application",
    role: "Message, Lock & Session",
    pdu: "Data",
    icon: SVG_ICONS.app,
    icoClass: "ico-app",
    family: "app",
    depth: 1,
    osiMap: [0, 1, 2],
    simple: "Isne OSI ki upar ki 3 layers (Application, Presentation, Session) ko ek saath mila diya hai—message banana, lock lagana aur chat chalu rakhna sab yahan hota hai.",
    whatsapp: "Aapne Send dabaya—WhatsApp ne message ko secret code mein lock kiya aur chat session se bheja.",
    post: "Chitti likhna, us par privacy seal lagana aur bhejne ke liye ready karna.",
    terms: [
      { w: "Payload", m: "Aapka asli message" },
      { w: "Encryption", m: "Message par lock lagana taaki koi padh na sake" }
    ]
  },
  {
    id: "tcp-trans",
    name: "Transport",
    role: "Port # (TCP ya UDP)",
    pdu: "Segment",
    icon: SVG_ICONS.trans,
    icoClass: "ico-transport",
    family: "transport",
    depth: 2,
    osiMap: [3],
    simple: "Sahi app ka Door Number (Port #) lagati hai aur chunti hai ki safe delivery chahiye (TCP) ya bina ruke tez delivery (UDP).",
    whatsapp: "WhatsApp TCP chunta hai taaki message bilkul sahi salamat pahunche.",
    post: "Box par Flat Number likhna aur 'Signature Required' maangna.",
    terms: [
      { w: "Port #", m: "Receiver ke phone mein sahi app ka room number" },
      { w: "TCP / UDP", m: "TCP = safe & retry; UDP = tez, koi retry nahi" }
    ]
  },
  {
    id: "tcp-net",
    name: "Internet",
    role: "IP Address se rasta chune",
    pdu: "Packet",
    icon: SVG_ICONS.net,
    icoClass: "ico-network",
    family: "network",
    depth: 3,
    osiMap: [4],
    simple: "From-IP aur To-IP likhti hai taaki duniya bhar ke Routers aapke Packet ko sahi manzil tak pahuncha sakein.",
    whatsapp: "Phone aapka IP aur WhatsApp Server ka IP Packet par chipkata hai.",
    post: "Lifafe ke bahar poora Shehar aur Pin Code likhna.",
    terms: [
      { w: "IP Address", m: "Internet par device ka global pata" }
    ]
  },
  {
    id: "tcp-access",
    name: "Network Access",
    role: "Local MAC + Wire Signals",
    pdu: "Frame / Bits",
    icon: SVG_ICONS.phys,
    icoClass: "ico-physical",
    family: "link",
    depth: 5,
    osiMap: [5, 6],
    simple: "Data Link aur Physical ko milati hai—local MAC ID aur Error Seal laga kar data ko 1s & 0s (waves/bijli) mein badal kar bhejti hai.",
    whatsapp: "Packed message ko Wi-Fi radio waves bana kar ghar ke router par bhejti hai.",
    post: "Local mail scooter par rakhna aur sadak par nikal jana.",
    terms: [
      { w: "MAC Address", m: "Sirf agle local stop ke liye device ID" },
      { w: "Bits", m: "Asli 1s aur 0s jo hawa ya cable mein travel karte hain" }
    ]
  }
];

const SCENARIOS = {
  whatsapp: {
    payload: "Hi Mom! Ghar aa gaya",
    protocol: "tcp",
    medium: "wifi",
    appName: "WhatsApp (HTTPS)",
    senderName: "Aapka Phone",
    receiverName: "Mom ka Phone",
    shortSender: "Phone",
    shortReceiver: "Mom",
    dstPort: 443
  },
  http: {
    payload: "Open google.com",
    protocol: "tcp",
    medium: "copper",
    appName: "Browser (HTTP)",
    senderName: "Aapka Laptop",
    receiverName: "Web Server",
    shortSender: "Laptop",
    shortReceiver: "Web",
    dstPort: 80
  },
  email: {
    payload: "Happy Birthday Alex!",
    protocol: "tcp",
    medium: "fiber",
    appName: "Email App (SMTP)",
    senderName: "Aapka PC",
    receiverName: "Mail Server",
    shortSender: "PC",
    shortReceiver: "Mail",
    dstPort: 587
  },
  game: {
    payload: "Player1: Jump!",
    protocol: "udp",
    medium: "fiber",
    appName: "Online Game (UDP)",
    senderName: "Aapka Console",
    receiverName: "Game Server",
    shortSender: "Console",
    shortReceiver: "Game",
    dstPort: 27015
  }
};

const GLOSSARY = [
  { term: "Encapsulation (Packing)", def: "Sender ke taraf har layer par message ko ek naye box/lifafe ke andar rakhna (upar se niche jate waqt)." },
  { term: "Decapsulation (Unpacking)", def: "Receiver ke taraf ek-ek karke har box ko kholna aur label padhna (niche se upar jate waqt)." },
  { term: "Payload", def: "Aapka asli message (jaise 'Hi Mom!') bina kisi extra label ke." },
  { term: "Port Number", def: "Device ke andar sahi app ka door number (jaise WhatsApp/HTTPS ke liye 443, Website ke liye 80)." },
  { term: "IP Address", def: "Internet par device ka global pata (jaise 192.168.1.10) jisse Routers rasta dhoondhte hain." },
  { term: "MAC Address", def: "Network card ka pakka ID jo sirf agle local stop (Phone → Ghar ka Wi-Fi) ke liye kaam aata hai." },
  { term: "TCP vs UDP", def: "TCP check karta hai ki sab sahi pahuncha aur kho jaye to dobara bhejta hai (WhatsApp/Web). UDP bina ruke tez bhejta hai (Live Games)." },
  { term: "Router", def: "Smart traffic director jo IP address padh kar Packet ko sahi network par bhejta hai." },
  { term: "Switch / Wi-Fi AP", def: "Local device jo aas-paas ke phones/PCs ko MAC address se jodta hai." },
  { term: "FCS (Error Seal)", def: "Data Link Frame ke end mein laga ek math check jisse wire glitch/kharaabi turant pakdi jati hai." }
];

const QUIZ_QUESTIONS = [
  {
    q: "Post Office example mein 'IP Address' kiske jaisa hota hai?",
    options: ["Flat/Room number", "Poora Gali, Shehar aur Pin Code ka pata", "Andar rakha kagaz", "Delivery sadak"],
    answer: 1,
    why: "IP Address poori duniya mein sahi device tak rasta dikhata hai—bilkul poore shehar aur gali ke address ki tarah."
  },
  {
    q: "'Port Number' (jaise 443 WhatsApp ke liye) kiske jaisa hota hai?",
    options: ["Building ke andar sahi app ka room/flat number", "Wi-Fi ka antenna", "Cable ki motai", "Router ka brand"],
    answer: 0,
    why: "IP phone tak pahunchata hai, aur Port Number batata hai ki phone ke andar WhatsApp, Browser ya Game mein se kise dena hai!"
  },
  {
    q: "WhatsApp text chat mein UDP ki jagah TCP kyun use hota hai?",
    options: [
      "TCP har message ki safety check karta hai aur kho jaye to dobara bhejta hai",
      "TCP mein IP address ki zaroorat nahi hoti",
      "TCP bina encryption ke chalta hai",
      "TCP sirf copper wire par chalta hai"
    ],
    answer: 0,
    why: "TCP pakki aur sahi order mein delivery deta hai, isliye chat aur websites isey use karte hain."
  },
  {
    q: "Agar aap Wi-Fi band kar dein ya cable nikaal dein, to kaunsi layer sabse pehle rukegi?",
    options: ["Application", "Transport", "Network", "Physical"],
    answer: 3,
    why: "Physical layer wires, light aur Wi-Fi radio waves ko sambhalti hai."
  },
  {
    q: "Kaunsi layer aapke WhatsApp chat par taala (Encryption) lagati hai?",
    options: ["Presentation (ya TCP/IP Application)", "Physical", "Data Link", "Network"],
    answer: 0,
    why: "Encryption aur formatting OSI mein Presentation layer par hoti hai (TCP/IP mein Application ke andar)."
  },
  {
    q: "'Encapsulation' ka matlab kya hota hai?",
    options: [
      "Purane messages delete karna",
      "Upar se niche jate waqt har layer par message ko ek naye label wale box mein pack karna",
      "Router band karna",
      "Phone restart karna"
    ],
    answer: 1,
    why: "Har layer apna useful label (Port, IP, MAC) jodne ke liye naya wrapper chadhhati hai."
  },
  {
    q: "Fast online games aksar UDP kyun use karte hain?",
    options: [
      "UDP super fast hai aur purani miss hui move ka intezaar nahi karta",
      "UDP har packet ko do baar check karta hai",
      "UDP bina bijli chalta hai",
      "UDP video compress karta hai"
    ],
    answer: 0,
    why: "Live game mein purani half-second pehle ki move dobara bhejne se zyada zaroori hai tez speed."
  },
  {
    q: "Agar wire glitch ki wajah se koi bit kharab ho jaye, to receiver ko kaise pata chalta hai?",
    options: [
      "Data Link ka FCS (Error Seal) math check fail ho jata hai",
      "Keyboard beep bajata hai",
      "Browser andaaza lagata hai",
      "Router IP delete kar deta hai"
    ],
    answer: 0,
    why: "Data Link Frame ke aakhir mein FCS seal hoti hai jo kharab bits ko turant pakad leti hai."
  }
];

const state = {
  model: "osi",
  journey: "full",
  protocol: "tcp",
  medium: "wifi",
  scenarioKey: "whatsapp",
  glitch: false,
  stepIndex: -1,
  playing: false,
  speedMs: 1400,
  timer: null,
  inspected: null,
  selectedBox: null,
  mobileTab: "sender",
  mobileView: "packet",
  comparedMap: null,
  quizIdx: 0,
  quizScore: 0,
  quizAnswered: false
};

const $ = (id) => document.getElementById(id);

function getLayers() { return state.model === "osi" ? OSI_LAYERS : TCP_LAYERS; }
function getPayload() { return $("messageInput").value.trim() || "Hi Mom! Ghar aa gaya"; }
function getMediumName() {
  return state.medium === "fiber" ? "Fiber Light" : state.medium === "copper" ? "Copper Wire" : "Wi-Fi Radio";
}

function buildTimeline() {
  const layers = getLayers();
  const steps = [];
  const sc = SCENARIOS[state.scenarioKey];
  const isTcp = state.protocol === "tcp";

  if (state.journey === "full" || state.journey === "send") {
    layers.forEach((l, idx) => {
      const yPos = 24 + (idx / Math.max(1, layers.length - 1)) * 34;
      steps.push({
        type: "sender",
        layerIdx: idx,
        depth: l.depth,
        family: l.family,
        pdu: l.pdu,
        badge: `${sc.senderName.toUpperCase()} · ${l.name.toUpperCase()}`,
        title: `${idx + 1}. ${l.name} — ${l.role}`,
        text: l.simple,
        whatsapp: l.whatsapp,
        post: l.post,
        terms: l.terms,
        status: "ok",
        svgNode: "svgNodeSender",
        pktPos: [82, Math.round(yPos)],
        pktLabel: l.pdu.split(" ")[0].toUpperCase(),
        screenText: idx === layers.length - 1 ? "SENDING" : "PACKING"
      });
    });
  }

  if (state.journey === "full") {
    steps.push({
      type: "wire",
      depth: 5,
      family: "link",
      pdu: "Frame",
      badge: "HOP 1 · WI-FI / LOCAL SWITCH",
      title: "Message aapke phone se ghar ke Wi-Fi / Switch tak pahuncha",
      text: `Signals ${getMediumName()} se chal kar local Wi-Fi/Switch tak pahunche. Yahan MAC address padh kar Frame ko Router ke paas bheja gaya.`,
      whatsapp: "Aapke phone ki Wi-Fi waves kamre mein rakhe router box tak pahunch gayin.",
      post: "Local mail scooter ne aapka parcel mohalle ke post office mein drop kar diya.",
      terms: [
        { w: "Switch / Wi-Fi", m: "Ghar ya office ke andar devices ko jodne wala local box" },
        { w: "MAC Address", m: "Sirf is chhote local hop ke liye device ki pehchaan" }
      ],
      status: "ok",
      svgNode: "svgNodeSwitch",
      svgWire: "svgWire1",
      pktPos: [305, 42],
      pktLabel: "FRAME",
      screenText: "SENT"
    });

    steps.push({
      type: "wire",
      depth: 5,
      family: state.glitch ? "error" : "network",
      pdu: "Packet",
      badge: state.glitch ? "WIRE GLITCH!" : "HOP 2 · INTERNET ROUTER",
      title: state.glitch ? "Raste mein noise se ek bit kharab ho gaya!" : "Router ne IP padh kar internet par aage bheja",
      text: state.glitch
        ? "Router ne Packet aage bheja, par achanak wire/signal noise se ek '1' galti se '0' ban gaya!"
        : "Router ne Destination IP (93.184.216.34) dekha aur Packet ko sahi network ke raste aage bhej diya.",
      whatsapp: state.glitch
        ? "Bahar kharab signal ki wajah se message ka ek chhota hissa raste mein corrupt ho gaya!"
        : "Internet routers aapke encrypted WhatsApp packet ko milliseconds mein dusre shehar bhej dete hain.",
      post: state.glitch
        ? "Baarish ki wajah se highway par parcel ke upar likha code thoda dhundhla ho gaya."
        : "Highway sorting hub ne City aur Pin Code padh kar parcel ko sahi express truck par chadha diya.",
      terms: [
        { w: "Router", m: "Jo IP address padh kar internet par sahi rasta chunta hai" },
        { w: "Bit Error", m: "Jab signal noise se galti se 1 ka 0 ya 0 ka 1 ho jaye" }
      ],
      status: state.glitch ? "error" : "ok",
      svgNode: "svgNodeRouter",
      svgWire: state.glitch ? "svgWire3" : "svgWire2",
      pktPos: [470, 42],
      pktLabel: state.glitch ? "GLITCH!" : "PACKET",
      screenText: "SENT"
    });
  }

  if (state.journey === "full" || state.journey === "receive") {
    if (state.journey === "full" && state.glitch) {
      const linkIdx = state.model === "osi" ? 5 : 3;
      const transIdx = state.model === "osi" ? 3 : 1;

      steps.push({
        type: "receiver",
        layerIdx: linkIdx,
        depth: 4,
        family: "error",
        pdu: "Damaged Frame",
        badge: `${sc.receiverName.toUpperCase()} · GLITCH PAKDA GAYA`,
        title: "Error Seal toot gayi! Kharab Frame ko rok diya gaya",
        text: "Receiver ne FCS Error Seal check ki, math match nahi hua—isliye usne kharab Frame ko wahin drop (delete) kar diya.",
        whatsapp: "Mom ke phone ne toote hue packet ko accept nahi kiya taaki screen par ajeeb kachra text na dikhe.",
        post: "Post office ne dekha ki parcel ki security seal phati hui hai, isliye usey reject kar diya.",
        terms: [
          { w: "FCS Seal", m: "Math check jo turant bata deta hai ki data raste mein kharab hua hai" }
        ],
        status: "error",
        svgNode: "svgNodeReceiver",
        svgWire: "svgWire3",
        pktPos: [678, 52],
        pktLabel: "DROPPED",
        screenText: "ERROR"
      });

      if (isTcp) {
        steps.push({
          type: "sender",
          layerIdx: transIdx,
          depth: 2,
          family: "transport",
          pdu: "Segment (Retry)",
          badge: "TCP AUTO-RECOVERY",
          title: "Koi confirmation nahi aaya — TCP ne khud dobara bheja!",
          text: "Kyunki TCP pakki delivery ki guarantee deta hai, thodi der intezaar karke aapke phone ne khud ek naya saaf copy bhej diya.",
          whatsapp: "WhatsApp ne peeche se khud retry kiya—isliye single tick kuch second baad double tick ban jata hai!",
          post: "Jab delivery receipt wapas nahi aayi, to aapne chitti ki ek nayi copy phir se post kar di.",
          terms: [
            { w: "ACK (Receipt)", m: "Receiver ka chhota reply: 'Haan, mujhe sahi salamat mil gaya!'" }
          ],
          status: "ok",
          svgNode: "svgNodeSender",
          pktPos: [82, 42],
          pktLabel: "RETRY",
          screenText: "RESEND"
        });

        steps.push({
          type: "wire",
          depth: 5,
          family: "physical",
          pdu: "Bits",
          badge: "SAHI RETRY",
          title: "Nayi saaf copy bina kisi glitch ke pahunch rahi hai",
          text: "Dubara bheja gaya Frame Wi-Fi aur Routers se bilkul saaf guzar kar receiver tak pahunchta hai.",
          whatsapp: "Naya WhatsApp packet bina kharaabi ke Mom ke phone par pahunch gaya.",
          post: "Naya replacement parcel sahi salamat manzil ke post office pahunch gaya.",
          terms: [{ w: "Retransmit", m: "Kharabi ke baad naya saaf data dobara bhejna" }],
          status: "ok",
          svgNode: "svgNodeRouter",
          svgWire: "svgWire3",
          pktPos: [470, 42],
          pktLabel: "OK!",
          screenText: "SENT"
        });

        for (let i = layers.length - 1; i >= 0; i--) {
          const l = layers[i];
          const yPos = 24 + (i / Math.max(1, layers.length - 1)) * 34;
          steps.push({
            type: "receiver",
            layerIdx: i,
            depth: Math.max(0, l.depth - 1),
            family: l.family,
            pdu: l.pdu,
            badge: `${sc.receiverName.toUpperCase()} · ${l.name.toUpperCase()}`,
            title: i === 0 ? `Pahunch Gaya: "${getPayload()}"!` : `${l.name} box khul raha hai (Unpacking)`,
            text: i === 0
              ? `Saare boxes khul gaye! ${sc.receiverName} ki screen par aapka asli message dikh gaya.`
              : `${sc.receiverName} ne ${l.name} ka label padha, us box ko hataya aur andar ka saman upar bheja.`,
            whatsapp: i === 0
              ? `Mom ke phone par notification baji aur dikha: "${getPayload()}" (Double Blue Ticks!).`
              : `Mom ke phone ne ${l.name} wali layer ko aaram se unwrap kiya.`,
            post: i === 0
              ? "Dost ne aakhiri lifafa khola aur aapki asli chitti padh li!"
              : `${l.name} wala bahari lifafa khol kar alag kiya.`,
            terms: l.terms,
            status: "ok",
            svgNode: "svgNodeReceiver",
            pktPos: [678, Math.round(yPos)],
            pktLabel: i === 0 ? "DONE!" : l.pdu.split(" ")[0].toUpperCase(),
            screenText: "SENT"
          });
        }
      } else {
        steps.push({
          type: "receiver",
          layerIdx: transIdx,
          depth: 0,
          family: "error",
          pdu: "Lost Datagram",
          badge: "UDP · MESSAGE KHO GAYA",
          title: "Kho gaya! UDP tez hai par kabhi dobara nahi bhejta",
          text: "UDP speed ke liye koi receipt ya retry nahi rakhta—isliye ye glitch wala message kho gaya. Lab Settings mein TCP chunein recovery dekhne ke liye!",
          whatsapp: "Isliye live video/games UDP use karte hain (1 frame chhoot jaye par rukna nahi), jabki WhatsApp chat TCP use karta hai!",
          post: "Bina tracking wale saste postcard jaisa—raste mein kho jaye to koi dobara nahi bhejta.",
          terms: [{ w: "UDP", m: "Super fast delivery jisme kho jane par koi retry nahi hota" }],
          status: "error",
          svgNode: "svgNodeReceiver",
          pktPos: [678, 42],
          pktLabel: "LOST",
          screenText: "NO ACK"
        });
      }
    } else {
      for (let i = layers.length - 1; i >= 0; i--) {
        const l = layers[i];
        const yPos = 24 + (i / Math.max(1, layers.length - 1)) * 34;
        steps.push({
          type: "receiver",
          layerIdx: i,
          depth: Math.max(0, l.depth - 1),
          family: l.family,
          pdu: l.pdu,
          badge: `${sc.receiverName.toUpperCase()} · ${l.name.toUpperCase()}`,
          title: i === 0 ? `Pahunch Gaya: "${getPayload()}"!` : `${l.name} box khul raha hai (Unpacking)`,
          text: i === 0
            ? `Saare boxes khul chuke hain! ${sc.receiverName} par aapka asli message dikh gaya.`
            : `${sc.receiverName} ne ${l.name} ka label padha, us wrapper ko hataya aur andar ka box upar wali layer ko diya.`,
          whatsapp: i === 0
            ? `Mom ke phone par ding baji aur message dikha: "${getPayload()}"!`
            : `Mom ke phone ne ${l.name} wala box khol diya.`,
          post: i === 0
            ? "Dost ne aakhiri kagaz nikala aur aapki poori chitti padh li!"
            : `${l.name} wala bahari lifafa khol kar alag rakh diya.`,
          terms: l.terms,
          status: "ok",
          svgNode: "svgNodeReceiver",
          svgWire: i === layers.length - 1 && state.journey === "full" ? "svgWire3" : null,
          pktPos: [678, Math.round(yPos)],
          pktLabel: i === 0 ? "DONE!" : l.pdu.split(" ")[0].toUpperCase(),
          screenText: "SENT"
        });
      }
    }
  }

  return steps;
}

let timeline = buildTimeline();

function rebuildTimeline(resetStep = false) {
  timeline = buildTimeline();
  if (resetStep) {
    stopPlayback();
    state.stepIndex = -1;
    state.inspected = null;
  } else if (state.stepIndex >= timeline.length) {
    state.stepIndex = timeline.length - 1;
  }
  renderAll();
}

function stopPlayback() {
  state.playing = false;
  clearInterval(state.timer);
  state.timer = null;
}

function togglePlay() {
  if (state.playing) {
    stopPlayback();
    renderControls();
    return;
  }
  if (state.stepIndex >= timeline.length - 1) state.stepIndex = -1;
  state.playing = true;
  state.inspected = null;
  if (state.stepIndex < 0) stepForward();
  state.timer = setInterval(() => {
    if (state.stepIndex < timeline.length - 1) stepForward();
    else { stopPlayback(); renderControls(); }
  }, state.speedMs);
  renderControls();
}

function stepForward() {
  if (state.stepIndex < timeline.length - 1) {
    state.stepIndex += 1;
    state.inspected = null;
    syncMobileTab();
    renderAll();
  } else {
    stopPlayback();
    renderControls();
  }
}

function stepBackward() {
  state.inspected = null;
  if (state.stepIndex > 0) {
    state.stepIndex -= 1;
    syncMobileTab();
  } else {
    state.stepIndex = -1;
  }
  renderAll();
}

function resetSimulation() {
  stopPlayback();
  state.stepIndex = -1;
  state.inspected = null;
  state.selectedBox = null;
  renderAll();
}

function syncMobileTab() {
  const cur = timeline[state.stepIndex];
  if (cur && (cur.type === "sender" || cur.type === "receiver") && window.innerWidth <= 760 && state.journey === "full") {
    state.mobileTab = cur.type;
  }
}

function renderAll() {
  renderControls();
  renderSvgStage();
  renderStacks();
  renderStoryCard();
  renderNestedPacket();
  renderSignalWave();
  renderMobileView();
}

function renderMobileView() {
  const isPhone = window.innerWidth <= 760;
  const packetPanel = document.querySelector(".col-packet");
  const stacksPanel = document.querySelector(".col-stacks");
  if (!packetPanel || !stacksPanel) return;

  if (!isPhone) {
    packetPanel.classList.remove("mobile-panel-hidden");
    stacksPanel.classList.remove("mobile-panel-hidden");
    return;
  }

  packetPanel.classList.toggle("mobile-panel-hidden", state.mobileView !== "packet");
  stacksPanel.classList.toggle("mobile-panel-hidden", state.mobileView !== "stacks");
  document.querySelectorAll(".mv-btn").forEach((btn) => {
    const active = btn.dataset.view === state.mobileView;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function renderControls() {
  const cur = timeline[state.stepIndex];
  const total = timeline.length;
  const done = state.stepIndex === total - 1 && (!cur || cur.status !== "error");

  $("playBtn").classList.toggle("playing", state.playing);
  $("playIcon").textContent = state.playing ? "⏸" : "▶";
  $("playLabel").textContent = state.playing ? "Pause" : state.stepIndex >= total - 1 ? "Phir Dekhein" : "Play";
  $("prevBtn").disabled = state.stepIndex < 0;
  $("nextBtn").disabled = state.stepIndex >= total - 1;

  if (state.stepIndex < 0) {
    $("stepCounter").textContent = `Ready (${total} steps)`;
    $("progressBar").style.width = "0%";
  } else if (done) {
    $("stepCounter").textContent = `Pahunch Gaya! ${total}/${total}`;
    $("progressBar").style.width = "100%";
  } else {
    $("stepCounter").textContent = `Step ${state.stepIndex + 1}/${total}`;
    $("progressBar").style.width = `${Math.round(((state.stepIndex + 1) / total) * 100)}%`;
  }
}

function renderSvgStage() {
  const sc = SCENARIOS[state.scenarioKey];
  const cur = timeline[state.stepIndex];
  ["svgNodeSender", "svgNodeSwitch", "svgNodeRouter", "svgNodeReceiver"].forEach((id) =>
    $(id).classList.remove("active", "done", "error")
  );
  ["svgWire1", "svgWire2", "svgWire3"].forEach((id) => $(id).classList.remove("active", "error"));

  $("svgSenderLabel").textContent = sc.senderName;
  $("svgReceiverLabel").textContent = sc.receiverName;
  $("svgMediumText").textContent = getMediumName();

  const pkt = $("svgPacket");
  const pktRect = pkt.querySelector("rect");

  if (!cur) {
    pkt.setAttribute("opacity", "0");
    $("svgSenderScreen").textContent = "READY";
    $("svgReceiverScreen").textContent = "WAITING";
    $("svgReceiverBadge").textContent = "";
    renderMobileHop(null, sc, false);
    return;
  }

  if (cur.svgNode) $(cur.svgNode).classList.add(cur.status === "error" ? "error" : "active");
  if (cur.svgWire) $(cur.svgWire).classList.add(cur.status === "error" ? "error" : "active");

  pkt.setAttribute("opacity", "1");
  pkt.setAttribute("transform", `translate(${cur.pktPos[0]}, ${cur.pktPos[1]})`);
  pktRect.setAttribute("fill", LAYER_COLORS[cur.family] || "#2563eb");
  $("svgPacketText").textContent = cur.pktLabel;
  $("svgSenderScreen").textContent = cur.screenText || "PACKING";

  const finalDone = state.stepIndex === timeline.length - 1 && cur.status !== "error";
  $("svgReceiverScreen").textContent = finalDone ? "MIL GAYA!" : cur.status === "error" ? "ERROR" : "UNPACK";
  $("svgReceiverBadge").textContent = finalDone ? "✓ DELIVERED!" : cur.status === "error" ? "✕ LOST" : "";

  if (finalDone) {
    $("svgNodeSender").classList.add("done");
    $("svgNodeReceiver").classList.add("done");
  }

  renderMobileHop(cur, sc, finalDone);
}

function renderMobileHop(cur, sc, finalDone) {
  const mapNode = { svgNodeSender: "mNodeSender", svgNodeSwitch: "mNodeSwitch", svgNodeRouter: "mNodeRouter", svgNodeReceiver: "mNodeReceiver" };
  const mapWire = { svgWire1: "mWire1", svgWire2: "mWire2", svgWire3: "mWire3" };

  Object.values(mapNode).forEach((id) => $(id).classList.remove("active", "done", "error"));
  Object.values(mapWire).forEach((id) => $(id).classList.remove("active", "error"));

  $("mSenderLabel").textContent = sc.shortSender;
  $("mSwitchLabel").textContent = state.medium === "wifi" ? "Wi-Fi" : "Switch";
  $("mReceiverLabel").textContent = sc.shortReceiver;
  $("mHopMedium").textContent = getMediumName();

  const pill = $("mHopPill");
  pill.className = "m-hop-pill";

  if (!cur) {
    pill.textContent = "READY";
    return;
  }

  if (cur.svgNode && mapNode[cur.svgNode]) $(mapNode[cur.svgNode]).classList.add(cur.status === "error" ? "error" : "active");
  if (cur.svgWire && mapWire[cur.svgWire]) $(mapWire[cur.svgWire]).classList.add(cur.status === "error" ? "error" : "active");

  if (finalDone) {
    $("mNodeSender").classList.add("done");
    $("mNodeReceiver").classList.add("done");
    pill.classList.add("done");
    pill.textContent = "MIL GAYA ✓";
  } else if (cur.status === "error") {
    pill.classList.add("error");
    pill.textContent = cur.pktLabel;
  } else {
    pill.textContent = cur.pktLabel;
  }
}

function renderStacks() {
  const sc = SCENARIOS[state.scenarioKey];
  const layers = getLayers();
  const cur = timeline[state.stepIndex];

  $("modelTitle").textContent = state.model === "osi" ? "OSI 7-Layer Stack" : "TCP/IP 4-Layer Stack";
  $("senderCap").textContent = `${sc.senderName.toUpperCase()} (PACKING ↓)`;
  $("receiverCap").textContent = `${sc.receiverName.toUpperCase()} (UNPACKING ↑)`;

  const showSender = state.journey === "full" || state.journey === "send";
  const showReceiver = state.journey === "full" || state.journey === "receive";

  $("senderCol").style.display = showSender ? "flex" : "none";
  $("receiverCol").style.display = showReceiver ? "flex" : "none";
  $("stacksPair").classList.toggle("single", !(showSender && showReceiver));

  const isMobile = window.innerWidth <= 760;
  $("mobileTabs").style.display = showSender && showReceiver && isMobile ? "inline-flex" : "none";
  if (showSender && showReceiver && isMobile) {
    $("senderCol").classList.toggle("mobile-hidden", state.mobileTab !== "sender");
    $("receiverCol").classList.toggle("mobile-hidden", state.mobileTab !== "receiver");
  } else {
    $("senderCol").classList.remove("mobile-hidden");
    $("receiverCol").classList.remove("mobile-hidden");
  }
  document.querySelectorAll(".m-tab").forEach((t) => t.classList.toggle("active", t.dataset.side === state.mobileTab));

  const visitedS = new Set(), visitedR = new Set(), errS = new Set(), errR = new Set();
  for (let i = 0; i <= state.stepIndex; i++) {
    const s = timeline[i];
    if (!s) continue;
    if (s.type === "sender") (s.status === "error" ? errS : visitedS).add(s.layerIdx);
    if (s.type === "receiver") (s.status === "error" ? errR : visitedR).add(s.layerIdx);
  }

  fillStack("senderLayers", "sender", layers, cur, visitedS, errS);
  fillStack("receiverLayers", "receiver", layers, cur, visitedR, errR);
}

function fillStack(id, side, layers, cur, visitedSet, errorSet) {
  const box = $(id);
  box.innerHTML = "";
  layers.forEach((l, idx) => {
    const isCurrent = cur && cur.type === side && cur.layerIdx === idx;
    const isErr = (isCurrent && cur.status === "error") || errorSet.has(idx);
    const isDone = !isCurrent && !isErr && visitedSet.has(idx);
    const isInspected = state.inspected && state.inspected.side === side && state.inspected.layerIdx === idx;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "layer-btn";
    if (isErr) btn.classList.add("error");
    else if (isCurrent) btn.classList.add("active");
    else if (isDone) btn.classList.add("done");
    if (isInspected) btn.classList.add("inspected");

    const pill = isErr ? "DROP" : isCurrent ? "ABHI" : isDone ? "DONE" : l.pdu.split(" ")[0].toUpperCase();
    btn.innerHTML = `
      <span class="layer-ico ${l.icoClass}" aria-hidden="true">${l.icon}</span>
      <span>
        <span class="layer-title">${idx + 1}. ${l.name}</span>
        <span class="layer-role">${l.role}</span>
      </span>
      <span class="layer-pill">${pill}</span>
    `;
    btn.addEventListener("click", () => {
      state.inspected = { side, layerIdx: idx };
      renderStacks();
      renderStoryCard();
      if (window.innerWidth <= 760) {
        $("storyCard").scrollIntoView?.({ behavior: "smooth", block: "nearest" });
      }
    });
    box.appendChild(btn);
  });
}

function renderStoryCard() {
  const card = $("storyCard");
  const badge = $("storyBadge");
  card.classList.remove("done", "error");
  badge.className = "story-badge";

  if (state.inspected) {
    const layers = getLayers();
    const l = layers[state.inspected.layerIdx];
    badge.classList.add(l.family);
    badge.textContent = `LAYER ${state.inspected.layerIdx + 1} · ${l.name.toUpperCase()}`;
    $("storyPdu").textContent = `Data Unit: ${l.pdu}`;
    $("storyTitle").textContent = `${l.name} Layer — ${l.role}`;
    $("storyText").textContent = l.simple;
    $("exWhatsapp").textContent = l.whatsapp;
    $("exPost").textContent = l.post;
    renderTerms(l.terms);
    return;
  }

  const cur = timeline[state.stepIndex];
  const sc = SCENARIOS[state.scenarioKey];

  if (!cur) {
    badge.textContent = "SHURU KARNE KE LIYE READY";
    $("storyPdu").textContent = `App: ${sc.appName}`;
    $("storyTitle").textContent = `Dekhein "${getPayload()}" kaise ${sc.senderName} se ${sc.receiverName} tak jata hai!`;
    $("storyText").textContent = "Upar Play button dabaiye (ya Aage →). Bina scroll kiye saari packing, signal aur examples yahin ek screen par dikhenge!";
    $("exWhatsapp").textContent = `Aapne WhatsApp par "${getPayload()}" likh kar Send dabaya—ek tap ke peeche ye saare steps chalte hain!`;
    $("exPost").textContent = "Bilkul waise hi jaise chitti likh kar lifafon mein daalna, address likhna aur daak se bhejna.";
    renderTerms([
      { w: "Encapsulation", m: "Message ko ek ke andar ek box mein pack karna" },
      { w: "Decapsulation", m: "Receiver par ek-ek karke box kholna" }
    ]);
    return;
  }

  const finalDone = state.stepIndex === timeline.length - 1 && cur.status !== "error";
  if (finalDone) card.classList.add("done");
  else if (cur.status === "error") card.classList.add("error");

  badge.classList.add(cur.status === "error" ? "error" : cur.family);
  badge.textContent = cur.badge;
  $("storyPdu").textContent = `Data Unit: ${cur.pdu}`;
  $("storyTitle").textContent = cur.title;
  $("storyText").textContent = cur.text;
  $("exWhatsapp").textContent = cur.whatsapp;
  $("exPost").textContent = cur.post;
  renderTerms(cur.terms);
}

function renderTerms(terms) {
  $("stepTerms").innerHTML = (terms || [])
    .map((t) => `<div class="term-chip"><strong>${escapeHtml(t.w)}:</strong> ${escapeHtml(t.m)}</div>`)
    .join("");
}

function renderNestedPacket() {
  const cur = timeline[state.stepIndex];
  const payload = getPayload();
  const isTcp = state.protocol === "tcp";
  const sc = SCENARIOS[state.scenarioKey];

  const depth = cur ? cur.depth : state.journey === "receive" ? 4 : 0;
  const isErr = cur && cur.status === "error";

  let html = `
    <button type="button" class="nest-core" data-box="core">
      <span>AAPKA MESSAGE</span>
      <strong>"${escapeHtml(payload)}"</strong>
    </button>
  `;

  const wrappers = [];
  if (depth >= 1) wrappers.push({ key: "app", cls: "nest-app", label: "App Wrapper (Lock)", tag: sc.appName });
  if (depth >= 2) wrappers.push({ key: "transport", cls: "nest-transport", label: isTcp ? "TCP Box" : "UDP Box", tag: `Port ${sc.dstPort}` });
  if (depth >= 3) wrappers.push({ key: "network", cls: "nest-network", label: "IP Lifafa (Route)", tag: "93.184.216.34" });
  if (depth >= 4) wrappers.push({ key: "link", cls: isErr ? "nest-error" : "nest-link", label: isErr ? "Kharab Frame!" : "Local Frame + Seal", tag: isErr ? "FCS FAIL" : "MAC + FCS" });

  wrappers.forEach((w) => {
    const sel = state.selectedBox === w.key ? "selected" : "";
    html = `
      <div class="nest-box ${w.cls} ${sel}">
        <button type="button" class="nest-label" data-box="${w.key}">
          <span>${w.label}</span>
          <small>${w.tag}</small>
        </button>
        ${html}
      </div>
    `;
  });

  const stage = $("nestedPacketStage");
  stage.innerHTML = html;
  stage.querySelectorAll("[data-box]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      state.selectedBox = el.dataset.box;
      renderNestedPacket();
    });
  });

  $("overheadPill").textContent = depth === 0 ? "Sirf Message" : `${wrappers.length} box${wrappers.length > 1 ? "es" : ""} chadhaye`;

  const specs = {
    core: {
      title: "Aapka Original Message",
      tag: "PAYLOAD",
      why: "Ye aapka asli message hai—baaki saare boxes sirf ise sahi jagah pahunchane ke liye hain.",
      fields: [{ k: "Message", v: payload }, { k: "App", v: sc.appName }]
    },
    app: {
      title: "App & Lock Wrapper",
      tag: "LAYERS 5–7",
      why: "Text/emojis ko standard format mein badalta hai aur private chat par lock (encryption) lagata hai.",
      fields: [{ k: "Format", v: "UTF-8 Text" }, { k: "Security", v: state.scenarioKey === "whatsapp" ? "End-to-End Locked" : "Standard" }]
    },
    transport: {
      title: isTcp ? "TCP Safety Box" : "UDP Express Box",
      tag: "PORT #",
      why: "Port batata hai ki kaunsa app kholega; TCP har piece ko number deta hai aur miss hone par retry karta hai.",
      fields: [{ k: "Door # (Port)", v: `Port ${sc.dstPort}` }, { k: "Tarika", v: isTcp ? "Safe (ACK + Retry)" : "Fast (No Retry)" }]
    },
    network: {
      title: "Internet IP Lifafa",
      tag: "GLOBAL ROUTE",
      why: "Is par Sender aur Receiver dono ka IP Address likha hota hai taaki Routers rasta dikha sakein.",
      fields: [{ k: "From IP", v: "192.168.1.10" }, { k: "To IP", v: "93.184.216.34" }]
    },
    link: {
      title: "Local Frame + Error Seal",
      tag: "LOCAL HOP",
      why: "Agle local stop (Phone → Wi-Fi) ka MAC ID aur aakhir mein FCS Seal jo wire glitch pakadti hai.",
      fields: [{ k: "Local MAC", v: "AA:11 → CC:33" }, { k: "Error Seal", v: isErr ? "Tooti Hui!" : "Bilkul Sahi ✓" }]
    }
  };

  const activeKey = wrappers.some((w) => w.key === state.selectedBox)
    ? state.selectedBox
    : wrappers.length ? wrappers[wrappers.length - 1].key : "core";
  const info = specs[activeKey];
  $("boxNoteTitle").textContent = info.title;
  $("boxNoteTag").textContent = info.tag;
  $("boxNoteWhy").textContent = info.why;
  $("boxNoteFields").innerHTML = info.fields
    .map((f) => `<div class="box-field"><small>${escapeHtml(f.k)}</small><strong>${escapeHtml(f.v)}</strong></div>`)
    .join("");
}

function renderSignalWave() {
  const cur = timeline[state.stepIndex];
  const bits = [...getPayload().slice(0, 3)].map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");
  $("bitsText").textContent = bits || "01001000 01101001";

  const active = cur && cur.depth >= 5;
  const isErr = cur && cur.status === "error";
  $("signalHeadline").textContent = active
    ? isErr ? "Wire par glitch!" : `Live ${getMediumName()}:`
    : "Bits (1s & 0s):";

  const bitStr = bits.replace(/\s+/g, "").slice(0, 16);
  const w = 280, stepW = w / Math.max(1, bitStr.length);
  let path = "";

  if (state.medium === "wifi") {
    path = "M 0 14";
    [...bitStr].forEach((b, i) => {
      const x0 = i * stepW, amp = b === "1" ? 11 : 4;
      path += ` Q ${x0 + stepW * 0.25} ${14 - amp}, ${x0 + stepW * 0.5} 14 Q ${x0 + stepW * 0.75} ${14 + amp}, ${x0 + stepW} 14`;
    });
  } else {
    [...bitStr].forEach((b, i) => {
      const x0 = i * stepW, x1 = x0 + stepW, y = b === "1" ? 4 : 24;
      path += i === 0 ? `M ${x0} ${y} L ${x1} ${y}` : ` L ${x0} ${y} L ${x1} ${y}`;
    });
  }

  const color = isErr ? "#ef4444" : active ? (state.medium === "fiber" ? "#34d399" : "#38bdf8") : "#64748b";
  $("waveSvg").innerHTML = `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />`;
}

// Modals
function openModal(id) {
  $("modalBackdrop").hidden = false;
  $(id).hidden = false;
  if (id === "compareModal") renderMaps();
  if (id === "glossaryModal") { renderGlossary($("glossarySearch").value); $("glossarySearch").focus(); }
  if (id === "quizModal") renderQuiz();
}

function closeModals() {
  $("modalBackdrop").hidden = true;
  ["compareModal", "glossaryModal", "quizModal"].forEach((id) => ($(id).hidden = true));
}

function renderMaps() {
  const osiEl = $("osiMap"), tcpEl = $("tcpMap");
  osiEl.innerHTML = ""; tcpEl.innerHTML = "";

  OSI_LAYERS.forEach((l, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const hi = state.comparedMap && ((state.comparedMap.side === "osi" && state.comparedMap.idx === idx) || (state.comparedMap.side === "tcp" && TCP_LAYERS[state.comparedMap.idx].osiMap.includes(idx)));
    btn.className = `map-chip ${l.family === "link" || l.family === "physical" ? "access" : l.family} ${hi ? "highlighted" : ""}`;
    btn.textContent = `${idx + 1}. ${l.name} — ${l.role}`;
    btn.addEventListener("click", () => { state.comparedMap = { side: "osi", idx }; renderMaps(); });
    osiEl.appendChild(btn);
  });

  TCP_LAYERS.forEach((l, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const hi = state.comparedMap && ((state.comparedMap.side === "tcp" && state.comparedMap.idx === idx) || (state.comparedMap.side === "osi" && OSI_LAYERS[state.comparedMap.idx].tcpMap.includes(idx)));
    btn.className = `map-chip ${l.family === "link" ? "access" : l.family} ${hi ? "highlighted" : ""}`;
    btn.textContent = `${idx + 1}. ${l.name} — ${l.role}`;
    btn.addEventListener("click", () => { state.comparedMap = { side: "tcp", idx }; renderMaps(); });
    tcpEl.appendChild(btn);
  });

  if (!state.comparedMap) {
    $("mappingNote").textContent = "Upar kisi bhi layer par click karein uska partner dekhne ke liye!";
  } else if (state.comparedMap.side === "osi") {
    const o = OSI_LAYERS[state.comparedMap.idx], t = TCP_LAYERS[o.tcpMap[0]];
    $("mappingNote").textContent = `OSI ki "${o.name}" layer TCP/IP mein "${t.name}" ke andar aati hai.`;
  } else {
    const t = TCP_LAYERS[state.comparedMap.idx];
    $("mappingNote").textContent = `TCP/IP ki "${t.name}" in OSI layers ko milati hai: ${t.osiMap.map((i) => OSI_LAYERS[i].name).join(", ")}.`;
  }
}

function renderGlossary(filter = "") {
  const q = filter.trim().toLowerCase();
  const list = GLOSSARY.filter((g) => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
  $("glossaryList").innerHTML = list.length
    ? list.map((g) => `<div class="glossary-item"><strong>${escapeHtml(g.term)}</strong><p>${escapeHtml(g.def)}</p></div>`).join("")
    : `<p style="color:#475569">Koi matching shabd nahi mila.</p>`;
}

function renderQuiz() {
  const q = QUIZ_QUESTIONS[state.quizIdx];
  $("quizScore").textContent = String(state.quizScore);
  $("quizTotal").textContent = String(QUIZ_QUESTIONS.length);
  $("quizQuestion").textContent = `Sawaal ${state.quizIdx + 1}: ${q.q}`;
  $("quizFeedback").hidden = true;
  $("nextQuizBtn").hidden = true;
  state.quizAnswered = false;

  const box = $("quizOptions");
  box.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      [...box.children].forEach((b, j) => {
        b.disabled = true;
        if (j === q.answer) b.classList.add("correct");
        else if (j === i) b.classList.add("wrong");
      });
      const ok = i === q.answer;
      if (ok) state.quizScore += 1;
      $("quizScore").textContent = String(state.quizScore);
      $("quizFeedback").hidden = false;
      $("quizFeedback").textContent = `${ok ? "✓ Bilkul Sahi!" : "✗ Thoda galat."} ${q.why}`;
      $("nextQuizBtn").hidden = false;
      $("nextQuizBtn").textContent = state.quizIdx < QUIZ_QUESTIONS.length - 1 ? "Agla Sawaal →" : "Final Score Dekhein";
    });
    box.appendChild(btn);
  });
}

function applyScenario(key) {
  const s = SCENARIOS[key];
  if (!s) return;
  state.scenarioKey = key;
  state.protocol = s.protocol;
  state.medium = s.medium;
  $("messageInput").value = s.payload;
  $("protocolSelect").value = s.protocol;
  $("mediumSelect").value = s.medium;
  document.querySelectorAll(".sc-pill").forEach((b) => b.classList.toggle("active", b.dataset.scenario === key));
  rebuildTimeline(true);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Event listeners
$("playBtn").addEventListener("click", togglePlay);
$("nextBtn").addEventListener("click", () => { stopPlayback(); stepForward(); });
$("prevBtn").addEventListener("click", () => { stopPlayback(); stepBackward(); });
$("resetBtn").addEventListener("click", resetSimulation);

$("messageInput").addEventListener("input", () => {
  if (state.stepIndex >= 0) rebuildTimeline(false);
  else { renderStoryCard(); renderNestedPacket(); renderSignalWave(); }
});

$("optionsBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  const pop = $("optionsPopover");
  pop.hidden = !pop.hidden;
  $("optionsBtn").setAttribute("aria-expanded", String(!pop.hidden));
});

document.addEventListener("click", (e) => {
  const pop = $("optionsPopover");
  if (!pop.hidden && !pop.contains(e.target) && e.target !== $("optionsBtn")) {
    pop.hidden = true;
    $("optionsBtn").setAttribute("aria-expanded", "false");
  }
});

$("journeySelect").addEventListener("change", (e) => { state.journey = e.target.value; rebuildTimeline(true); });
$("protocolSelect").addEventListener("change", (e) => { state.protocol = e.target.value; rebuildTimeline(true); });
$("mediumSelect").addEventListener("change", (e) => { state.medium = e.target.value; rebuildTimeline(false); });
$("glitchToggle").addEventListener("change", (e) => { state.glitch = e.target.checked; rebuildTimeline(true); });

document.querySelectorAll(".segment").forEach((b) => {
  b.addEventListener("click", () => {
    state.model = b.dataset.model;
    document.querySelectorAll(".segment").forEach((x) => x.classList.toggle("active", x === b));
    rebuildTimeline(true);
  });
});

document.querySelectorAll(".sc-pill").forEach((b) => b.addEventListener("click", () => applyScenario(b.dataset.scenario)));

document.querySelectorAll(".speed-btn").forEach((b) => {
  b.addEventListener("click", () => {
    state.speedMs = Number(b.dataset.speed);
    document.querySelectorAll(".speed-btn").forEach((x) => x.classList.toggle("active", x === b));
    if (state.playing) { stopPlayback(); togglePlay(); }
  });
});

document.querySelectorAll(".m-tab").forEach((t) => {
  t.addEventListener("click", () => { state.mobileTab = t.dataset.side; renderStacks(); });
});

document.querySelectorAll(".mv-btn").forEach((b) => {
  b.addEventListener("click", () => { state.mobileView = b.dataset.view; renderMobileView(); });
});

$("compareBtn").addEventListener("click", () => openModal("compareModal"));
$("glossaryBtn").addEventListener("click", () => openModal("glossaryModal"));
$("quizBtn").addEventListener("click", () => openModal("quizModal"));
$("modalBackdrop").addEventListener("click", closeModals);
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeModals));
$("glossarySearch").addEventListener("input", (e) => renderGlossary(e.target.value));

$("nextQuizBtn").addEventListener("click", () => {
  if (state.quizIdx < QUIZ_QUESTIONS.length - 1) { state.quizIdx += 1; renderQuiz(); }
  else {
    $("quizQuestion").textContent = `Quiz Poora Hua! Score: ${state.quizScore} / ${QUIZ_QUESTIONS.length}`;
    $("quizOptions").innerHTML = "";
    $("quizFeedback").hidden = false;
    $("quizFeedback").textContent = state.quizScore >= 6 ? "Shabaash! Aapko networking ke basics bilkul clear ho gaye." : "Acha prayas! Ek baar WhatsApp journey dobara Play karke try karein.";
    $("nextQuizBtn").hidden = true;
  }
});

$("restartQuizBtn").addEventListener("click", () => { state.quizIdx = 0; state.quizScore = 0; renderQuiz(); });

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
  if (e.key === "Escape") { closeModals(); $("optionsPopover").hidden = true; }
  else if (e.key === " ") { e.preventDefault(); togglePlay(); }
  else if (e.key === "ArrowRight") { e.preventDefault(); stopPlayback(); stepForward(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); stopPlayback(); stepBackward(); }
  else if (e.key === "r" || e.key === "R") resetSimulation();
});

window.addEventListener("resize", () => { renderStacks(); renderMobileView(); });

renderAll();
renderGlossary();
