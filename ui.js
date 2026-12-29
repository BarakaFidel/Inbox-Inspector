/* Inbox Checker - rendering helpers (no game logic here) */
window.IC=window.IC||{};
IC.ui=(function(){
 const $=id=>document.getElementById(id);
 const pad=(n,l)=>String(n).padStart(l,"0");
 function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
 const TITLES={title:"Login",memo:"Daily memo",inspect:"Inbox - Incoming",end:"Performance review"};

 function view(v){
  ["title","memo","inspect","end"].forEach(n=>$("v-"+n).classList.toggle("hide",n!==v));
  $("console").classList.toggle("idle",v!=="inspect");
  $("taskTitle").textContent=TITLES[v];$("viewport").scrollTop=0;
  if(v!=="inspect")setNext(false,"");
 }
 function hud(s,v){
  $("hDay").textContent=v==="title"?"--":pad(s.day,2);
  $("hScore").textContent=pad(s.score,4);$("hStreak").textContent=s.streak;$("hProc").textContent=pad(s.total,2);
  $("hFault").textContent="\u25A0".repeat(s.strikes)+"\u25A1".repeat(3-s.strikes);
  const sys=$("hSys");let t="STANDBY",c="";
  if(s.strikes>=3){t="LOCKED";c="dead"}else if(s.strikes===2){t="WARNING";c="warn"}else if(v==="inspect"){t="ONLINE";c="live"}
  sys.textContent=t;sys.className=c;
 }
 function clock(min){$("clock").textContent=pad(Math.floor(min/60)%24,2)+":"+pad(min%60,2)}
 function rules(day){
  const root=$("rules");root.textContent="";
  Object.keys(IC.SECTIONS).forEach(sec=>{
   const list=IC.RULES.filter(r=>r.s===sec&&r.d<=day);if(!list.length)return;
   root.appendChild(el("h4","",sec+". "+IC.SECTIONS[sec]));
   const ol=el("ol","clauses");
   list.forEach((r,k)=>{const li=el("li",day>1&&r.d===day?"new":"");li.appendChild(el("span","cn",sec+(k+1)));li.appendChild(document.createTextNode(r.t));ol.appendChild(li)});
   root.appendChild(ol);
  });
  $("govLine").classList.toggle("hide",day<2);
 }
 function tag(label,v){const c=v==="pass"?"pass":v==="softfail"?"soft":"fail";return el("span","tag "+c,label+" "+v.toUpperCase())}
 function row(k,v){const tr=el("tr");tr.appendChild(el("td","",k));tr.appendChild(el("td","",v));return tr}
 function email(e,idx,len,stamp){
  $("winTitle").textContent="Inbox - Message "+(idx+1)+" of "+len;
  const h=$("hdr");h.textContent="";
  h.appendChild(row("Date:",stamp));
  h.appendChild(row("From:",e.n+" <"+e.f+">"));
  h.appendChild(row("Reply-To:",e.r));
  h.appendChild(row("To:","inspection@swanriverlogistics.com.au"));
  const a=$("authrow");a.textContent="";
  a.appendChild(tag("SPF",e.a[0]));a.appendChild(tag("DKIM",e.a[1]));a.appendChild(tag("DMARC",e.a[2]));
  $("subj").textContent=e.s;$("body").textContent=e.b;
  const L=$("links");L.textContent="";
  const idle="hover or tap a link to inspect it";
  e.l.forEach(x=>{
   const s=el("span","link",x[0]);s.tabIndex=0;
   const on=()=>{$("linkTarget").textContent=x[1]},off=()=>{$("linkTarget").textContent=idle};
   s.addEventListener("mouseenter",on);s.addEventListener("focus",on);s.addEventListener("click",on);
   s.addEventListener("mouseleave",off);s.addEventListener("blur",off);
   L.appendChild(s);L.appendChild(el("br"));
  });
  const A=$("att");A.textContent="";if(e.at)A.appendChild(el("span","attach","ATTACHED: "+e.at));
  $("linkTarget").textContent=idle;
  resetDecision();
 }
 function resetDecision(){
  const im=$("imprint");im.className="imprint";im.textContent="";
  $("report").classList.add("hide");
  $("btnApprove").disabled=false;$("btnQuarantine").disabled=false;
  setNext(false,"");
 }
 function setNext(on,txt){$("btnNext").classList.toggle("off",!on);$("btnNext").disabled=!on;$("consoleHint").textContent=on?"[ENTER]":txt}
 function press(quar){
  const b=$(quar?"btnQuarantine":"btnApprove");b.classList.add("pressed");setTimeout(()=>b.classList.remove("pressed"),220);
  $("btnApprove").disabled=true;$("btnQuarantine").disabled=true;
  const led=$("ledAct");led.classList.add("blink");setTimeout(()=>led.classList.remove("blink"),700);
 }
 function imprint(quar,rot){
  const im=$("imprint");im.textContent=quar?"QUARANTINED":"APPROVED";
  im.style.setProperty("--rot",rot+"deg");im.className="imprint "+(quar?"bad":"ok");void im.offsetWidth;im.classList.add("show");
 }
 function report(ok,head,reasons){
  const r=$("report");r.className="printout "+(ok?"good":"bad");r.textContent="";
  r.appendChild(el("b","",(ok?"INSPECTION REPORT: CORRECT":"INSPECTION REPORT: FAULT")));
  r.appendChild(el("div","",head));
  const ul=el("ul");reasons.forEach(x=>ul.appendChild(el("li","",x)));r.appendChild(ul);
  r.scrollIntoView({block:"nearest",behavior:"smooth"});
 }
 function feedback(ok){
  const f=$("flash");f.className="flash";void f.offsetWidth;f.classList.add(ok?"good":"bad");
  if(!ok){const s=$("screen");s.classList.remove("shake");void s.offsetWidth;s.classList.add("shake")}
 }
 return {el,view,hud,clock,rules,email,press,imprint,report,feedback,setNext,resetDecision};
})();
