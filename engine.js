(function(){
var KEY="bccFinal.v1",S={};
try{S=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){S={};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function $(id){return document.getElementById(id);}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
var TOPICS=Object.keys(N).map(Number).sort(function(a,b){return a-b;});
/* stable id per question: topic + index within topic */
var cnt={};Q.forEach(function(q){cnt[q[0]]=(cnt[q[0]]||0)+1;q.id=q[0]+"."+cnt[q[0]];});

/* tabs */
var tabs=[].slice.call(document.querySelectorAll("nav button"));
function show(name){tabs.forEach(function(b){var on=b.dataset.tab===name;b.setAttribute("aria-selected",on);$(b.dataset.tab).hidden=!on;});
  if(name==="start")overall(); window.scrollTo(0,0);}
tabs.forEach(function(b){b.addEventListener("click",function(){show(b.dataset.tab);});});
$("startBtn").addEventListener("click",function(){show("quiz");});

/* start page */
UNITS.forEach(function(u,i){var ts=TOPICS.filter(function(l){return N[l].u===i;});
  var n=Q.filter(function(q){return N[q[0]].u===i;}).length;
  $("cover").appendChild(el("li",null,"<b>"+u+"</b> ("+n+" questions): "+ts.map(function(l){return N[l].t;}).join(" · ")+"."));});
function gotIt(q){var s=S[q.id];return !!(s&&s.ok);}
function overall(){var g=Q.filter(gotIt).length;$("overall").textContent=g?("So far you have "+g+" of "+Q.length+" questions right on the last try."):(Q.length+" questions across "+TOPICS.length+" topics.");}
overall();

/* notes */
UNITS.forEach(function(u,i){$("notesBody").appendChild(el("div","unit",u));
  TOPICS.filter(function(l){return N[l].u===i;}).forEach(function(l){
    var d=el("details"),n=Q.filter(function(q){return q[0]===l;}).length;
    d.appendChild(el("summary",null,N[l].t));
    d.appendChild(el("ul",null,N[l].p.map(function(p){return "<li>"+p+"</li>";}).join("")));
    var b=el("button","chip","Practice this topic ("+n+")");b.style.margin="0 0 14px";
    b.addEventListener("click",function(){sel={u:-1,l:l};syncControls();show("quiz");next();});
    d.appendChild(b);$("notesBody").appendChild(d);});});
$("find").addEventListener("input",function(){var v=this.value.trim().toLowerCase(),hits=0;
  [].forEach.call($("notesBody").querySelectorAll("details"),function(d){
    var m=!v||d.textContent.toLowerCase().indexOf(v)>=0;d.hidden=!m;d.open=!!v&&m;if(m)hits++;});
  [].forEach.call($("notesBody").querySelectorAll(".unit"),function(u){u.hidden=!!v;});
  $("findMsg").textContent=v?(hits?hits+(hits>1?" topics mention this.":" topic mentions this."):"Nothing found. Try a shorter word."):"";});

/* cases */
CASES.forEach(function(c){var card=el("div","card");
  card.appendChild(el("h2",null,c.t));card.appendChild(el("p",null,c.s));
  c.q.forEach(function(x){var d=el("details","inner");
    d.appendChild(el("summary",null,x[0]));
    d.appendChild(el("ul",null,x[1].map(function(p){return "<li>"+p+"</li>";}).join("")));
    card.appendChild(d);});
  $("casesBody").appendChild(card);});

/* quiz */
var sel={u:-1,l:0},cur=null,queue=[],turn=0,streak=0,last=null;
function pool(){return Q.filter(function(q){return sel.l?q[0]===sel.l:(sel.u<0||N[q[0]].u===sel.u);});}
function chip(txt,u){var b=el("button","chip",txt);b.dataset.u=u;b.addEventListener("click",function(){sel={u:u,l:0};syncControls();next();});$("unitChips").appendChild(b);}
chip("All",-1);UNITS.forEach(function(u,i){chip(u,i);});
var ls=$("lessonSel");ls.appendChild(new Option("Or pick one topic…",0));
TOPICS.forEach(function(l){ls.appendChild(new Option(N[l].t,l));});
ls.addEventListener("change",function(){sel={u:-1,l:+ls.value};syncControls();next();});
function syncControls(){[].forEach.call($("unitChips").children,function(b){b.setAttribute("aria-pressed",!sel.l&&+b.dataset.u===sel.u);});ls.value=sel.l;queue=[];}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pick(){var p=pool();
  for(var i=0;i<queue.length;i++){if(queue[i].at<=turn&&p.indexOf(queue[i].q)>=0){return queue.splice(i,1)[0].q;}}
  var c=p.filter(function(q){return q!==last&&!gotIt(q);});
  if(!c.length)c=p.filter(function(q){return q!==last;});
  if(!c.length)c=p;
  var min=Math.min.apply(null,c.map(function(q){return (S[q.id]&&S[q.id].n)||0;}));
  c=c.filter(function(q){return ((S[q.id]&&S[q.id].n)||0)===min;});
  return c[Math.floor(Math.random()*c.length)];}
function progress(){var p=pool(),g=p.filter(gotIt).length;
  $("barFill").style.width=(p.length?100*g/p.length:0)+"%";
  $("progTxt").textContent=g+" of "+p.length+" right"+(g===p.length&&p.length?" · all done, keep going to review":"");
  $("streakTxt").textContent=streak>1?("In a row: "+streak):"";}
function next(){cur=pick();last=cur;turn++;
  var tf=cur.length===5;
  $("qTag").textContent=(tf?"True or false · ":"")+N[cur[0]].t;
  $("qText").textContent=cur[1];
  var o=$("opts");o.innerHTML="";$("after").hidden=true;
  (tf?["True","False"]:shuffle(cur.slice(2,6))).forEach(function(t){var b=el("button","opt");b.textContent=t;b.addEventListener("click",function(){answer(b,t);});o.appendChild(b);});
  progress();}
function answer(btn,t){var ok=t===cur[2],s=S[cur.id]||(S[cur.id]={n:0,ok:0});
  s.n++;s.ok=ok?1:0;save();
  [].forEach.call($("opts").children,function(b){b.disabled=true;if(b.textContent===cur[2])b.classList.add("right");});
  if(!ok){btn.classList.add("wrong");streak=0;queue.push({q:cur,at:turn+3});}else streak++;
  $("verdict").innerHTML=ok?'<b class="y">Correct.</b>':'<b class="n">Not this one.</b> Answer: '+esc(cur[2]);
  $("why").textContent=cur[cur.length-1];
  $("after").hidden=false;progress();$("nextBtn").focus({preventScroll:true});$("after").scrollIntoView({block:"nearest"});}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
$("nextBtn").addEventListener("click",next);
$("resetBtn").addEventListener("click",function(){pool().forEach(function(q){delete S[q.id];});save();queue=[];streak=0;next();});
document.addEventListener("keydown",function(e){if($("quiz").hidden)return;
  if(!$("after").hidden&&(e.key==="Enter"||e.key===" ")){e.preventDefault();next();return;}
  var i="1234".indexOf(e.key);if(i>=0&&$("after").hidden){var b=$("opts").children[i];if(b)b.click();}});
syncControls();next();
})();
