/* Inbox Checker - game state and flow */
(function(){
 const IC=window.IC,ui=IC.ui,$=id=>document.getElementById(id),el=ui.el;
 const DAYS=["Mon","Tue","Wed"];
 const MEMO=[
  ["Welcome aboard.","Check the sender, the authentication results and the links, and keep the company inbox clean. Don't click anything shiny."],
  ["Attackers are getting sneakier.","New clauses have been added to Form IT-7 (marked NEW). Link text can lie, and attachments can bite."],
  ["Final day of the review.","Gary will see you at the end of it. Some emails are scams, and some are just Dave and his stapler."]
 ];
 let S;
 const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
 const fresh=()=>({day:1,q:[],i:0,score:0,streak:0,best:0,strikes:0,total:0,answered:false,cur:null,view:"title"});
 const mins=()=>8*60+S.i*14;

 function go(v){S.view=v;ui.view(v);ui.hud(S,v)}
 function reset(){S=fresh();ui.rules(1);go("title")}

 function memo(){
  const m=$("v-memo");m.textContent="";
  const p=el("div","paper memo");
  p.appendChild(el("h2","","INTERNAL MEMO"));
  p.appendChild(el("p","meta","TO: Inbox Inspector   FROM: IT Security   RE: Day "+S.day+" ("+DAYS[S.day-1]+")"));
  p.appendChild(el("p","",MEMO[S.day-1][0]));p.appendChild(el("p","",MEMO[S.day-1][1]));
  p.appendChild(el("p","meta","Six messages are waiting in the queue."));
  const b=el("button","hwkey","BEGIN SHIFT [ENTER]");b.id="memoBtn";b.onclick=startDay;p.appendChild(b);
  m.appendChild(p);ui.rules(S.day);go("memo");ui.clock(8*60);
 }
 function startDay(){S.q=shuffle(IC.EMAILS.filter(e=>e.d===S.day));S.i=0;load()}
 function load(){
  S.cur=S.q[S.i];S.answered=false;
  ui.clock(mins());
  const h=Math.floor(mins()/60),m=mins()%60;
  ui.email(S.cur,S.i,S.q.length,DAYS[S.day-1]+" "+String(h).padStart(2,"0")+":"+String(m).padStart(2,"0"));
  ui.setNext(false,"Choose a stamp");
  go("inspect");
 }
 function decide(quar){
  if(S.view!=="inspect"||S.answered)return;
  S.answered=true;S.total++;
  const e=S.cur,ok=(quar===e.p);let gain=0;
  if(ok){S.streak++;gain=100+(S.streak>=3?50:0);S.score+=gain;S.best=Math.max(S.best,S.streak)}
  else{S.streak=0;S.strikes++}
  ui.press(quar);
  ui.imprint(quar,-18+Math.round(Math.random()*12));
  const head=ok?(e.p?"Good catch. Phish quarantined. +"+gain:"Legitimate mail approved. +"+gain)
   :(e.p?"That was a phish and it went through. Fault "+S.strikes+" of 3.":"That was genuine mail and you blocked it. Fault "+S.strikes+" of 3.");
  ui.report(ok,head,e.w);ui.feedback(ok);ui.hud(S,"inspect");
  ui.setNext(true,"");
  $("btnNext").textContent=S.strikes>=3?"REPORT TO MANAGER \u25B6":"NEXT MESSAGE \u25B6";
  $("btnNext").focus({preventScroll:true});
 }
 function next(){
  if(S.view!=="inspect"||!S.answered)return;
  if(S.strikes>=3)return end(true);
  S.i++;
  if(S.i<S.q.length)return load();
  if(S.day<3){S.day++;memo()}else end(false);
 }
 function end(fired){
  const v=$("v-end");v.textContent="";
  const rank=S.score<800?"Click-Happy Intern":S.score<1400?"Junior Inbox Guard":S.score<1900?"Phish Slayer":"Inbox Legend";
  const best=Math.max(Number(localStorage.getItem("inboxCheckerBest")||0),S.score);
  localStorage.setItem("inboxCheckerBest",best);
  const p=el("div","paper review");
  p.appendChild(el("h2","","PERFORMANCE REVIEW"));
  p.appendChild(el("p","",fired?"Three faults. You have been escorted out of the building and Dave has his stapler back.":"Gary shakes your hand, slightly too firmly. Review complete."));
  p.appendChild(el("p","","Score: "+S.score+"   Best streak: "+S.best+"   Messages handled: "+S.total));
  p.appendChild(el("div","rank","RANK: "+rank));
  p.appendChild(el("p","meta","High score on this computer: "+best));
  p.appendChild(el("p","meta","Real-life checks: sender domain, SPF/DKIM/DMARC, Reply-To, where the link really goes, and anything urgent, secret or about gift cards."));
  const b=el("button","hwkey","NEW SHIFT [ENTER]");b.id="againBtn";b.onclick=()=>{reset();memo()};p.appendChild(b);
  v.appendChild(p);go("end");
 }

 $("startBtn").onclick=()=>memo();
 $("btnApprove").onclick=()=>decide(false);
 $("btnQuarantine").onclick=()=>decide(true);
 $("btnNext").onclick=next;
 document.addEventListener("keydown",ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
  const k=ev.key.toLowerCase();
  if(S.view==="inspect"){
   if(k==="a")decide(false);else if(k==="q")decide(true);
   else if((k==="enter"||k===" ")&&S.answered){ev.preventDefault();next()}
  }else if(k==="enter"){
   ev.preventDefault();
   if(S.view==="title")memo();else if(S.view==="memo")startDay();else if(S.view==="end"){reset();memo()}
  }
 });
 reset();
})();
