const fs=require("fs"),path=require("path"),D=__dirname;
const r=f=>fs.readFileSync(path.join(D,f),"utf8").replace(/\r/g,"");
const data=r("data.js"),eng=r("engine.js");
/* checks */
const {N,Q,UNITS,CASES}=new Function(data+";return {N,Q,UNITS,CASES};")();
let bad=0;const seen=new Set(),per={};
Q.forEach((q,i)=>{
  const e=m=>{bad++;console.log("Q"+i+" ["+q[0]+"] "+m+": "+q[1]);};
  const tf=q.length===5;if(q.length!==7&&!tf)e("length "+q.length);if(tf&&!((q[2]==="True"&&q[3]==="False")||(q[2]==="False"&&q[3]==="True")))e("bad T/F");
  if(!N[q[0]])e("no lesson");
  if(!tf&&new Set(q.slice(2,6)).size!==4)e("duplicate option");
  if(q.some(x=>typeof x==="string"&&!x.trim()))e("empty");
  if(seen.has(q[1]))e("duplicate question");seen.add(q[1]);
  per[q[0]]=(per[q[0]]||0)+1;
  if(tf)return;const L=q.slice(2,6).map(s=>s.length);
  if(L[0]>2.2*Math.max(L[1],L[2],L[3])&&L[0]>30)console.log("  long-answer giveaway? ["+q[0]+"] "+q[1]);
});
console.log("questions",Q.length,"topics",Object.keys(N).length,"T/F",Q.filter(q=>q.length===5).length,"cases",CASES.length,JSON.stringify(per));
Object.keys(N).forEach(l=>{if(!per[l]){bad++;console.log("no questions for",l);}});
if(bad){console.log("ERRORS",bad);process.exit(1);}
if(data.includes("</script")||eng.includes("</script"))throw new Error("script close in source");
fs.writeFileSync(path.join(D,"index.html"),r("shell.html").replace("/*DATA*/",()=>data).replace("/*ENGINE*/",()=>eng));
console.log("built",fs.statSync(path.join(D,"index.html")).size,"bytes");
