/* ================================================================ small helpers */
function segWire(sel, attr, fn){
  var seg = $(sel); if(!seg) return;
  seg.addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest("button["+attr+"]") : null;
    if(!b) return;
    $$("button", seg).forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); });
    fn(b.getAttribute(attr));
  });
}
function divider(){ return '<div class="divider"><span>&#9670;</span></div>'; }
function getJSON(k, dflt){ try{ var v = store.get(k); return v ? JSON.parse(v) : dflt; }catch(e){ return dflt; } }

/* ---- collapsible sections: open/closed state is remembered per section ---- */
function isOpen(id, dflt){ var s = store.get("fold:"+id); return s === null ? !!dflt : s === "1"; }
function fold(id, title, body, o){
  o = o || {};
  return '<details class="fold'+(o.wide ? ' wide' : '')+'" data-fold="'+id+'"'+(isOpen(id, o.open) ? ' open' : '')+(o.anchor ? ' id="'+o.anchor+'"' : '')+'>'+
    '<summary><span>'+title+'</span>'+(o.meta !== undefined ? '<span class="meta">'+o.meta+'</span>' : '')+'</summary>'+
    '<div class="fold-body">'+body+'</div></details>';
}
function more(id, label, body){
  return '<details class="more" data-fold="'+id+'"'+(isOpen(id, false) ? ' open' : '')+'><summary>'+label+'</summary>'+body+'</details>';
}
function foldBar(){ return '<div class="foldbar"><button class="btn sm" type="button" data-fx="open">Expand all</button><button class="btn sm" type="button" data-fx="close">Collapse all</button></div>'; }
function wireFolds(root){
  $$("details[data-fold]", root).forEach(function(d){
    d.addEventListener("toggle", function(){ store.set("fold:"+d.getAttribute("data-fold"), d.open ? "1" : "0"); });
  });
  $$(".foldbar button[data-fx]", root).forEach(function(b){
    b.addEventListener("click", function(){
      var open = b.getAttribute("data-fx") === "open";
      $$("details[data-fold], details.outline", root).forEach(function(d){
        d.open = open;
        if(d.getAttribute("data-fold")) store.set("fold:"+d.getAttribute("data-fold"), open ? "1" : "0");
      });
    });
  });
}
function openAncestors(el){ for(var n = el; n && n.tagName; n = n.parentNode){ if(n.tagName === "DETAILS") n.open = true; } }

/* ================================================================ final guide */
function renderGuide(){
  var done = getJSON("guide", {}), total = 0;
  GUIDE.sections.forEach(function(s){ total += s.items.length; });
  var html =
    '<div class="gtop"><div class="box"><h4>What’s on the exam</h4><ul>'+GUIDE.format.map(function(f){ return "<li>"+f+"</li>"; }).join("")+'</ul></div>'+
    '<div class="box"><h4>The rules</h4><ul>'+GUIDE.rules.map(function(r){ return "<li>"+r+"</li>"; }).join("")+'</ul></div></div>'+
    '<div class="gprog"><span class="count" id="gCount"></span><div class="bar"><i id="gBar" style="width:0"></i></div></div>'+
    '<div class="gsec">'+foldBar()+'</div>';
  GUIDE.sections.forEach(function(s, si){
    var body = (s.ask ? '<p class="gask">'+s.ask+'</p>' : '') + s.items.map(function(it){
      return '<div class="gitem'+(done[it.id] ? " ok" : "")+'" data-gi="'+it.id+'" id="gi-'+it.id+'">'+
        '<input type="checkbox" aria-label="I can explain '+strip(it.t)+'" data-g="'+it.id+'"'+(done[it.id] ? " checked" : "")+'>'+
        '<div><div class="gt">'+it.t+''+'</div>'+
          (it.ask ? '<div class="gq">'+it.ask+'</div>' : '')+
          '<div class="gs">'+it.short+'</div></div>'+
        '<button class="btn" type="button" data-go="'+it.go+'"'+(it.a ? ' data-a="'+it.a+'"' : '')+'>Study it</button></div>';
    }).join("");
    html += '<div class="gsec">'+fold("guide-"+si, s.h, body, {open:true, meta:'<span data-gm="'+si+'"></span>'})+'</div>';
  });
  html += '<div class="gsec"><h2>To prepare for the exam</h2>'+divider()+
    '<div class="box"><ul>'+GUIDE.prep.map(function(p){ return "<li>"+p+"</li>"; }).join("")+'</ul></div>'+
    '<p class="gask" style="margin-top:14px">The exam is open-notes. Printing this list gives you a one-page map of everything it covers.</p>'+
    '<div class="toolbar">'+
      '<button class="btn primary" type="button" data-go="exam/mock">Mock exam</button>'+
      '<button class="btn" type="button" data-go="change/match">Matching</button>'+
      '<button class="btn" type="button" data-go="essays/cases">Case studies</button>'+
      '<button class="btn" type="button" data-go="essays/practice">Essay practice</button>'+
      '<button class="btn" type="button" data-go="essays/practice" data-reflect="1">More reflective prompts</button>'+
      '<button class="btn" type="button" id="gPrint">Print this guide</button>'+
      '<button class="btn" type="button" id="gReset">Reset my checkmarks</button>'+
    '</div></div>';
  $("#guideRoot").innerHTML = html;
  wireFolds($("#guideRoot"));
  function progress(){
    var d = getJSON("guide", {}), n = Object.keys(d).filter(function(k){ return d[k]; }).length;
    $("#gCount").innerHTML = "Ready on <b>"+n+" of "+total+"</b>";
    $("#gBar").style.width = (n/total*100) + "%";
    GUIDE.sections.forEach(function(s, si){
      var k = s.items.filter(function(it){ return d[it.id]; }).length;
      var m = $('#guideRoot [data-gm="'+si+'"]'); if(m) m.textContent = k + " of " + s.items.length + " ready";
    });
  }
  var resetArmed = null;
  $("#gReset").addEventListener("click", function(){
    var b = this;
    if(!resetArmed){
      b.textContent = "Tap again to clear all";
      resetArmed = setTimeout(function(){ resetArmed = null; b.textContent = "Reset my checkmarks"; }, 4000);
      return;
    }
    clearTimeout(resetArmed); resetArmed = null;
    store.set("guide", "{}"); renderGuide();
  });
  $$("#guideRoot input[data-g]").forEach(function(cb){
    cb.addEventListener("change", function(){
      var d = getJSON("guide", {}); d[cb.getAttribute("data-g")] = cb.checked; store.set("guide", JSON.stringify(d));
      cb.closest(".gitem").classList.toggle("ok", cb.checked); progress();
    });
  });
  $$("#guideRoot [data-go]").forEach(function(b){
    b.addEventListener("click", function(){
      if(b.getAttribute("data-reflect")) practiceKey = "r:0";
      goTo(b.getAttribute("data-go"), b.getAttribute("data-a"));
    });
  });
  $("#gPrint").addEventListener("click", function(){ window.print(); });
  progress();
}
function goTo(path, anchor){
  var parts = path.split("/"), t = parts[0], m = parts[1];
  currentMode[t] = m;
  showTopic(t);
  if(!anchor){ window.scrollTo({top:$(".topics").offsetTop - 8, behavior:"smooth"}); return; }
  setTimeout(function(){
    var el = document.getElementById(anchor);
        if(!el) return;
    openAncestors(el);
    if(el.tagName === "DETAILS") el.open = true;
    $$("details.more", el).forEach(function(d){ d.open = true; });
    el.scrollIntoView({behavior:"smooth", block:"start"});
    el.classList.add("flashhit"); setTimeout(function(){ el.classList.remove("flashhit"); }, 1800);
  }, 60);
}

/* ================================================================ notes */
var TOPIC_IDS = Object.keys(N).map(Number).sort(function(a, b){ return a - b; });
function topicsOf(tp){ return TOPIC_IDS.filter(function(id){ return TP[N[id].u] === tp; }); }
function renderNotes(tp){
  var root = $("#"+tp+"Notes"), ids = topicsOf(tp);
  root.innerHTML = '<div class="secnav">'+ids.map(function(id){ return '<a href="#n-'+id+'" data-a="n-'+id+'">'+N[id].t+'</a>'; }).join("")+'</div>'+
    foldBar()+
    ids.map(function(id, i){
      var n = QB.filter(function(b){ return b.n === id; }).length;
      return fold("n-"+id, N[id].t, '<div class="note-sec"><ul>'+N[id].p.map(function(p){ return "<li>"+p+"</li>"; }).join("")+'</ul></div>',
                  {open:i === 0, anchor:"n-"+id, meta:n+" questions"});
    }).join("");
  wireFolds(root);
  $$(".secnav a", root).forEach(function(a){
    a.addEventListener("click", function(e){
      e.preventDefault();
      var el = document.getElementById(a.getAttribute("data-a"));
      if(el){ el.open = true; el.scrollIntoView({behavior:"smooth", block:"start"}); }
    });
  });
}

/* ================================================================ case studies */
function renderCases(){
  var caseNotes = topicsOf("cases").map(function(id){
    return fold("n-"+id, "Facts: "+N[id].t, '<div class="note-sec"><ul>'+N[id].p.map(function(p){ return "<li>"+p+"</li>"; }).join("")+'</ul></div>', {open:false, anchor:"n-"+id});
  }).join("");
  $("#essayCases").innerHTML = foldBar() + CASES.map(function(c, i){
    var body = '<div class="casecard" style="box-shadow:none;border:0;padding:0;margin:0"><p>'+c.s+'</p>'+
      c.q.map(function(x){
        return '<details class="outline" style="margin:12px 0 0;box-shadow:none"><summary style="font-size:15.5px">'+x[0]+'</summary><div class="body">'+
          '<ul>'+x[1].map(function(a){ return "<li>"+a+"</li>"; }).join("")+'</ul></div></details>';
      }).join("")+'</div>';
    return fold("case-"+i, c.t, body, {open:i === 0, anchor:"case-"+i, meta:c.q.length+(c.q.length === 1 ? " prompt" : " prompts")});
  }).join("") +
  '<p class="note">Lines marked “suggested” are a reasoned outline, not the professor’s answer.</p>' + caseNotes;
  wireFolds($("#essayCases"));
}

/* ================================================================ essays */
function renderOutlines(){
  var html = foldBar() + ESSAYS.map(function(es){
    return '<details class="outline" id="es-'+es.id+'"><summary>'+es.q+'</summary><div class="body">'+
      '<h4>A thesis to build on</h4><p>'+es.thesis+'</p>'+
      '<h4>Points to hit</h4><ul>'+es.pts.map(function(p){ return "<li>"+p+"</li>"; }).join("")+'</ul>'+
      '<h4>Make it stand out</h4><p>'+es.tip+'</p></div></details>';
  }).join("");
  html += '<div class="note-sec" style="margin-top:30px"><h2>More prompts</h2>'+divider()+
    '<p style="text-align:center;color:var(--ink-soft)">More reflection questions, taken from the lecture slides, to rehearse:</p><ul>'+
    REFLECT.map(function(r){ return "<li>"+r+"</li>"; }).join("")+'</ul></div>';
  $("#essayOutlines").innerHTML = html;
  wireFolds($("#essayOutlines"));
}
var practiceKey = store.get("practice") || "e:both", practiceTimer = null, practiceBuilt = false;
var REFLECT_CHECKS = ["Name the idea precisely.","Tie it to a Scripture text or a lecture source.","Apply it to a case from class (Sheila, Jane, Andy…).","Say what it changes in how you would actually care for someone."];
function practiceItem(k){
  var m = /^([er]):(.+)$/.exec(k) || ["","e","both"];
  if(m[1] === "r"){ var i = parseInt(m[2],10) || 0; return {q:REFLECT[i] || REFLECT[0], pts:REFLECT_CHECKS, outline:null}; }
  var es = ESSAYS.filter(function(x){ return x.id === m[2]; })[0] || ESSAYS[0];
  return {q:es.q, pts:es.pts, outline:es};
}
function renderPractice(){
  var opts = ESSAYS.map(function(es, i){ return '<option value="e:'+es.id+'">Essay '+(i+1)+' — '+strip(es.q).slice(0,70)+'…</option>'; }).join("")+
             REFLECT.map(function(r, i){ return '<option value="r:'+i+'">Reflective '+(i+1)+' — '+r.slice(0,70)+(r.length > 70 ? "…" : "")+'</option>'; }).join("");
  $("#essayPractice").innerHTML = '<div class="practice">'+
    '<div class="toolbar"><span class="label">Prompt</span><select id="prSel" style="font-family:var(--serif);font-size:15px;padding:8px 10px;border:1px solid var(--line-strong);border-radius:3px;background:#fff;max-width:100%">'+opts+'</select></div>'+
    '<p class="prompt" id="prText"></p>'+
    '<div class="toolbar"><span class="label">Timer</span><div class="seg" id="prTimer"><button type="button" data-min="0" aria-pressed="true">Off</button><button type="button" data-min="15" aria-pressed="false">15 min</button><button type="button" data-min="25" aria-pressed="false">25 min</button></div></div>'+
    '<textarea id="prBox" placeholder="Write your answer here. It saves on this device as you type."></textarea>'+
    '<div class="pmeta"><span id="prWords">0 words</span><span id="prClock"></span><span>Saved on this device</span></div>'+
    '<h3 class="h2" style="font-size:19px;margin-top:26px">Check yourself</h3><div class="checks" id="prChecks"></div>'+
    '<details class="outline" id="prOutlineBox" style="margin-top:18px"><summary>Show the outline</summary><div class="body" id="prOutline"></div></details>'+
  '</div>';
  var sel = $("#prSel");
  sel.addEventListener("change", function(){ loadPractice(sel.value); });
  $("#prBox").addEventListener("input", function(){ store.set("draft:"+practiceKey, this.value); words(); });
  segWire("#prTimer", "data-min", function(v){ startTimer(parseInt(v,10)); });
  practiceBuilt = true;
  loadPractice(practiceKey);
}
function words(){ var v = $("#prBox").value.trim(); $("#prWords").textContent = (v ? v.split(/\s+/).length : 0) + " words"; }
function loadPractice(k){
  practiceKey = k; store.set("practice", k);
  var it = practiceItem(k);
  if($("#prSel").value !== k) $("#prSel").value = k;
  $("#prText").innerHTML = it.q;
  $("#prBox").value = store.get("draft:"+k) || ""; words();
  var chk = getJSON("chk:"+k, []);
  $("#prChecks").innerHTML = it.pts.map(function(p, i){
    return '<label'+(chk.indexOf(i) >= 0 ? ' class="done"' : '')+'><input type="checkbox" data-c="'+i+'"'+(chk.indexOf(i) >= 0 ? " checked" : "")+'> <span>'+p+'</span></label>';
  }).join("");
  $$("#prChecks input").forEach(function(cb){
    cb.addEventListener("change", function(){
      var c = getJSON("chk:"+practiceKey, []), i = parseInt(cb.getAttribute("data-c"),10);
      c = c.filter(function(x){ return x !== i; }); if(cb.checked) c.push(i);
      store.set("chk:"+practiceKey, JSON.stringify(c)); cb.parentNode.classList.toggle("done", cb.checked);
    });
  });
  var box = $("#prOutlineBox");
  if(it.outline){ box.hidden = false; box.open = false; $("#prOutline").innerHTML = '<h4>A thesis to build on</h4><p>'+it.outline.thesis+'</p><h4>Make it stand out</h4><p>'+it.outline.tip+'</p>'; }
  else box.hidden = true;
}
function startTimer(min){
  if(practiceTimer){ clearInterval(practiceTimer); practiceTimer = null; }
  var clock = $("#prClock"); clock.style.color = "";
  if(!min){ clock.textContent = ""; return; }
  var end = Date.now() + min*60000;
  function tick(){
    var s = Math.max(0, Math.round((end - Date.now())/1000));
    clock.textContent = Math.floor(s/60) + ":" + ("0"+(s%60)).slice(-2) + " left";
    if(s === 0){ clock.textContent = "Time — finish your sentence"; clock.style.color = "var(--bad)"; clearInterval(practiceTimer); practiceTimer = null; }
  }
  tick(); practiceTimer = setInterval(tick, 1000);
}
/* ================================================================ mock exam */
var mockCfg = getJSON("mockcfg", {n:25, types:"all", topic:"all"});
function renderMockSetup(){
  var root = $("#mockExam");
  function seg(id, attr, val, list){
    return '<div class="seg" id="'+id+'">'+list.map(function(o){ return '<button type="button" '+attr+'="'+o[0]+'" aria-pressed="'+(String(o[0]) === String(val))+'">'+o[1]+'</button>'; }).join("")+'</div>';
  }
  root.innerHTML = '<div class="quizWrap"><div class="qcard card-corners">'+CORNERS+
    '<div class="qnum">Mock exam</div><p class="qtext">Set it up, then answer against the whole final. Each run is drawn fresh.</p>'+
    '<div class="setup">'+
      '<div class="row"><span class="label">Length</span><br>'+seg("mxN","data-n",mockCfg.n,[[15,"15"],[25,"25"],[40,"40"]])+'</div>'+
      '<div class="row"><span class="label">Question types</span><br>'+seg("mxT","data-t",mockCfg.types,[["all","Everything"],["mc","Multiple choice"],["tf","True / false"]])+'</div>'+
      '<div class="row"><span class="label">Topics</span><br>'+seg("mxP","data-p",mockCfg.topic,[["all","Everything"],["change","Biblical Change"],["heart","Heart"],["skills","Stages & Skills"],["cases","Cases"]])+'</div>'+
      '<div class="row" style="margin-top:22px"><button class="btn primary" type="button" id="mxStart">Start the mock exam</button></div>'+
      '<p class="hint" style="margin-top:12px">Matching, the case studies and the essay are practiced in their own tabs.</p>'+
    '</div></div></div>';
  segWire("#mxN","data-n",function(v){ mockCfg.n = parseInt(v,10); store.set("mockcfg", JSON.stringify(mockCfg)); });
  segWire("#mxT","data-t",function(v){ mockCfg.types = v; store.set("mockcfg", JSON.stringify(mockCfg)); });
  segWire("#mxP","data-p",function(v){ mockCfg.topic = v; store.set("mockcfg", JSON.stringify(mockCfg)); });
  $("#mxStart").addEventListener("click", function(){
    engines.mock = makeQuiz(root, function(){ return mockQuestions({n:mockCfg.n, types:mockCfg.types, topics:mockCfg.topic === "all" ? [] : [mockCfg.topic]}); },
                            {showTopic:true, againLabel:"New mock exam", onSetup:renderMockSetup});
    engines.mock.start(null);
  });
  engines.mock = null;
}

/* ================================================================ wiring */
var engines = {};
["change","heart","skills"].forEach(function(tp){
  engines[tp+"Cards"] = makeCards($("#"+tp+"Cards")); engines[tp+"Cards"].load(pairDeck(PAIRS[tp]));
  $("#"+tp+"Shuffle").addEventListener("click", function(){ engines[tp+"Cards"].load(pairDeck(PAIRS[tp])); });
});
TP.forEach(function(tp){
  engines[tp+"Match"] = makeMatch($("#"+tp+"Match"), function(){ return matchRound(tp, 6); });
  engines[tp+"Quiz"]  = makeQuiz($("#"+tp+"Quiz"), function(){ return topicQuestions(tp, null, 10); });
});

renderGuide(); renderNotes("change"); renderNotes("heart"); renderNotes("skills"); renderOutlines(); renderCases();

var ON_SHOW = {
  "essays/match":  function(){ engines.casesMatch.ensure(); },
  "essays/quiz":   function(){ engines.casesQuiz.ensure(); },
  "essays/practice":function(){ if(!practiceBuilt) renderPractice(); else loadPractice(practiceKey); },
  "exam/mock":     function(){ if(!engines.mock) renderMockSetup(); }
};
var KEYS = {
  "essays/quiz":   function(e){ return engines.casesQuiz.keys(e); },
  "exam/mock":     function(e){ return engines.mock ? engines.mock.keys(e) : false; }
};
["change","heart","skills"].forEach(function(tp){
  ON_SHOW[tp+"/match"] = function(){ engines[tp+"Match"].ensure(); };
  ON_SHOW[tp+"/quiz"]  = function(){ engines[tp+"Quiz"].ensure(); };
  KEYS[tp+"/cards"] = function(e){ return engines[tp+"Cards"].keys(e); };
  KEYS[tp+"/quiz"]  = function(e){ return engines[tp+"Quiz"].keys(e); };
});
var TOPICS = ["guide","change","heart","skills","essays","exam"];
var currentTopic = "guide", currentMode = {guide:"overview", change:"notes", heart:"notes", skills:"notes", essays:"cases", exam:"mock"};
function showMode(topic, mode){
  currentMode[topic] = mode;
  $$('.seg[data-modes="'+topic+'"] button').forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode)); });
  $$('#topic-'+topic+' .panel').forEach(function(p){ p.hidden = (p.getAttribute("data-panel") !== topic+"/"+mode); });
  var id = topic+"/"+mode;
  if(ON_SHOW[id]) ON_SHOW[id]();
  store.set("mode."+topic, mode);
}
function showTopic(id){
  currentTopic = id;
  $$(".topic-btn").forEach(function(b){ b.setAttribute("aria-selected", String(b.getAttribute("data-topic") === id)); });
  $$(".topic").forEach(function(s){ s.hidden = (s.id !== "topic-"+id); });
  showMode(id, currentMode[id]);
  store.set("topic", id);
  if(typeof centerActiveTab === "function") centerActiveTab();
}
$$(".topic-btn").forEach(function(b){
  b.addEventListener("click", function(){ showTopic(b.getAttribute("data-topic")); window.scrollTo({top:$(".topics").offsetTop - 8, behavior:"smooth"}); });
});
$$(".seg[data-modes]").forEach(function(seg){
  seg.addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest("button[data-mode]") : null;
    if(b) showMode(seg.getAttribute("data-modes"), b.getAttribute("data-mode"));
  });
});
document.addEventListener("keydown", function(e){
  var t = e.target, tag = (t && t.tagName) || "";
  if(/INPUT|TEXTAREA|SELECT/.test(tag)) return;
  if(e.key === "/" && findBox.offsetParent){ e.preventDefault(); window.scrollTo({top:0, behavior:"smooth"}); findBox.focus(); return; }
  if(tag === "BUTTON" && (e.key === " " || e.key === "Enter")) return;
  var h = KEYS[currentTopic+"/"+currentMode[currentTopic]];
  if(h && h(e)) e.preventDefault();
});


/* ================================================================ search */
function norm(s){ return strip(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function escH(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function plain(s){ return strip(String(s)).replace(/&amp;/g,"&").replace(/&nbsp;|&middot;/g," ").replace(/&[a-z]+;/g,"").replace(/\s+/g," ").trim(); }
var INDEX = [];
function addIdx(title, where, text, go, a){ var t = plain(title), x = plain(text); INDEX.push({title:t, where:where, text:x, nt:norm(t), nx:norm(x), go:go, a:a || null}); }
GUIDE.sections.forEach(function(s){ s.items.forEach(function(it){ addIdx(it.t, "Final Guide", (it.ask || "")+" "+it.short, "guide/overview", "gi-"+it.id); }); });
TOPIC_IDS.forEach(function(id){
  var tp = TP[N[id].u], go = tp === "cases" ? "essays/cases" : tp+"/notes";
  N[id].p.forEach(function(p){ addIdx(N[id].t, TOPIC_NAMES[tp], p, go, "n-"+id); });
});
TP.forEach(function(tp){ PAIRS[tp].forEach(function(p){ addIdx(p[0], "Flashcard", p[1], tp === "cases" ? "essays/cases" : tp+"/cards", null); }); });
ESSAYS.forEach(function(e){ addIdx(e.q, "Essay outline", [e.thesis, e.pts.join(" "), e.tip].join(" "), "essays/outlines", "es-"+e.id); });
CASES.forEach(function(c, i){ addIdx("Case: "+c.t, "Case study", [c.s].concat(c.q.map(function(x){ return x[0]+" "+x[1].join(" "); })).join(" "), "essays/cases", "case-"+i); });

function findIn(q){
  var words = norm(q).split(/\s+/).filter(function(w){ return w.length > 0; });
  if(!words.length) return {words:[], hits:[]};
  var hits = [];
  INDEX.forEach(function(e){
    if(!words.every(function(w){ return e.nt.indexOf(w) >= 0 || e.nx.indexOf(w) >= 0; })) return;
    var score = 0;
    words.forEach(function(w){
      if(e.nt.indexOf(w) === 0) score += 15; else if(e.nt.indexOf(w) > 0) score += 9;
      score += Math.min(e.nx.split(w).length - 1, 5);
    });
    if(e.where === "Final Guide") score -= 1;          /* the full card outranks the guide's one-line summary */
    hits.push({e:e, score:score});
  });
  hits.sort(function(a, b){ return b.score - a.score; });
  return {words:words, hits:hits};
}
function mark(s, words){
  var out = escH(s);
  words.slice().sort(function(a, b){ return b.length - a.length; }).forEach(function(w){
    var re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    out = out.replace(re, "<mark>$1</mark>");
  });
  return out.replace(/<mark>([^<]*)<mark>([^<]*)<\/mark>([^<]*)<\/mark>/g, "<mark>$1$2$3</mark>");
}
function snip(e, words){
  var low = e.text.toLowerCase(), i = -1;
  for(var k = 0; k < words.length && i < 0; k++) i = low.indexOf(words[k]);
  if(i < 0) return mark(e.text.slice(0, 150) + (e.text.length > 150 ? "…" : ""), words);
  var start = Math.max(0, i - 60), end = Math.min(e.text.length, i + 120);
  while(start > 0 && e.text.charAt(start - 1) !== " ") start--;
  return mark((start > 0 ? "…" : "") + e.text.slice(start, end) + (end < e.text.length ? "…" : ""), words);
}
var findBox = $("#findBox"), findRes = $("#findRes"), findHits = [], findOn = -1, findTimer = null;
function renderFind(){
  var r = findIn(findBox.value);
  findHits = r.hits.slice(0, 30); findOn = -1;
  if(!findBox.value.trim()){ findRes.hidden = true; return; }
  if(!findHits.length){ findRes.innerHTML = '<div class="none">Nothing found for “'+escH(findBox.value.trim())+'”. Try one word, or a last name.</div>'; findRes.hidden = false; return; }
  findRes.innerHTML = findHits.map(function(h, i){
    return '<a data-i="'+i+'"><span class="ft">'+mark(h.e.title, r.words)+'</span><span class="fw">'+h.e.where+'</span><span class="fs">'+snip(h.e, r.words)+'</span></a>';
  }).join("") + (r.hits.length > findHits.length ? '<div class="more">'+(r.hits.length - findHits.length)+' more — add a word to narrow it</div>' : '');
  findRes.hidden = false;
  $$("a[data-i]", findRes).forEach(function(a){
    a.addEventListener("mousedown", function(ev){ ev.preventDefault(); });
    a.addEventListener("click", function(){ openHit(parseInt(a.getAttribute("data-i"), 10)); });
  });
}
function openHit(i){
  var h = findHits[i]; if(!h) return;
  findRes.hidden = true; findBox.blur();
  goTo(h.e.go, h.e.a);
}
function moveFind(step){
  var links = $$("a[data-i]", findRes); if(!links.length) return;
  findOn = (findOn + step + links.length) % links.length;
  links.forEach(function(a, i){ a.classList.toggle("on", i === findOn); });
  links[findOn].scrollIntoView({block:"nearest"});
}
findBox.addEventListener("input", function(){ clearTimeout(findTimer); findTimer = setTimeout(renderFind, 90); });
findBox.addEventListener("focus", function(){ if(findBox.value.trim()) renderFind(); });
findBox.addEventListener("blur", function(){ setTimeout(function(){ findRes.hidden = true; }, 120); });
findBox.addEventListener("keydown", function(e){
  if(e.key === "ArrowDown"){ e.preventDefault(); moveFind(1); }
  else if(e.key === "ArrowUp"){ e.preventDefault(); moveFind(-1); }
  else if(e.key === "Enter"){ e.preventDefault(); openHit(findOn >= 0 ? findOn : 0); }
  else if(e.key === "Escape"){ findBox.value = ""; findRes.hidden = true; findBox.blur(); }
});

/* ================================================================ back to top, print, tab bar */
var toTop = $("#toTop");
window.addEventListener("scroll", function(){ toTop.classList.toggle("show", window.pageYOffset > 700); }, {passive:true});
toTop.addEventListener("click", function(){ window.scrollTo({top:0, behavior:"smooth"}); });
var printClosed = [];
window.addEventListener("beforeprint", function(){
  printClosed = $$(".topic:not([hidden]) details").filter(function(d){ return !d.open; });
  printClosed.forEach(function(d){ d.open = true; });
});
window.addEventListener("afterprint", function(){ printClosed.forEach(function(d){ d.open = false; }); printClosed = []; });
function centerActiveTab(){
  var bar = $(".topics"), b = $('.topic-btn[aria-selected="true"]');
  if(bar && b && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2;
}

/* ---- come back to where you were ---- */
(function(){
  var t = store.get("topic");
  TOPICS.forEach(function(k){ var m = store.get("mode."+k); if(m && $('.seg[data-modes="'+k+'"] button[data-mode="'+m+'"]')) currentMode[k] = m; });
  showTopic(t && TOPICS.indexOf(t) >= 0 ? t : "guide");
})();
