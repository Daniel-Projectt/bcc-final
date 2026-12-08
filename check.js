const {chromium}=require(process.argv[2]);
(async()=>{
  const b=await chromium.launch({executablePath:process.argv[3],headless:true});
  const p=await b.newPage({viewport:{width:420,height:820}});
  const errs=[];p.on("pageerror",e=>errs.push(String(e)));p.on("console",m=>{if(m.type()==="error")errs.push(m.text());});
  await p.goto("file:///"+process.argv[4].replace(/\\/g,"/"));
  const vis=async()=>p.evaluate(()=>["start","quiz","notes","cases"].filter(i=>getComputedStyle(document.getElementById(i)).display!=="none").join(","));
  console.log("visible at load:",await vis());
  await p.screenshot({path:process.argv[5]+"/s1.png",fullPage:true});
  await p.click("#startBtn");console.log("after start:",await vis());
  // answer 12 questions: first wrong on purpose, rest right
  for(let i=0;i<12;i++){
    const right=await p.evaluate(()=>{const t=document.getElementById("qText").textContent;return Q.find(q=>q[1]===t)[2];});
    const btns=await p.$$("#opts .opt");let clicked=false;
    for(const x of btns){const t=await x.textContent();if((i===0)?(t!==right):(t===right)){await x.click();clicked=true;break;}}
    if(!clicked)throw new Error("no click");
    if(i===0)await p.screenshot({path:process.argv[5]+"/s2.png",fullPage:true});
    await p.click("#nextBtn");
  }
  console.log("progress:",await p.textContent("#progTxt"),"|",await p.textContent("#streakTxt"));
  await p.click('#unitChips .chip[data-u="3"]');
  console.log("cases unit:",await p.textContent("#progTxt"),"| tag:",await p.textContent("#qTag"));
  await p.selectOption("#lessonSel","12");
  console.log("topic 12:",await p.textContent("#progTxt"),"| tag:",await p.textContent("#qTag"));
  await p.click('nav button[data-tab="notes"]');console.log("notes:",await vis());
  await p.click("#notesBody details:nth-of-type(1) summary");
  await p.screenshot({path:process.argv[5]+"/s3.png"});
  await p.fill("#find","passport");console.log("search:",await p.textContent("#findMsg"),"| open:",await p.evaluate(()=>document.querySelectorAll("#notesBody details[open]").length));
  await p.click('nav button[data-tab="cases"]');console.log("cases:",await vis(),"| cards:",await p.evaluate(()=>document.querySelectorAll("#casesBody .card").length));
  await p.click("#casesBody details:nth-of-type(1) summary");await p.screenshot({path:process.argv[5]+"/s4.png"});
  const tf=await p.evaluate(()=>{const q=Q.find(q=>q.length===5);return q[1];});
  console.log("overflow-x:",await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
  await p.reload();await p.click("#startBtn");
  console.log("after reload overall saved:",await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem("bccFinal.v1"))).length));
  console.log("errors:",errs.length?errs:"none");
  await b.close();
})().catch(e=>{console.error("FAIL",e);process.exit(1);});
