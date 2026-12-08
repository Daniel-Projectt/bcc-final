/* Click-through in headless Chromium. node src/check.js <playwright-core dir> <chrome.exe> <index.html> <screenshot dir> */
const {chromium}=require(process.argv[2]);
(async()=>{
  const b=await chromium.launch({executablePath:process.argv[3],headless:true});
  const p=await b.newPage({viewport:{width:420,height:820}});
  const errs=[];p.on("pageerror",e=>errs.push(String(e)));p.on("console",m=>{if(m.type()==="error")errs.push(m.text());});
  await p.goto("file:///"+process.argv[4].replace(/\\/g,"/"));
  const shot=n=>p.screenshot({path:process.argv[5]+"/"+n+".png"});
  const vis=()=>p.evaluate(()=>[].filter.call(document.querySelectorAll(".topic"),s=>getComputedStyle(s).display!=="none").map(s=>s.id).join(","));
  const panels=()=>p.evaluate(()=>[].filter.call(document.querySelectorAll(".topic:not([hidden]) .panel"),s=>getComputedStyle(s).display!=="none").map(s=>s.dataset.panel).join(","));
  const ox=async w=>console.log("  overflow-x at "+w+":",await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
  console.log("visible at load:",await vis(),"|",await panels());
  await shot("g1");
  await p.check('#guideRoot input[data-g="g-god"]');console.log("guide:",await p.textContent("#gCount"));
  await p.click('#gi-g-four button[data-go]');await p.waitForTimeout(300);
  console.log("study it ->",await vis(),"|",await panels(),"| open:",await p.evaluate(()=>document.getElementById("n-12").open));
  await ox("heart notes");await shot("g2");
  for(const tp of ["change","heart","skills"]){
    await p.click('.topic-btn[data-topic="'+tp+'"]');
    await p.click('.seg[data-modes="'+tp+'"] button[data-mode="cards"]');
    await p.click("#"+tp+"Cards .flip");await p.click("#"+tp+"Cards .next");
    const counter=await p.textContent("#"+tp+"Cards .counter");
    await p.click('.seg[data-modes="'+tp+'"] button[data-mode="match"]');
    const tiles=await p.$$eval("#"+tp+"Match .tile",t=>t.length);
    await p.click('.seg[data-modes="'+tp+'"] button[data-mode="quiz"]');
    for(let i=0;i<10;i++){
      const idx=await p.evaluate(id=>{const o=[...document.querySelectorAll("#"+id+" .opt")];return o.length;},tp+"Quiz");
      await p.click("#"+tp+"Quiz .opt:nth-child("+(i%2?1:Math.min(2,idx))+")");
      if(i===0&&tp==="change"){await shot("g3");await ox("quiz");}
      await p.click("#"+tp+"Quiz .next");
    }
    console.log(tp+": cards",counter,"| match tiles",tiles,"| quiz result",await p.textContent("#"+tp+"Quiz .big"),"|",await p.textContent("#"+tp+"Quiz h3"));
  }
  await p.click('.topic-btn[data-topic="essays"]');console.log("essays:",await panels(),"| cases:",await p.$$eval("#essayCases details.fold",d=>d.length));
  await p.click("#essayCases details.outline summary");await shot("g4");await ox("cases");
  for(const m of ["outlines","practice","match","quiz"]){await p.click('.seg[data-modes="essays"] button[data-mode="'+m+'"]');}
  await p.click('.seg[data-modes="essays"] button[data-mode="practice"]');
  await p.fill("#prBox","God works first and then we respond.");console.log("practice:",await p.textContent("#prWords"),"| prompts:",await p.$$eval("#prSel option",o=>o.length));
  await p.click('.topic-btn[data-topic="exam"]');await p.click("#mxStart");
  for(let i=0;i<25;i++){await p.click("#mockExam .opt:nth-child(1)");await p.click("#mockExam .next");}
  console.log("mock:",await p.textContent("#mockExam .big"),"| rows:",await p.$$eval("#mockExam .tbl tr",r=>r.length));
  await shot("g5");
  await p.fill("#findBox","passport");await p.waitForTimeout(250);
  console.log("search hits:",await p.$$eval("#findRes a",a=>a.length));
  await p.click("#findRes a");await p.waitForTimeout(300);console.log("search ->",await vis(),"|",await panels());
  await p.reload();console.log("after reload:",await vis(),"| guide saved:",await p.evaluate(()=>localStorage.getItem("bccf.guide")));
  await p.setViewportSize({width:1200,height:900});await p.click('.topic-btn[data-topic="guide"]');await shot("g6");
  console.log("errors:",errs.length?errs:"none");
  await b.close();
})().catch(e=>{console.error("FAIL",e);process.exit(1);});
