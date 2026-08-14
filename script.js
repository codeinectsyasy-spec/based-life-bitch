const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const toast=(msg)=>{const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window._toast);window._toast=setTimeout(()=>t.classList.remove("show"),2600)};
document.addEventListener("mousemove",e=>{const g=$(".cursor-glow");g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"});

let discovered=JSON.parse(localStorage.getItem("mj_discoveries")||"[]");
const discoveryNames=["FIRST SIGNAL","MIGUEL PROFILE","JUNINHO PROFILE","THE SYMBOL","THE CODE","GLOBAL EXPANSION","NORTHERN CODE","INCIDENT 07","INCIDENT 13","INCIDENT 31","ARCHIVE 003","THE SIGNAL","SECRET LAYER"];
function renderDiscoveries(){const box=$("#discoveries");box.innerHTML=discoveryNames.map((x,i)=>`<div class="${discovered.includes(x)?'unlocked':''}">${x}</div>`).join("");$("#recoveryText").textContent=`${discovered.length} / ${discoveryNames.length} DISCOVERIES`;$("#recoveryBar").style.width=Math.max(3,discovered.length/discoveryNames.length*100)+"%";$("#archivePct").textContent=Math.min(100,90+Math.floor(discovered.length/2))+"%"}
function unlock(name){if(!discovered.includes(name)){discovered.push(name);localStorage.setItem("mj_discoveries",JSON.stringify(discovered));renderDiscoveries();toast("DISCOVERY UNLOCKED // "+name)}}
renderDiscoveries();

const boot=["INITIALIZING ARCHIVE...","CHECKING NODE 001... OK","LOADING SYMBOL DATABASE... OK","RESTORING CORRUPTED FILES... 97%","FICTIONALITY PROTOCOL... ACTIVE","NETWORK STATUS... ONLINE","","> ACCESS GRANTED_"];
let bi=0;function bootNext(){if(bi<boot.length){$("#bootLog").textContent+=boot[bi++]+"\n";setTimeout(bootNext,180)}}bootNext();

setInterval(()=>{const d=new Date();$("#clock").textContent=d.toLocaleTimeString("en-GB")},1000);
$$(".node").forEach(n=>n.addEventListener("click",()=>{$("#nodeLabel").textContent=n.dataset.node;unlock(n.dataset.node.split(" — ")[1]||n.dataset.node);toast("NODE CONNECTED // "+n.dataset.node)}));
$$(".glyph-database button").forEach(b=>b.addEventListener("click",()=>{const [g,title,desc]=b.dataset.glyph.split("|");$("#glyphInfo").innerHTML=`<b style="color:#fff;font-size:20px">${g} — ${title}</b><br>${desc}`;unlock("NORTHERN CODE")}));
$$("[data-log]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.log)));
$$("[data-modal]").forEach(b=>b.addEventListener("click",()=>{unlock(b.dataset.modal.toUpperCase()+" PROFILE");openModal(b.dataset.modal)}));

const files={
"ARCHIVE_001":["FIRST CONTACT","ACCESS: PUBLIC\nDATE: 200X\n\nTwo names entered the same fictional record.\nNo further context was attached.\n\nTRACE: ORIGIN"],
"ARCHIVE_002":["THE NORTHERN SYMBOL","ACCESS: RESTRICTED\n\nA fictional glyph appears beside a fragmented note:\n\n\"MEMORY IS A NETWORK.\"\n\nSYMBOL STATUS: ARCHIVED"],
"ARCHIVE_003":["GLOBAL EXPANSION","ACCESS: CLASSIFIED\n\nNODE 01 → NODE 02 → NODE 03 → NODE 04 → NODE 05\n\nThe network has no factual existence. This is a narrative construct.\n\nSTATUS: EXPANDING"],
"ARCHIVE_004":["MIGUEL // JUNINHO","ACCESS: BLACK\n\nSUBJECTS: MG-001 / JN-002\nCONNECTION: CONFIRMED\n\n████████████████\nIDENTITY DATA REDACTED\n████████████████"],
"ARCHIVE_005":["THE FINAL CONNECTION","ACCESS: CLASSIFIED\n\nFILE CONTAINS ONLY ONE SENTENCE:\n\n\"Every trace leads somewhere.\""],
"ARCHIVE_013":["THE UNKNOWN FILE","ACCESS: BLACK\n\nINTEGRITY CHECK FAILED.\n\n03:17 / RED / SIGNAL / UNKNOWN\n\n████ DATA RECOVERY FAILED ████"]
};
function openModal(key){let title=key,body="NO RECORD FOUND."; if(files[key]){[title,body]=files[key]} else if(key==="miguel"){title="MIGUEL // MG-001";body="STATUS: ACTIVE\nFIRST SIGNAL: 200X\nKNOWN SYMBOLS: 03\n\nWithin the fictional mythology, Miguel is one of the two names at the center of the archive.\n\n> PROFILE COMPLETE"} else if(key==="juninho"){title="JUNINHO // JN-002";body="STATUS: ACTIVE\nFIRST CONTACT: 200X\nKNOWN LINKS: 07\n\nWithin the fictional mythology, Juninho is the second name around which the network expands.\n\n> PROFILE COMPLETE"} else {body=`RECORD: ${key}\nSTATUS: UNRESOLVED\n\nThe archive contains no factual evidence. This entry belongs exclusively to the fictional narrative.`}
$("#modalTag").textContent="CLASSIFIED // FICTION";$("#modalTitle").textContent=title;$("#modalBody").textContent=body;$("#modal").showModal();unlock(files[key]?key.replace("_"," "):key.toUpperCase())}
$("#closeModal").onclick=()=>$("#modal").close();
$$(".file-card").forEach(card=>card.addEventListener("click",()=>openModal(card.dataset.file)));
$("#search").addEventListener("input",filterFiles);$("#access").addEventListener("change",filterFiles);
function filterFiles(){const q=$("#search").value.toLowerCase(),level=$("#access").value;$$(".file-card").forEach(c=>{const ok=(c.textContent.toLowerCase().includes(q))&&(level==="ALL ACCESS"||c.dataset.level===level);c.style.display=ok?"":"none"})}

const signalMessages=["NO SIGNAL","SIGNAL DETECTED // 03:17","FREQUENCY: 87.13","ORIGIN: UNKNOWN","TRACE: NODE 03","SIGNAL LOCKED"];
let si=0;$("#signalBtn").onclick=()=>{si=(si+1)%signalMessages.length;$("#signalCode").textContent=signalMessages[si];$("#flash").classList.remove("active");void $("#flash").offsetWidth;$("#flash").classList.add("active");unlock("THE SIGNAL");toast(signalMessages[si])};

const commands={
HELP:"AVAILABLE: HELP STATUS SCAN TRACE DECRYPT NETWORK ARCHIVE CLEAR",
STATUS:"SYSTEM ONLINE // ARCHIVE 97% // NETWORK ACTIVE // UNKNOWN 03",
SCAN:"SCANNING... SYMBOL FOUND / SIGNAL FOUND / ORIGIN UNKNOWN",
TRACE:"TRACE COMPLETE: NODE 01 → 02 → 03 → 04 → 05",
DECRYPT:"DECRYPTION FAILED // 17% RECOVERED // █████████",
NETWORK:"NODES ONLINE: 37 // SIGNALS: 14 // CONNECTIONS: 83",
ARCHIVE:"FILES: 117 // RECOVERED: 91 // CORRUPTED: 09",
WHOAMI:"VISITOR // ARCHIVE GUEST // ACCESS: TEMPORARY"
};
function runCommand(cmd){cmd=cmd.trim().toUpperCase();const out=$("#terminalOutput");if(cmd==="CLEAR"){out.innerHTML="";return}out.innerHTML+=`<div class="muted">&gt; ${cmd}</div>`;out.innerHTML+=`<div class="${commands[cmd]?"ok":"red"}">${commands[cmd]||"COMMAND NOT FOUND // TYPE HELP"}</div><br>`;out.scrollTop=out.scrollHeight;if(commands[cmd])unlock(cmd==="SCAN"?"FIRST SIGNAL":cmd==="TRACE"?"GLOBAL EXPANSION":cmd==="NETWORK"?"GLOBAL EXPANSION":cmd==="ARCHIVE"?"THE ARCHIVE":cmd==="DECRYPT"?"THE CODE":"THE SIGNAL")}
$("#terminalForm").onsubmit=e=>{e.preventDefault();runCommand($("#terminalInput").value);$("#terminalInput").value=""};
$$("[data-cmd]").forEach(b=>b.onclick=()=>runCommand(b.dataset.cmd));

const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});$$(".reveal").forEach(e=>obs.observe(e));
$("#continueBtn").onclick=()=>{unlock("SECRET LAYER");$("#flash").classList.add("active");setTimeout(()=>{document.body.style.filter="contrast(1.3)";$("#continueBtn").textContent="ARCHIVE UNLOCKED";toast("FINAL LAYER // CONNECTION ESTABLISHED")},180)};
document.addEventListener("keydown",e=>{if(e.ctrlKey&&e.key.toLowerCase()==="k"){e.preventDefault();toast("SECRET CHANNEL OPENED // NODE 0");unlock("SECRET LAYER")}});
