/* Candle Run Tool - reference copy of the page script (not used by the live site) */
const REALMS={
 "Home & special areas":["Home","Cinnamoroll cafe (Bun)","Aviary Village","Alice door","Carnival","Wind paths"],
 "Trials":["Air Trial","Fire Trial","Water Trial","Earth Trial","Cave of Prophecies"],
 "Isle of Dawn":["Main area","Temple","Floating island"],
 "Daylight Prairie":["Social area","Butterfly fields","Bird's nest","Prairie cave","Prairie village","Prairie heights (8-player door)","Temple","Prairie peaks","Sanctuary islands","Geyser","Turtle"],
 "Hidden Forest":["Social area","Forest courtyard","Treehouse","Forest brook","Elevated clearing","Grandma","Forest cavern","Boneyard","Temple","Sacred pond"],
 "Valley of Triumph":["Social area","Village of dreams","Harmony hall (music sheet)","Hermit valley","Yeti race","Village theatre","Frozen lake","Lower valley track (slide race)","Citadel","Upper valley track (flying race)","Temple","Temple maze"],
 "Golden Wasteland":["Social area","Treasure reef","Outer bailey","Forgotten ark","Pearl village","Graveyard","Crab fields","Battlefield","Temple"],
 "Vault of Knowledge":["The office","Vault archive","Starlight desert","Repository of refuge","1st floor","4-player door (1st floor)","2nd floor","4-player door (2nd floor)","3rd floor","4th floor","5th floor","Summit"]
};
const K="skyCandleRun.v1";
let S={route:[],name:"",saved:{},hist:{}};
try{const r=localStorage.getItem(K);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ZH={
"Candle run tool":"跑圖工具","Plan the route, then time every stop.":"規劃路線，再為每個地點計時。","This site runs best on a laptop or PC.":"建議使用筆電或電腦瀏覽，體驗最佳。","Build":"規劃","Run":"跑圖",
"Locations":"地點","Tap a location to add it to your route.":"點選地點即可加入路線。","Custom location name":"自訂地點名稱","Add to route":"加入路線",
"Your route":"你的路線","Time goals":"時間目標","Give each stop a clock window, like xx:35 to xx:45":"為每個地點設定時間區間，例如 xx:35 至 xx:45",
"Route name":"路線名稱","Save route":"儲存路線","Add teleport home":"加入傳送回家","Clear route":"清除路線","Start timing":"開始計時",
"Saved routes":"已儲存的路線","Edit route":"編輯路線","Start":"開始","Undo last split":"撤銷上一個分段","Reset":"重設","Edit log":"更新紀錄","Pause":"暫停","Resume":"繼續","Paused":"已暫停","Split key:":"分段按鍵：",
"Change":"更改","Cancel":"取消","Space":"空白鍵","press a key (Esc to cancel)":"請按下按鍵（按 Esc 取消）","Splits":"分段","Stop":"地點","Split":"分段","Total":"累計",
"vs best":"對比最佳","Goal":"目標","Past runs of this route":"此路線的過往紀錄","Save data to file":"儲存資料至檔案","Import data":"匯入資料",
"Made by beng":"製作：beng","Send anonymous feedback":"匿名意見回饋","Close":"關閉","Untitled route":"未命名路線",
"Move up":"上移","Move down":"下移","Remove":"移除","to":"至","Goal start minute":"目標開始分鐘","Goal end minute":"目標結束分鐘",
"No stops yet. Pick a location to begin your route.":"尚未加入任何地點。請選擇一個地點開始規劃路線。","{0} stops":"{0} 個地點","Load":"載入","Delete":"刪除","Nothing saved yet.":"尚未儲存任何路線。",
"Goal {0} · open now, {1} left":"目標 {0} · 開放中，剩 {1}","Goal {0} · missed, closed {1} ago":"目標 {0} · 已錯過，{1} 前結束","Goal {0} · opens in {1}":"目標 {0} · {1} 後開放",
"No goal windows set yet. Tap Edit route, then type a start and end minute under any stop.":"尚未設定目標時間。請點選「編輯路線」，再於任一地點下方輸入開始與結束的分鐘。",
"✓ hit at xx:{0}":"✓ 達成於 xx:{0}","✓ early, reached xx:{0}":"✓ 提前，到達於 xx:{0}","late, reached xx:{0}":"逾時，到達於 xx:{0}",
"open now · {0} left":"開放中 · 剩 {0}","missed · closed {0} ago":"已錯過 · {0} 前結束","opens in {0}":"{0} 後開放","early":"提前","late":"逾時",
"Teleport home":"傳送回家","Reset this run?":"要重設這次跑圖嗎？",
"Your finished run is already saved in past runs. Resetting only clears the screen so you can start again.":"你已完成的紀錄已儲存在過往紀錄中。重設只會清除畫面，讓你重新開始。",
"This stops the timer and clears your splits. A run that isn't finished isn't saved.":"這會停止計時並清除目前的分段。未完成的跑圖不會被儲存。",
"Go back":"返回","Confirm reset":"確認重設","Finished in":"完成時間","Teleport home, then go to":"傳送回家，然後前往","Next stop:":"下一站：","best {0}":"最佳 {0}",
"Reset run":"重設跑圖","Reached {0}":"已到達 {0}","Delete this run":"刪除此紀錄","Finish a run and it will show up here.":"完成一次跑圖後，紀錄會顯示在這裡。",
"best run":"最佳紀錄","{0} vs best":"{0} 對比最佳","{0}/{1} goals hit":"{0}/{1} 個目標達成","Time reached":"到達時間","No time goals were recorded for this run.":"此次跑圖沒有記錄時間目標。",
"Backup file created. Check your downloads.":"已建立備份檔案，請查看下載項目。","Couldn't create a file here.":"無法在此建立檔案。",
"Imported {0} saved route{1} and {2} past run{3}.":"已匯入 {0} 條已儲存的路線與 {2} 筆過往紀錄。","Nothing new to import. Everything in that file is already here.":"沒有新的內容可匯入，檔案中的資料都已存在。",
"That file doesn't look like a backup from this site.":"這個檔案看起來不是本網站的備份。","Couldn't read that file.":"無法讀取該檔案。"
};
const LOCZH={
"Home & special areas":"遇境與特別區域","Home":"遇境","Cinnamoroll cafe (Bun)":"大耳狗咖啡廳","Aviary Village":"雲巢","Alice door":"愛麗絲傳送門","Carnival":"漫遊狂歡號","Wind paths":"風之大道",
"Trials":"試煉","Air Trial":"風之試煉","Fire Trial":"火之試煉","Water Trial":"水之試煉","Earth Trial":"土之試煉","Cave of Prophecies":"預言山谷",
"Isle of Dawn":"晨島","Main area":"黎明之環","Temple":"神廟","Floating island":"雲中島嶼",
"Daylight Prairie":"雲野","Social area":"小驛","Butterfly fields":"蝴蝶原野","Bird's nest":"浮石鳥巢","Prairie cave":"雲野山洞","Prairie village":"雲野村落","Prairie heights (8-player door)":"雲野高地","Prairie peaks":"雲野峻頂","Sanctuary islands":"聖域群島","Geyser":"間歇泉","Turtle":"海龜",
"Hidden Forest":"雨林","Forest courtyard":"雨林庭院","Treehouse":"大樹屋","Forest brook":"雨林小溪","Elevated clearing":"雨林高處","Grandma":"奶奶","Forest cavern":"地下洞穴","Boneyard":"埋骨之地","Sacred pond":"雨林盡頭",
"Valley of Triumph":"霞谷","Village of dreams":"圓夢村","Harmony hall (music sheet)":"和聲大廳","Hermit valley":"隱士山谷","Yeti race":"山谷賽道","Village theatre":"鄉村劇院","Frozen lake":"冰封湖","Lower valley track (slide race)":"下層賽道（滑行）","Citadel":"霞谷城堡","Upper valley track (flying race)":"上層賽道（飛翔）","Temple maze":"神廟迷宮",
"Golden Wasteland":"墓土","Treasure reef":"寶礁","Outer bailey":"堡壘邊陲","Forgotten ark":"失落方舟","Pearl village":"海島村落","Graveyard":"墓土墓園","Crab fields":"暗蟹沙原","Battlefield":"墓土戰場",
"Vault of Knowledge":"禁閣","The office":"秘密區域","Vault archive":"禁閣書庫","Starlight desert":"星漠","Repository of refuge":"知識庫避難所","1st floor":"一樓","4-player door (1st floor)":"一樓四人門","2nd floor":"二樓","4-player door (2nd floor)":"二樓四人門","3rd floor":"三樓","4th floor":"四樓","5th floor":"五樓","Summit":"神廟",
"Teleport home":"傳送回家","Custom":"自訂"
};
const curLang=()=>S.lang||(/^zh/i.test(navigator.language||"")?"zh":"en");
const tx=(s,...a)=>{const b=(curLang()==="zh"&&ZH[s])||s;return b.replace(/\{(\d)\}/g,(m,i)=>a[i])};
const tl=n=>(curLang()==="zh"&&LOCZH[n])||n;
const fmt=ms=>{const t=Math.max(0,ms),m=Math.floor(t/60000),s=Math.floor(t%60000/1000),c=Math.floor(t%1000/10);return m+":"+String(s).padStart(2,"0")+"."+String(c).padStart(2,"0")};
const sfmt=ms=>(ms<0?"−":"+")+fmt(Math.abs(ms));

// ---------- Build ----------
function renderLib(){
 $("lib").innerHTML=Object.entries(REALMS).map(([r,l],i)=>`<details ${i<3?"open":""}><summary>${esc(tl(r))}</summary><div class="chips">${l.map(n=>`<button class="chip" data-r="${esc(r)}" data-n="${esc(n)}">${esc(tl(n))}</button>`).join("")}</div></details>`).join("");
}
function renderRoute(){
 const el=$("route");
 el.innerHTML=S.route.length?S.route.map((s,i)=>`<li><span class="n"${s.tp?' style="background:var(--dusk);color:#fff"':""}>${s.tp?"⌂":S.route.slice(0,i).filter(x=>!x.tp).length+1}</span><span class="nm">${esc(tl(s.name))}${s.realm?`<small>${esc(tl(s.realm))}</small>`:""}</span><button class="btn sm" data-a="up" data-i="${i}" ${i==0?"disabled":""} aria-label="${tx("Move up")}">↑</button><button class="btn sm" data-a="dn" data-i="${i}" ${i==S.route.length-1?"disabled":""} aria-label="${tx("Move down")}">↓</button><button class="btn sm" data-a="rm" data-i="${i}" aria-label="${tx("Remove")}">✕</button>${S.goalsOn&&!s.tp?`<span class="gl">${tx("Goal")} xx:<input class="gm" type="number" min="0" max="59" inputmode="numeric" data-i="${i}" data-f="from" value="${s.from??""}" placeholder="35" aria-label="${tx("Goal start minute")}"> ${tx("to")} xx:<input class="gm" type="number" min="0" max="59" inputmode="numeric" data-i="${i}" data-f="to" value="${s.to??""}" placeholder="45" aria-label="${tx("Goal end minute")}"></span>`:""}</li>`).join(""):`<li class="empty" style="background:none">${tx("No stops yet. Pick a location to begin your route.")}</li>`;
 $("rname").value=S.name||"";
 $("goalsToggle").checked=!!S.goalsOn;
 $("torun").disabled=!S.route.some(s=>!s.tp);
 const names=Object.keys(S.saved);
 $("saved").innerHTML=names.length?names.map(n=>`<div class="row" style="padding:4px 0"><span style="flex:1">${esc(n)} <small class="sub">(${tx("{0} stops",S.saved[n].length)})</small></span><button class="btn sm" data-a="load" data-n="${esc(n)}">${tx("Load")}</button><button class="btn sm" data-a="del" data-n="${esc(n)}">${tx("Delete")}</button></div>`).join(""):`<p class="sub">${tx("Nothing saved yet.")}</p>`;
}
$("lib").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;S.route.push({name:b.dataset.n,realm:b.dataset.r});save();renderRoute()};
$("cadd").onclick=()=>{const v=$("cname").value.trim();if(!v)return;S.route.push({name:v,realm:"Custom"});$("cname").value="";save();renderRoute()};
$("cname").onkeydown=e=>{if(e.key==="Enter")$("cadd").click()};
$("route").onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i,a=b.dataset.a,r=S.route;
 if(a=="up")[r[i-1],r[i]]=[r[i],r[i-1]];else if(a=="dn")[r[i+1],r[i]]=[r[i],r[i+1]];else if(a=="rm")r.splice(i,1);
 save();renderRoute()};
$("rname").oninput=e=>{S.name=e.target.value;save()};
$("goalsToggle").onchange=e=>{S.goalsOn=e.target.checked;save();renderRoute()};
$("route").oninput=e=>{const t=e.target;if(!t.classList.contains("gm"))return;const i=+t.dataset.i,v=t.value.trim();if(!S.route[i])return;if(v==="")delete S.route[i][t.dataset.f];else S.route[i][t.dataset.f]=Math.max(0,Math.min(59,Math.floor(+v)));save()};
$("clear").onclick=()=>{S.route=[];save();renderRoute()};
$("addtp").onclick=()=>{S.route.push({name:"Teleport home",tp:true,realm:""});save();renderRoute()};
$("save").onclick=()=>{const n=($("rname").value.trim())||tx("Untitled route");if(!S.route.length)return;S.name=n;S.saved[n]=JSON.parse(JSON.stringify(S.route));save();renderRoute()};
$("saved").onclick=e=>{const b=e.target.closest("button");if(!b)return;const n=b.dataset.n;
 if(b.dataset.a=="load"){S.route=JSON.parse(JSON.stringify(S.saved[n]));S.name=n}else{delete S.saved[n]}
 save();renderRoute()};

// ---------- Run ----------
let t0=0,raf=0,running=false,splits=[],done=false,frozen=0,confirming=false,lastSaved=null,goals=[],clks=[],paused=false,pausedAt=0;
const key=()=>(S.name||"Untitled route")+"|"+S.route.map(s=>s.name).join(">");
const bestRun=()=>{const h=S.hist[key()]||[];return h.length?h.reduce((a,b)=>b.total<a.total?b:a):null};
const p2=n=>String(n).padStart(2,"0");
const mmss=s=>Math.floor(s/60)+":"+p2(Math.floor(s%60));
const hasGoal=s=>S.goalsOn&&!s.tp&&s.from!=null&&s.to!=null;
const win=(f,t)=>"xx:"+p2(f)+"–xx:"+p2(t);
const gcell=(k,c)=>k==="in"?`<span class="fast">✓ ${c}</span>`:k?`<span class="${k==="late"?"slow":"fast"}">${k==="late"?"":"✓ "}${tx(k)} ${c}</span>`:"–";
function gState(s,d){const sec=d.getMinutes()*60+d.getSeconds(),st=s.from*60;let len=((s.to-s.from+60)%60)*60;if(!len)len=60;const rel=(sec-st+3600)%3600;if(rel<len)return{k:"in",left:len-rel};const until=3600-rel,since=rel-len;return{k:until<=since?"early":"late",until,since}}
function updGoal(){const g=$("goal"),nx=S.route[splits.length];
 if(!running||!nx||!hasGoal(nx)){if(g.textContent)g.textContent="";g.className="goal";return}
 const st=gState(nx,new Date()),w=win(nx.from,nx.to);let t,c="";
 if(st.k==="in"){t=tx("Goal {0} · open now, {1} left",w,mmss(st.left));c=" in"}
 else if(st.k==="late"){t=tx("Goal {0} · missed, closed {1} ago",w,mmss(st.since));c=" miss"}
 else t=tx("Goal {0} · opens in {1}",w,mmss(st.until));
 if(g.textContent!==t)g.textContent=t;g.className="goal"+c}
let lastG="";
function renderGoals(){const box=$("gbox"),L=[];S.route.forEach((s,i)=>{if(hasGoal(s))L.push([s,i])});
 if(!S.goalsOn){if(!box.hidden){box.hidden=true;box.innerHTML="";lastG=""}return}
 if(!L.length){const h=`<h2>${tx("Time goals")}</h2><p class="sub" style="margin:0">${tx("No goal windows set yet. Tap Edit route, then type a start and end minute under any stop.")}</p>`;if(h!==lastG){box.innerHTML=h;lastG=h}box.hidden=false;return}
 const d=new Date();
 const rows=L.map(([s,i])=>{let st,c="";const k=goals[i];
  if(k){st=k==="in"?tx("✓ hit at xx:{0}",clks[i]):k==="early"?tx("✓ early, reached xx:{0}",clks[i]):tx("late, reached xx:{0}",clks[i]);c=k==="late"?"slow":"fast"}
  else{const g=gState(s,d);if(g.k==="in"){st=tx("open now · {0} left",mmss(g.left));c="fast"}else if(g.k==="late"){st=tx("missed · closed {0} ago",mmss(g.since));c="slow"}else st=tx("opens in {0}",mmss(g.until))}
  return `<div class="gr${running&&i===splits.length?" cur":""}"><span>${esc(tl(s.name))}<small class="sub" style="display:block">${win(s.from,s.to)}</small></span><b class="${c}">${st}</b></div>`}).join("");
 const html=`<h2>${tx("Time goals")}</h2>${rows}`;
 if(html!==lastG){box.innerHTML=html;lastG=html}box.hidden=false}
function skipTp(){while(splits.length<S.route.length&&S.route[splits.length].tp)splits.push(null)}
function askReset(){$("ovc").innerHTML=`<h2 id="ovt">${tx("Reset this run?")}</h2><p>${tx(done?"Your finished run is already saved in past runs. Resetting only clears the screen so you can start again.":"This stops the timer and clears your splits. A run that isn't finished isn't saved.")}</p><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" id="rsno">${tx("Go back")}</button><button class="btn" id="rsok" style="background:#d6392c;border-color:#d6392c;color:#fff">${tx("Confirm reset")}</button></div>`;$("ov").hidden=false;$("rsno").focus()}
function lastReal(){for(let i=splits.length-1;i>=0;i--)if(splits[i]!=null)return splits[i];return 0}
function tick(){$("clock").textContent=fmt(performance.now()-t0);updGoal();raf=requestAnimationFrame(tick)}
function renderRun(){
 $("rtitle").textContent=S.name||tx("Untitled route");
 $("gth").hidden=!S.goalsOn;
 const b=bestRun(),R=S.route;
 let cnt=0,last=0;
 $("splits").innerHTML=R.map((s,i)=>{
  if(s.tp)return `<tr><td colspan="5" style="color:var(--mute)">⌂ ${tx("Teleport home")}</td></tr>`;
  cnt++;const tot=splits[i],prev=last,has=tot!=null;if(has)last=tot;
  let vs="";if(has&&b&&b.splits[i]!=null){const d=tot-b.splits[i];vs=`<span class="${d<=0?"fast":"slow"}">${sfmt(d)}</span>`}
  return `<tr class="${running&&i==splits.length?"cur":""}"><td>${running&&i==splits.length?"▶ ":""}${cnt}. ${esc(tl(s.name))}${hasGoal(s)?`<small class="sub" style="display:block">${win(s.from,s.to)}</small>`:""}</td><td>${has?fmt(tot-prev):"–"}</td><td>${has?fmt(tot):"–"}</td><td>${vs||"–"}</td>${S.goalsOn?`<td>${gcell(goals[i],clks[i])}</td>`:""}</tr>`}).join("");
 const nx=R[splits.length];
 $("next").innerHTML=done?`${tx("Finished in")} <b>${fmt(frozen)}</b>`:running?(nx?`${paused?tx("Paused")+" · ":""}${R[splits.length-1]&&R[splits.length-1].tp?tx("Teleport home, then go to"):tx("Next stop:")} <b>${esc(tl(nx.name))}</b>`:""):`${tx("{0} stops",R.filter(s=>!s.tp).length)}${b?` · ${tx("best {0}",fmt(b.total))}`:""}`;
 $("mark").textContent=done?tx("Reset run"):paused?tx("Resume"):running?tx("Reached {0}",nx?tl(nx.name):""):tx("Start");
 $("mark").classList.toggle("danger",done);
 $("mark").disabled=!R.some(s=>!s.tp);
 $("undo").disabled=(!running&&!done)||!splits.some(x=>x!=null);
 $("pause").innerHTML=(paused?PLAYI:PAUSEI)+tx(paused?"Resume":"Pause");$("pause").disabled=!running||done;$("clock").classList.toggle("paused",paused);
 updGoal();renderGoals();
 const h=S.hist[key()]||[];
 $("hist").innerHTML=h.length?`<div style="max-height:260px;overflow-y:auto">${h.map((x,j)=>({x,j})).reverse().map(({x,j})=>`<div class="hist"><button class="lnk" data-v="${j}">${esc(x.date)}</button><span style="text-align:right"><b class="${b&&b===x?"fast":""}">${fmt(x.total)}</b><small style="display:block;font-size:12px">${runExtra(x,b)}</small></span><button class="btn sm" data-j="${j}" aria-label="${tx("Delete this run")}">✕</button></div>`).join("")}</div>`:`<p class="sub">${tx("Finish a run and it will show up here.")}</p>`;
}
let wl=null;
function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
async function wakeOn(){try{if(navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}}catch(e){wl=null}}
function wakeOff(){try{if(wl){wl.release();wl=null}}catch(e){wl=null}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&running&&!paused)wakeOn()});
const PAUSEI='<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="3" height="10" rx="1"/><rect x="7" y="1" width="3" height="10" rx="1"/></svg>',PLAYI='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L3.9.7A.6.6 0 0 0 3 1.2z"/></svg>';
function setPause(on){if(!running||done||paused===on)return;
 if(on){paused=true;pausedAt=performance.now();cancelAnimationFrame(raf);$("clock").textContent=fmt(pausedAt-t0);wakeOff()}
 else{t0+=performance.now()-pausedAt;paused=false;raf=requestAnimationFrame(tick);wakeOn()}
 buzz(20);renderRun()}
$("pause").onclick=()=>setPause(!paused);
function reset(){wakeOff();cancelAnimationFrame(raf);running=false;paused=false;done=false;confirming=false;splits=[];goals=[];clks=[];frozen=0;$("clock").textContent="0:00.00";renderRun()}
$("mark").onclick=()=>{
 if(done){askReset();return}
 if(paused){setPause(false);return}
 if(!running){running=true;paused=false;t0=performance.now();splits=[];goals=[];clks=[];skipTp();raf=requestAnimationFrame(tick);buzz(40);wakeOn();renderRun();return}
 {const ix=splits.length,d=new Date();clks[ix]=p2(d.getMinutes())+":"+p2(d.getSeconds());if(hasGoal(S.route[ix]))goals[ix]=gState(S.route[ix],d).k}
 splits.push(performance.now()-t0);skipTp();buzz(30);
 if(splits.length>=S.route.length){
  cancelAnimationFrame(raf);running=false;done=true;wakeOff();buzz([60,40,60]);frozen=lastReal();$("clock").textContent=fmt(frozen);
  const k=key();lastSaved={date:new Date().toLocaleString([], {dateStyle:"medium",timeStyle:"short"}),total:frozen,splits:splits.slice(),goals:goals.slice(),clks:clks.slice(),wins:S.route.map(s=>hasGoal(s)?[s.from,s.to]:null)};(S.hist[k]=S.hist[k]||[]).push(lastSaved);
  if(S.hist[k].length>50)S.hist[k].shift();save();
 }
 renderRun();
};
$("undo").onclick=()=>{
 if(done){const k=key(),h=S.hist[k];if(h&&lastSaved){const i=h.indexOf(lastSaved);if(i>=0)h.splice(i,1);if(!h.length)delete S.hist[k];save()}lastSaved=null;done=false;running=true;frozen=0;raf=requestAnimationFrame(tick);wakeOn()}
 while(splits.length&&splits[splits.length-1]==null)splits.pop();splits.pop();goals[splits.length]=null;clks[splits.length]=null;renderRun()};
$("reset").onclick=()=>{if(done||running)askReset();else reset()};
function runExtra(x,b){const p=[];
 if(b&&b===x)p.push(`<span class="fast">${tx("best run")}</span>`);
 else if(b){const d=x.total-b.total;p.push(`<span class="${d<=0?"fast":"slow"}">${tx("{0} vs best",sfmt(d))}</span>`)}
 const n=(x.wins||[]).filter(Boolean).length;
 if(n){const hit=(x.goals||[]).filter(k=>k&&k!=="late").length;p.push(tx("{0}/{1} goals hit",hit,n))}
 return p.join(" \u00b7 ")}
function showRun(j){
 const R=S.route,h=S.hist[key()],x=h&&h[j];if(!x)return;
 const b=bestRun(),hg=!!(x.goals&&x.goals.some(Boolean));let cnt=0,last=0;
 const rows=R.map((s,i)=>{
  if(s.tp)return `<tr><td colspan="5" style="color:var(--mute)">\u2302 ${tx("Teleport home")}</td></tr>`;
  cnt++;const t=x.splits[i],has=t!=null,p=last;if(has)last=t;
  let vs="\u2013";if(has&&b&&b.splits[i]!=null){const d=t-b.splits[i];vs=`<span class="${d<=0?"fast":"slow"}">${sfmt(d)}</span>`}
  const gl=hg?`<td>${x.goals[i]?gcell(x.goals[i],x.clks[i])+`<small class="sub" style="margin-left:8px">${win(x.wins[i][0],x.wins[i][1])}</small>`:"\u2013"}</td>`:"";
  return `<tr><td>${cnt}. ${esc(tl(s.name))}</td><td>${has?fmt(t-p):"\u2013"}</td><td>${has?fmt(t):"\u2013"}</td><td>${vs}</td>${gl}</tr>`}).join("");
 $("ovc").innerHTML=`<div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 id="ovt" style="margin:0">${esc(S.name||tx("Untitled route"))}</h2><p class="sub" style="margin:2px 0 0">${esc(x.date)}</p></div><button class="btn sm" id="ovx" aria-label="${tx("Close")}">\u2715</button></div><p style="font:600 34px/1.2 var(--fh);margin:10px 0 2px">${fmt(x.total)}</p><p style="margin:0 0 10px;font-weight:700">${runExtra(x,b)}</p><div class="wrap"><table><thead><tr><th>${tx("Stop")}</th><th>${tx("Split")}</th><th>${tx("Time reached")}</th><th>${tx("vs best")}</th>${hg?`<th>${tx("Goal")}</th>`:""}</tr></thead><tbody>${rows}</tbody></table></div>${hg?"":`<p class="sub" style="margin:10px 0 0">${tx("No time goals were recorded for this run.")}</p>`}`;
 $("ov").hidden=false;$("ovx").focus();
}
function closeRun(){$("ov").hidden=true}
$("ov").onclick=e=>{if(e.target.closest("#rsok")){closeRun();reset();return}if(e.target===$("ov")||e.target.closest("#ovx")||e.target.closest("#rsno"))closeRun()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeRun()});
$("hist").onclick=e=>{const bt=e.target.closest("button");if(!bt)return;const k=key(),h=S.hist[k];if(!h)return;if(bt.dataset.v!=null){showRun(+bt.dataset.v);return}h.splice(+bt.dataset.j,1);if(!h.length)delete S.hist[k];save();renderRun()};

// ---------- Tabs ----------
function tab(w){
 const run=w==="run";
 $("build").hidden=run;$("run").hidden=!run;
 $("tb-build").setAttribute("aria-selected",!run);$("tb-run").setAttribute("aria-selected",run);
 if(run){reset()}else{wakeOff();cancelAnimationFrame(raf);running=false;paused=false;renderRoute()}
}
$("tb-build").onclick=()=>tab("build");
$("tb-run").onclick=()=>{if(S.route.length)tab("run")};
$("torun").onclick=()=>tab("run");
$("swap").onclick=()=>tab("build");
const bkMsg=t=>{$("bkMsg").textContent=t};
$("bkSave").onclick=()=>{try{const txt=JSON.stringify({app:"candle-run-tool",v:1,saved:new Date().toISOString(),data:S},null,1);const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));a.download="candle-run-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);bkMsg(tx("Backup file created. Check your downloads."))}catch(e){bkMsg(tx("Couldn't create a file here."))}};
$("bkLoad").onclick=()=>$("bkFile").click();
$("bkFile").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const j=JSON.parse(r.result),d=j&&j.app==="candle-run-tool"?j.data:null;if(!d||typeof d!=="object")throw 0;let nr=0,nh=0;
  const sv=d.saved&&typeof d.saved==="object"?d.saved:{};for(const n in sv){if(n==="__proto__"||!Array.isArray(sv[n]))continue;S.saved[n]=sv[n];nr++}
  const hs=d.hist&&typeof d.hist==="object"?d.hist:{};for(const k in hs){if(k==="__proto__"||!Array.isArray(hs[k]))continue;const cur=S.hist[k]=S.hist[k]||[];hs[k].forEach(x=>{if(x&&typeof x.total==="number"&&Array.isArray(x.splits)&&!cur.some(y=>y.date===x.date&&y.total===x.total)){cur.push(x);nh++}});if(cur.length>50)cur.splice(0,cur.length-50)}
  save();renderRoute();renderRun();bkMsg(nr+nh?tx("Imported {0} saved route{1} and {2} past run{3}.",nr,nr==1?"":"s",nh,nh==1?"":"s"):tx("Nothing new to import. Everything in that file is already here."))}
 catch(err){bkMsg(tx("That file doesn't look like a backup from this site."))}};
 r.onerror=()=>bkMsg(tx("Couldn't read that file."));r.readAsText(f)};
let capKey=false;
function showKey(){const k=tx((S.key&&S.key.label)||"Space");$("keyLbl").textContent=capKey?tx("press a key (Esc to cancel)"):k;$("keyChg").textContent=capKey?tx("Cancel"):tx("Change");$("keyRst").hidden=capKey||!S.key||S.key.code==="Space"}
$("keyChg").onclick=()=>{capKey=!capKey;showKey()};
$("keyRst").onclick=()=>{delete S.key;save();showKey()};
document.addEventListener("keydown",e=>{if(!capKey)return;e.preventDefault();e.stopImmediatePropagation();
 if(e.code==="Escape"){capKey=false;showKey();return}
 if(/^(Shift|Control|Alt|Meta|OS|Tab|CapsLock)/.test(e.code))return;
 S.key={code:e.code,label:e.code==="Space"?"Space":e.key.length===1?e.key.toUpperCase():e.key};capKey=false;save();showKey();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()},true);
const spaceOk=e=>e.code===((S.key&&S.key.code)||"Space")&&!capKey&&!$("run").hidden&&$("ov").hidden&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!e.ctrlKey&&!e.metaKey&&!e.altKey;
document.addEventListener("keydown",e=>{if(!spaceOk(e))return;e.preventDefault();if(!e.repeat&&!done&&!$("mark").disabled)$("mark").click()});
document.addEventListener("keyup",e=>{if(spaceOk(e))e.preventDefault()});
function applyCjk(){if(document.getElementById("cjk-font"))return;const l=document.createElement("link");l.id="cjk-font";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@500;700&display=swap";document.head.appendChild(l)}
function applyLang(){const zhm=curLang()==="zh";document.documentElement.lang=zhm?"zh-Hant":"en";
 document.querySelectorAll("[data-t]").forEach(e=>{e.textContent=tx(e.dataset.t)});
 document.querySelectorAll("[data-tp]").forEach(e=>{e.placeholder=tx(e.dataset.tp)});
 document.querySelectorAll("[data-ta]").forEach(e=>{e.setAttribute("aria-label",tx(e.dataset.ta))});
 document.title=tx("Candle run tool");if(zhm)applyCjk();$("langBtn").textContent=zhm?"English":"繁體中文";
 renderLib();renderRoute();renderRun();showKey()}
$("langBtn").onclick=()=>{S.lang=curLang()==="zh"?"en":"zh";save();closeRun();applyLang()};
applyLang();
setInterval(()=>{if(!$("run").hidden){renderGoals();if(running&&paused)updGoal()}},1000);
