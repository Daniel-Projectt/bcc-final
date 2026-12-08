/* ================================================================ pairs, guide, essays
   PAIRS feed Flashcards, Match and the generated identification questions.
   GUIDE mirrors the "Final Exam Guidance" handout item by item.              */
var TP = ["change","heart","skills","cases"];
var PAIRS = {
 change:[
  ["Ephesians 1–3","Indicatives: identity in Christ"],
  ["Ephesians 4–6","Imperatives: responsibility in Christ"],
  ["Ephesians 4:22–24","Put off, be renewed in the spirit of the mind, put on"],
  ["Ephesians 4:25–32","Put off and put on applied in relational examples"],
  ["Three Trees","Heat, bad fruit and root, the Redeemer, good root and fruit (Jeremiah 17:5–10)"],
  ["Powlison’s house diagram","God, truth, wise people, and suffering and struggle change you"],
  ["Clarifying Responsibilities Worksheet","Inner circle: responsibility, obey. Outer circle: concern, trust"],
  ["1 Thessalonians 1:5–10","Truth taught, embodied, imitated, reproduced"],
  ["Counseling in Community Paradigm","Intentional, directive, corrective and intensive care across the whole church"],
  ["Swoboda’s definition of desire","The orientation of one’s entire life toward something"],
  ["Westminster Shorter Catechism on sin","Any want of conformity unto, or transgression of, the law of God"],
  ["From Desire to Demand","Desire, expect, demand, disappointed, judge, punish"],
  ["Lust of the flesh","The desire to do what I want"],
  ["Lust of the eyes","The desire to have what I want"],
  ["Pride of life","The desire to be what I want"],
  ["1 Corinthians 10:13","God is faithful and provides the way of escape so you can endure"],
  ["Temptation Plan","Triggers, going vertical, going horizontal, God-honoring actions"],
  ["Kellemen on suffering","Counseling that deals only with our sins is half-biblical counseling"],
  ["Primary and secondary causes","God behind every event; humans and angels acting with free will"]
 ],
 heart:[
  ["The heart (Paul Tripp)","The causal core of our being"],
  ["Intuitive heart responses","Jeremy Pierre’s name for our instinctual patterns"],
  ["Proverbs 20:5","The purpose in a man’s heart is deep water; a man of understanding draws it out"],
  ["Proverbs 4:23","Keep your heart with all vigilance, for from it flow the springs of life"],
  ["Second-generation biblical counseling","Helps individuals analyze their hearts and grow in Christlikeness"],
  ["Life Story","Several hours of listening so a person can understand life through the lens of Scripture"],
  ["X-ray questions","Questions that look beneath an event at what the heart wanted, feared and believed"],
  ["Circumstantial questions","Questions that gather what happened: who, what, when, where"],
  ["Fruit","Behavior: what was the situation and your response?"],
  ["Trunk","Thoughts: what were you thinking?"],
  ["Root","Desires and motives: what did you desire?"],
  ["Anger heart","Wants control, authority, power"],
  ["Foolishness heart","Wants pleasure, attention, greed"],
  ["Despair heart","Wants comfort, affirmation, escape"],
  ["Fear heart","Wants security, acceptance, peace"],
  ["PHA","Predominant Heart Attitude when one gives into remnants of remaining flesh"],
  ["CPR Tool","Counselor’s Practical Response, chosen for each of the four hearts"]
 ],
 skills:[
  ["Intake","The process by which you screen and process those seeking counseling"],
  ["Assessment","Gain an understanding of people to give them the right care and hope"],
  ["Analysis","Help people understand what shaped their lives and the tendencies of their hearts"],
  ["Guidance","Help people grow in knowledge of God to face or overcome a particular issue"],
  ["Coaching","Solidify new patterns with no new content, fewer meetings and more community"],
  ["Severity","From a wisdom issue (1) to crisis, stronghold sin or significant suffering (10)"],
  ["Ownership","From repentant and teachable (1) to blameshifting and denial (10)"],
  ["Support","From close and accountable (1) to estranged and isolated (10)"],
  ["S.O.S. 3–10","Intentional discipleship: care in group"],
  ["S.O.S. 11–15","Directive: the small group leader, with a coach consulting"],
  ["S.O.S. 16–20","Informal corrective: coach, ministry directors, family pastor"],
  ["S.O.S. 21–24","Formal care with endorsed counselors"],
  ["S.O.S. 25+","Intensive: crisis care, toward repentance and/or church discipline"],
  ["Gain passport","Show compassion, connect, do not be the quick answer person, model dependency on God"],
  ["Growth assignments","Work outside of sessions to understand, engage God, or implement"],
  ["Vertical focus","The aspect of guidance that engages God through a passage such as Psalm 23"],
  ["Guidance Planning Worksheet","The tool that lays out goals, topics and the three aspects of guidance"],
  ["Heart Journal","An analysis-stage assignment that gathers more information"]
 ],
 cases:[
  ["Sheila","College senior; fear, anger shown as control, despair; a transactional view of relationships"],
  ["Jane","Panic attacks crossing a bridge; fear with a secondary despair"],
  ["Andy","Newly promoted at 28; pride and condescension; afraid to look weak"],
  ["Jim","Worry as his company downsizes; his pastor refers him out"],
  ["Laura","Small-group friend with mild worry who is willing to talk and listen"],
  ["Bill and Sally","A married couple who each say the other is the problem"],
  ["James","An older man crippled by lifelong fear who wants help"],
  ["Asaph","Temple choir founder whose bitterness turns in the sanctuary (Psalm 73)"]
 ]
};

var GUIDE = {
 format:["30 questions in 120 minutes","Multiple-choice, true/false and matching","Two detailed engagements with a case study","A short reflective essay","The more detailed questions come at the end"],
 rules:[
  "You may use your notes and books during the exam.",
  "You may not receive assistance from another person unless you have an approved accommodation (such as the Cove).",
  "You will be asked to verify that you have not engaged in any form of academic dishonesty."],
 prep:[
  "Review your class notes thoroughly before the exam.",
  "Reflect on the case studies presented in class and think about how you would counsel someone through them.",
  "Organize your materials so you can quickly refer to them during the exam if needed."],
 sections:[
  {h:"Concepts and Application of the Methodology of Biblical Change", items:[
   {id:"g-disc", t:"Discipleship and formal biblical counseling: similarities and differences", go:"change/notes", a:"n-4",
    short:"The same goal and means (Christlikeness, through Scripture, in the church) on one continuum of care. Formal counseling is the more formal and structured end: it has an intake process and serves higher S.O.S. scores. Thin on the Unit 3–4 slides, so check your class notes."},
   {id:"g-god", t:"God’s role in the process of change", go:"change/notes", a:"n-2",
    short:"God changes you: he makes alive what was dead (2 Cor. 5:17) and the Spirit indwells us. He uses truth, wise people, and suffering and struggle (Powlison). The Redeemer stands at the center of the Three Trees. He finishes what he began (Phil. 1:6)."},
   {id:"g-resp", t:"A person’s responsibility in the process of change", go:"change/notes", a:"n-3",
    short:"Ephesians 4–6 gives real imperatives: put off, be renewed, put on. The Clarifying Responsibilities Worksheet separates responsibility (obey) from concern (trust)."},
   {id:"g-eph", t:"The structure of Ephesians; change in 4:22–24, applied in vv. 25–32", go:"change/notes", a:"n-3",
    short:"Chapters 1–3 are indicatives (identity in Christ); 4–6 are imperatives (responsibility in Christ). 4:22–24: put off the old self, be renewed in the spirit of your minds, put on the new self. 4:25–32 gives the examples."},
   {id:"g-church", t:"Ephesians 4, the whole church in change, and Garrett Higbee’s model of Soul Care", ask:"You do not need to replicate the large chart, but be familiar with the overarching concepts.", go:"change/notes", a:"n-4",
    short:"Leaders equip the saints for the work of ministry (4:11–16), so the whole body gives care. Four levels, intentional → directive → corrective → intensive, matched to the S.O.S. score, from small groups up to formal and crisis counseling."},
   {id:"g-desire", t:"Addressing desire and sin in transformation", go:"change/notes", a:"n-7",
    short:"Desire is the orientation of one’s whole life toward something. Sin is any lack of conformity to God’s law, in act, thought or disposition. Good desires go awry: desire → expect → demand → disappointed → judge → punish."},
   {id:"g-tempt", t:"Strategies for fighting temptation in transformation", go:"change/notes", a:"n-8",
    short:"Sources: Satan, the world, our flesh. Types (1 John 2:15–17): do, have, be. Solution: 1 Cor. 10:13. Build a Temptation Plan: triggers, going vertical, going horizontal, God-honoring actions."},
   {id:"g-suffer", t:"Addressing suffering in transformation", go:"change/notes", a:"n-9",
    short:"Five causes of suffering. Counseling only sin is half-biblical counseling (Kellemen). The greatest hope is Jesus. Ask: compassion? hope passages? something to mourn? can it be alleviated? any sin to process?"}
  ]},
  {h:"Life Story and Reframing", items:[
   {id:"g-life", t:"How to do a life story", go:"heart/notes", a:"n-11",
    short:"Listen for several hours to highlights of the person’s life, in chunks of time, across the seven P’s. Pause on a frame and ask x-ray questions. Then explain the heart and reframe."},
   {id:"g-heart", t:"The practical, basic theology of the heart", go:"heart/notes", a:"n-10",
    short:"Inner and outer aspects; the heart is the inner life, “the causal core of our being” (Tripp); “intuitive heart responses” (Pierre); words and actions flow from it, so it is the focus for change."},
   {id:"g-f2r", t:"Fruit to Root and Life Circles diagrams", go:"heart/notes", a:"n-12",
    short:"Fruit = behavior (situation and response). Trunk = thoughts. Root = desires and motives. Life Circles is a second tool for reframing what was observed; its diagram is in your class notes."},
   {id:"g-four", t:"The Four Hearts", go:"heart/notes", a:"n-12",
    short:"Anger (control, authority, power) · Foolishness (pleasure, attention, greed) · Despair (comfort, affirmation, escape) · Fear (security, acceptance, peace). Find the Predominant Heart Attitude; respond with the CPR Tool."}
  ]},
  {h:"The Context, Stages, and Basic Skills in Biblical Counseling", items:[
   {id:"g-culture", t:"Creating a culture of care", go:"skills/notes", a:"n-13",
    short:"Care belongs to the whole church: members, advocates, leaders, coaches, pastors, counselors and elders, each trained for a level, with a known path for consulting and referring."},
   {id:"g-intake", t:"Intake process", go:"skills/notes", a:"n-13",
    short:"The process by which you screen and process those seeking counseling. It marks a more formal and structured relationship than lower level discipleship."},
   {id:"g-sos", t:"Basics of the S.O.S.", go:"skills/notes", a:"n-14",
    short:"Severity, Ownership, Support, each 1–10; higher means more need. 3–10 care in group · 11–15 directive · 16–20 informal corrective · 21–24 formal care · 25+ intensive."},
   {id:"g-stages", t:"Assessment, Analysis, Guidance, & Coaching", go:"skills/notes", a:"n-15",
    short:"Assessment: understand the person, give the right care and hope. Analysis: what shaped them and the tendencies of the heart. Guidance: grow in knowledge of God to overcome the issue. Coaching: solidify patterns, no new content, fewer meetings."},
   {id:"g-xray", t:"Asking circumstantial and x-ray questions", go:"heart/notes", a:"n-11",
    short:"Circumstantial questions gather what happened. X-ray questions look beneath it at what the heart wanted, feared and believed. Thin on the slides, so check your class notes."},
   {id:"g-scripture", t:"How to work with a passage of Scripture in counseling", go:"skills/notes", a:"n-16",
    short:"Break the text into chunks over a few weeks; find the universal principle; apply it to the person; write 3–5 questions that lead them through it; give 2–3 ways to implement it. The person should “own” the passage."},
   {id:"g-growth", t:"Provide growth assignments (homework) in counseling", go:"skills/notes", a:"n-17",
    short:"Work outside sessions to understand, engage God, or implement. Clear, doable, tied to the stage, not busy work, and reviewed by the counselor or advocate."}
  ]},
  {h:"Also worth a look", items:[
   {id:"g-char", t:"Stewarding the vision: character before skill", go:"change/notes", a:"n-1",
    short:"Competency in skill is not a substitute for character. Truth is taught, embodied, imitated, reproduced. Ask first, “How does this need to shape me?”"},
   {id:"g-cases", t:"The case studies presented in class", go:"essays/cases",
    short:"Sheila above all, then Jane, Andy, Jim and Ron, and the three S.O.S. cases. The guidance says to think about how you would counsel someone through them."}
  ]}
 ]
};

/* The reflective essay: thesis, points to hit, and a tip. */
var ESSAYS = [
 {id:"both", q:"In the process of change, why is it helpful to consider both the ways God is working in a person and the person’s responsibility?",
  thesis:"Scripture holds the two together and in order: God acts first and gives a new identity, and from that identity the believer is called to act.",
  pts:[
   "God’s work: he makes alive what was dead (2 Cor. 5:17) and the Holy Spirit indwells us.",
   "God’s tools (Powlison): truth, wise people, suffering and struggle.",
   "He finishes what he began (Phil. 1:6), which gives hope.",
   "Our responsibility: Ephesians 4–6 gives real imperatives; put off, be renewed, put on (4:22–24).",
   "Only God’s side leads to passivity; only our side leads to self-help and despair.",
   "Ephesians keeps the order: identity (1–3), then responsibility (4–6).",
   "Apply it to a case, such as Sheila."],
  tip:"Use the Clarifying Responsibilities circles: what is mine to obey, and what is a concern to entrust to God."},
 {id:"first", q:"Heart analysis is only the first step. Why is it not sufficient to help a person, and what else is needed?",
  thesis:"Knowing the root does not change it. Analysis serves guidance, and guidance aims at Christlikeness.",
  pts:[
   "Analysis is not the end goal; Scripture calls us to grow in Christlikeness.",
   "The Redeemer stands between the bad tree and the good tree (Three Trees).",
   "Agreement on what must be put off and put on.",
   "Guidance with overarching, tangible, measurable goals.",
   "Implementation through growth assignments and a temptation plan.",
   "Coaching in community so the new patterns last."],
  tip:"Name the four stages in order and show where analysis sits among them."},
 {id:"suffer", q:"Why consider suffering as we talk about growth in Christlikeness?",
  thesis:"People are sinners and sufferers, and God uses suffering as one of his tools of change.",
  pts:[
   "Sin affects us three ways: we sin, others sin against us, and the world is fallen.",
   "Counseling that deals only with our sins is half-biblical counseling (Kellemen).",
   "Suffering and struggle change you (Powlison); suffering produces endurance, character, hope (Rom. 5:3–5).",
   "God comforts us so that we can comfort others (2 Cor. 1:3–7).",
   "Guidance for suffering may look very different than guidance for sin.",
   "The greatest hope to offer is Jesus."],
  tip:"Sheila is the example: her past rejection has to be addressed before friendship and community."},
 {id:"shape", q:"Before asking “How would I use this with a counselee?” ask first “How does this need to shape me?” Why?",
  thesis:"Competency in skill is not a substitute for character, and people imitate what a helper is.",
  pts:[
   "Scripture presents godly character as crucial (1 Tim. 4:12–16).",
   "Truth is taught, embodied, imitated, reproduced (1 Thess. 1:5–10).",
   "Transformation is never merely information transfer.",
   "Leader conduct shapes culture.",
   "Your ministry practices will eventually reveal your theology of transformation.",
   "Name one of the habits: Scripture for your own heart, someone who knows you, getting help when struggling."],
  tip:"Make it personal: name the one habit that gets hardest as responsibility and visibility increase."}
];
var REFLECT = [
 "Someone at church says, “I always thought we were supposed to follow our hearts.” How do you respond?",
 "What is the danger of not labeling something as sin when it truly is sin, and of calling something sinful when it is not? How do we guard against both?",
 "How is understanding temptation helpful in fighting sin and reorienting desires?",
 "What is the benefit of having a standard assessment process? What is the danger of not having one?",
 "How does the paradigm of Put Off and Put On help you provide guidance for a person?",
 "Is it ever biblically justified to work with a counselor outside the church?"
];
