/* Content checks, run by build.sh. */
const fs=require("fs"),path=require("path"),S=__dirname;
const code=["02a-data.js","02b-extra.js","03a-core.js","03b-ui.js"].map(f=>fs.readFileSync(path.join(S,f),"utf8")).join("\n");
const m={exports:{}};new Function("module",'"use strict";'+code)(m);const X=m.exports;
let bad=0;const fail=s=>{bad++;console.log("FAIL "+s);};
const seen=new Set(),per={};
X.Q.forEach((q,i)=>{
  const tf=q.length===5;
  if(q.length!==7&&!tf)fail("Q"+i+" length "+q.length);
  if(!X.N[q[0]])fail("Q"+i+" no topic");
  if(tf&&!((q[2]==="True"&&q[3]==="False")||(q[2]==="False"&&q[3]==="True")))fail("Q"+i+" bad T/F");
  if(!tf&&new Set(q.slice(2,6)).size!==4)fail("Q"+i+" duplicate option: "+q[1]);
  if(q.some(x=>typeof x==="string"&&!x.trim()))fail("Q"+i+" empty");
  if(seen.has(q[1]))fail("duplicate question: "+q[1]);seen.add(q[1]);
  per[q[0]]=(per[q[0]]||0)+1;
  if(!tf){const L=q.slice(2,6).map(s=>s.length);if(L[0]>2.2*Math.max(L[1],L[2],L[3])&&L[0]>30)console.log("  long-answer giveaway? "+q[1]);}
});
Object.keys(X.N).forEach(l=>{if(!per[l])fail("no questions for topic "+l);});
X.TP.forEach(tp=>{const P=X.PAIRS[tp];if(!P||P.length<6)fail("pairs "+tp);
  if(new Set(P.map(p=>p[0])).size!==P.length||new Set(P.map(p=>p[1])).size!==P.length)fail("duplicate pair in "+tp);
  if(X.topicQuestions(tp,null,10).length!==10)fail("topic quiz "+tp);});
const anchors=new Set(Object.keys(X.N).map(id=>"n-"+id));let gi=0;const ids=new Set();
X.GUIDE.sections.forEach(s=>s.items.forEach(it=>{gi++;if(ids.has(it.id))fail("guide id "+it.id);ids.add(it.id);
  if(it.a&&!anchors.has(it.a))fail("guide anchor "+it.a);if(!/^(change|heart|skills|essays)\/\w+$/.test(it.go))fail("guide go "+it.go);if(!it.short)fail("guide short "+it.id);}));
[15,25,40].forEach(n=>{const q=X.mockQuestions({n:n,types:"all",topics:[]});if(q.length!==n)fail("mock "+n+" gave "+q.length);
  if(X.questionsByKeys(q.map(x=>x.key)).length!==n)fail("mock keys do not rebuild");});
if(X.mockQuestions({n:15,types:"tf",topics:[]}).some(q=>q.kind!=="tf"))fail("tf filter");
const all=JSON.stringify(X).toLowerCase();["cooked","bruh","cheeks","goat","lol"].forEach(w=>{if(new RegExp("\b"+w+"\b").test(all))fail("slang: "+w);});
if(/<\/script/i.test(code))fail("script close in source");
console.log("questions",X.Q.length,"(T/F",X.Q.filter(q=>q.length===5).length+")","topics",Object.keys(X.N).length,"pairs",X.TP.map(t=>X.PAIRS[t].length).join("+"),"guide items",gi,"cases",X.CASES.length,"essays",X.ESSAYS.length);
if(bad){console.log("ERRORS",bad);process.exit(1);}console.log("all checks passed");
