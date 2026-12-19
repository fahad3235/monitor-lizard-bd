(function(){
"use strict";
var C=window.MonitorCore,lang=localStorage.getItem("monitorbd-lang")||"en",tab="guide";
var T={
sub:{en:"Bangladesh's three guishap — guide, species, ID helper, places & threats, sighting log and quiz. Fully offline.",bn:"বাংলাদেশের তিন গুইসাপ — গাইড, প্রজাতি, শনাক্ত সহায়ক, জায়গা ও হুমকি, দেখার খাতা ও কুইজ। সম্পূর্ণ অফলাইন।"},
tabs:{guide:{en:"Guide",bn:"গাইড"},species:{en:"Species",bn:"প্রজাতি"},identify:{en:"ID helper",bn:"শনাক্ত সহায়ক"},places:{en:"Places & threats",bn:"জায়গা ও হুমকি"},log:{en:"Sighting log",bn:"দেখার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"}},
search:{en:"Search English / বাংলা / scientific…",bn:"খুঁজুন English / বাংলা / বৈজ্ঞানিক…"},
all:{en:"All",bn:"সব"},place:{en:"Places",bn:"জায়গা"},threat:{en:"Threats",bn:"হুমকি"},
fav:{en:"★ Favourites",bn:"★ পছন্দের"},nt:{en:"National: Near Threatened",bn:"জাতীয়: প্রায়-বিপন্ন"},vu:{en:"National: Vulnerable",bn:"জাতীয়: বিপন্নপ্রায়"},enF:{en:"Global: Endangered",bn:"বিশ্ব: বিপন্ন"},
national:{en:"Bangladesh (2015)",bn:"বাংলাদেশ (২০১৫)"},global:{en:"Global IUCN",bn:"বিশ্ব IUCN"},
statusName:{NT:{en:"Near Threatened (NT)",bn:"প্রায়-বিপন্ন (NT)"},VU:{en:"Vulnerable (VU)",bn:"বিপন্নপ্রায় (VU)"},EN:{en:"Endangered (EN)",bn:"বিপন্ন (EN)"},LC:{en:"Least Concern (LC)",bn:"কম উদ্বেগের (LC)"}},
cm:{en:"cm snout-to-tail (typical range)",bn:"সেমি নাক-থেকে-লেজ (সাধারণ পরিসর)"},
habitat:{en:"Habitat",bn:"আবাস"},
favAdd:{en:"☆ Save favourite",bn:"☆ পছন্দে রাখুন"},favOn:{en:"★ Favourited",bn:"★ পছন্দের"},
safetyT:{en:"🩹 If bitten — general first aid, not medical advice",bn:"🩹 কামড়ালে — সাধারণ প্রাথমিক চিকিৎসা, চিকিৎসা পরামর্শ নয়"},
safety:{en:"Monitors here are non-venomous, but any bite needs care: wash with soap under running water for 15 minutes and go to hospital the same day. This is general first-aid guidance only, not medical advice — follow the treating clinician. Best prevention: never corner or handle a guishap; give it an escape route.",bn:"এখানকার গুইসাপ বিষহীন, তবু যেকোনো কামড়ে যত্ন দরকার: সাবান দিয়ে প্রবহমান পানিতে ১৫ মিনিট ধুয়ে সেদিনই হাসপাতালে যান। এটি শুধু সাধারণ প্রাথমিক চিকিৎসার নির্দেশনা, চিকিৎসা পরামর্শ নয় — চিকিৎসকের কথা মানুন। সেরা প্রতিরোধ: গুইসাপকে কখনো কোণঠাসা বা ধরবেন না; পালানোর পথ দিন।"},
idNote:{en:"A clue-ranking helper, not a certain identification — sizes overlap and young animals look different. Never approach, corner, feed or handle a wild monitor; photograph from far and let it leave.",bn:"এটি সূত্র মিলিয়ে ক্রম সাজানোর সহায়ক, নিশ্চিত শনাক্তকরণ নয় — আকার মিলে যায়, ছোটদের চেহারাও আলাদা। বন্য গুইসাপের কাছে যাবেন না, কোণঠাসা করবেন না, খাওয়াবেন না, ধরবেন না; দূর থেকে ছবি তুলে চলে যেতে দিন।"},
rank:{en:"Best matches",bn:"সবচেয়ে মিল"},
sizeQ:{en:"Size check — estimated length, snout to tail (cm)",bn:"আকার যাচাই — আনুমানিক দৈর্ঘ্য, নাক থেকে লেজ (সেমি)"},
sizeOut:{invalid:{en:"Enter a length above 0 cm.",bn:"০ সেমির বেশি দৈর্ঘ্য দিন।"},smaller:{en:"Under 45 cm — smaller than any adult range here; likely a young monitor. Do not handle it.",bn:"৪৫ সেমির কম — এখানকার পূর্ণবয়স্ক পরিসরের চেয়ে ছোট; সম্ভবত ছোট গুইসাপ। ধরবেন না।"},small:{en:"45–100 cm — yellow-monitor sized, but a young Bengal monitor fits too. Check colour and habitat.",bn:"৪৫–১০০ সেমি — সোনা গুইয়ের আকার, তবে ছোট গুইসাপও হতে পারে। রঙ ও আবাস দেখুন।"},medium:{en:"101–175 cm — Bengal-monitor range (61–175 cm); a young water monitor is also possible near water.",bn:"১০১–১৭৫ সেমি — গুইসাপের পরিসর (৬১–১৭৫ সেমি); পানির কাছে ছোট রামগদিও হতে পারে।"},large:{en:"176–300 cm — beyond Bengal range; this points to a water monitor (adults rarely exceed 1.5–2 m, reported to ~3 m). Keep well back.",bn:"১৭৬–৩০০ সেমি — গুইসাপের পরিসরের বাইরে; রামগদির দিকেই ইঙ্গিত (পূর্ণবয়স্ক সাধারণত ১.৫–২ মিটারের বেশি নয়, প্রায় ৩ মিটার পর্যন্ত জানা)। অনেক দূরে থাকুন।"},beyond:{en:"Over 300 cm — beyond reported sizes here; re-estimate from a safe distance, do not approach to measure.",bn:"৩০০ সেমির বেশি — এখানে জানা আকারের বাইরে; নিরাপদ দূরত্ব থেকে আবার অনুমান করুন, মাপতে কাছে যাবেন না।"}},
logIntro:{en:"Your private log — stored only in this browser, ships empty. General area only, please: no exact locations of a protected animal.",bn:"আপনার ব্যক্তিগত খাতা — শুধু এই ব্রাউজারেই থাকে, খালি অবস্থায় আসে। শুধু সাধারণ এলাকা লিখুন: সুরক্ষিত প্রাণীর সঠিক অবস্থান নয়।"},
date:{en:"Date",bn:"তারিখ"},placeL:{en:"Place (general area)",bn:"জায়গা (সাধারণ এলাকা)"},count:{en:"How many (1–50)",bn:"কয়টি (১–৫০)"},note:{en:"Note (optional)",bn:"নোট (ঐচ্ছিক)"},speciesL:{en:"Species",bn:"প্রজাতি"},unknown:{en:"Not sure",bn:"নিশ্চিত নই"},
add:{en:"Add sighting",bn:"দেখা যোগ করুন"},del:{en:"Delete",bn:"মুছুন"},
total:{en:"sightings · animals counted",bn:"বার দেখা · মোট প্রাণী গোনা"},
empty:{en:"Nothing here yet.",bn:"এখানে এখনো কিছু নেই।"},
emptyLog:{en:"No sightings yet. Your first guishap will go here.",bn:"এখনো কোনো দেখা নেই। প্রথম গুইসাপ দেখলেই এখানে আসবে।"},
err:{en:"Please fix: ",bn:"ঠিক করুন: "},
exportB:{en:"Export JSON",bn:"JSON রপ্তানি"},importB:{en:"Import JSON",bn:"JSON আমদানি"},eraseB:{en:"Erase all",bn:"সব মুছুন"},
eraseQ:{en:"Type DELETE to erase the whole log:",bn:"পুরো খাতা মুছতে DELETE লিখুন:"},
importErr:{en:"Import rejected: not a valid monitor-lizard-bd log.",bn:"আমদানি বাতিল: বৈধ monitor-lizard-bd খাতা নয়।"},
quizGo:{en:"Check answers",bn:"উত্তর যাচাই"},best:{en:"Best score",bn:"সেরা স্কোর"},score:{en:"You scored",bn:"আপনার স্কোর"}
};
function t(o){return o[lang]||o.en;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function num(n){return C.fmt(n,lang);}
var main=document.getElementById("main"),tabsEl=document.getElementById("tabs");
function renderTabs(){tabsEl.innerHTML=Object.keys(T.tabs).map(function(k){return '<button type="button" data-tab="'+k+'" class="'+(tab===k?"on":"")+'">'+esc(t(T.tabs[k]))+"</button>";}).join("");
tabsEl.querySelectorAll("button").forEach(function(b){b.onclick=function(){tab=b.dataset.tab;render();};});
document.getElementById("sub").textContent=t(T.sub);
document.getElementById("lang").textContent=lang==="en"?"বাংলা":"English";
document.documentElement.lang=lang==="bn"?"bn":"en";}
function card(html,cls){return '<article class="card '+(cls||"")+'">'+html+"</article>";}
function viewGuide(){main.innerHTML='<section class="grid">'+C.FACTS.map(function(f){return card('<div class="icon">'+f.icon+'</div><h2>'+esc(t(f.t))+'</h2><p>'+esc(t(f.b))+'</p><p class="src">'+esc(f.s)+"</p>","fact");}).join("")+"</section>"+
card("<h2>"+esc(t(T.safetyT))+"</h2><p>"+esc(t(T.safety))+"</p>","safety");}
function loadFavs(){try{var v=JSON.parse(localStorage.getItem("monitorbd-favs")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function viewSpecies(){var filter="all",favs=loadFavs();
main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'" aria-label="search"><div class="chips" id="chips"></div><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list"),chips=document.getElementById("chips");
var filters=[["all",T.all],["fav",T.fav],["nt",T.nt],["vu",T.vu],["en",T.enF]];
function drawChips(){chips.innerHTML=filters.map(function(f){return '<button type="button" data-k="'+f[0]+'" class="'+(filter===f[0]?"on":"")+'">'+esc(t(f[1]))+"</button>";}).join("");
chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){filter=b.dataset.k;drawChips();draw();};});}
function draw(){var items=C.searchItems(C.filterSpecies(C.SPECIES,filter,favs),q.value);
list.innerHTML=items.length?items.map(function(c){var pct=Math.round(c.cm[1]/300*100),isFav=favs.indexOf(c.id)>=0;
return card("<h2>"+esc(t(c.name))+'</h2><p class="sci">'+esc(c.sci)+'</p><p>'+esc(t(c.marks))+'</p><p><b>'+esc(t(T.habitat))+":</b> "+esc(t(c.habitat))+'</p><p class="tag">'+esc(t(T.national))+": "+esc(t(T.statusName[c.national]))+'</p> <p class="tag">'+esc(t(T.global))+": "+esc(t(T.statusName[c.global]))+'</p><div class="bar"><span style="width:'+pct+'%"></span></div><p class="src">'+num(c.cm[0])+"–"+num(c.cm[1])+" "+esc(t(T.cm))+'</p><button type="button" data-fav="'+c.id+'" class="'+(isFav?"on":"")+'">'+esc(t(isFav?T.favOn:T.favAdd))+"</button>");}).join(""):card("<p>"+esc(t(T.empty))+"</p>");
list.querySelectorAll("[data-fav]").forEach(function(b){b.onclick=function(){favs=C.toggleFav(favs,b.dataset.fav);localStorage.setItem("monitorbd-favs",JSON.stringify(favs));draw();};});}
q.oninput=draw;drawChips();draw();}
function viewIdentify(){var answers={};
main.innerHTML=card("<p>"+esc(t(T.idNote))+"</p>")+C.CLUES.map(function(cl){return card("<h2>"+esc(t(cl.q))+'</h2><div class="chips" data-clue="'+cl.id+'">'+cl.opts.map(function(o){return '<button type="button" data-v="'+o.v+'">'+esc(t(o))+"</button>";}).join("")+"</div>");}).join("")+
card("<h2>"+esc(t(T.rank))+'</h2><ol id="rank"></ol>')+
card("<h2>"+esc(t(T.sizeQ))+'</h2><input id="cm" type="number" min="0" step="1" value="80"><p id="sizeOut"></p>');
function drawRank(){var r=C.idRank(answers);document.getElementById("rank").innerHTML=r.map(function(x){var c=C.SPECIES.filter(function(y){return y.id===x.id;})[0];return "<li>"+esc(t(c.name))+" — "+num(x.score)+"</li>";}).join("");}
main.querySelectorAll("[data-clue]").forEach(function(box){box.querySelectorAll("button").forEach(function(b){b.onclick=function(){answers[box.dataset.clue]=b.dataset.v;box.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});drawRank();};});});
var cm=document.getElementById("cm");
function drawSize(){document.getElementById("sizeOut").textContent=t(T.sizeOut[C.sizeClass(cm.value)]);}
cm.oninput=drawSize;drawRank();drawSize();}
function viewPlaces(){var kind="all";
main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'"><div class="chips" id="chips"></div><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list"),chips=document.getElementById("chips");
function drawChips(){chips.innerHTML=["all","place","threat"].map(function(k){return '<button type="button" data-k="'+k+'" class="'+(kind===k?"on":"")+'">'+esc(t(T[k]))+"</button>";}).join("");
chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){kind=b.dataset.k;drawChips();draw();};});}
function draw(){var items=C.searchItems(C.PLACES.filter(function(p){return kind==="all"||p.kind===kind;}),q.value);
list.innerHTML=items.length?items.map(function(p){return card('<p class="tag">'+esc(t(T[p.kind]))+"</p><h2>"+esc(t(p.name))+"</h2><p>"+esc(t(p.note))+"</p>");}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;drawChips();draw();}
function loadLog(){try{var v=JSON.parse(localStorage.getItem("monitorbd-log")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function saveLog(v){localStorage.setItem("monitorbd-log",JSON.stringify(v));}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function speciesName(id){var c=C.SPECIES.filter(function(y){return y.id===id;})[0];return c?t(c.name):t(T.unknown);}
function viewLog(){var log=loadLog();
var opts=C.SPECIES.map(function(c){return '<option value="'+c.id+'">'+esc(t(c.name))+"</option>";}).join("")+'<option value="unknown">'+esc(t(T.unknown))+"</option>";
main.innerHTML=card("<p>"+esc(t(T.logIntro))+'</p><form id="f"><label>'+esc(t(T.date))+'<input name="date" type="date" required></label><label>'+esc(t(T.placeL))+'<input name="place" type="text" maxlength="120"></label><label>'+esc(t(T.speciesL))+'<select name="species">'+opts+'</select></label><label>'+esc(t(T.count))+'<input name="count" type="number" min="1" max="50" value="1"></label><label>'+esc(t(T.note))+'<input name="note" type="text" maxlength="300"></label><button class="primary" type="submit">'+esc(t(T.add))+'</button><p id="err" role="alert"></p></form>')+
card('<p id="tot"></p><div id="entries"></div><div class="row"><button id="exp" type="button">'+esc(t(T.exportB))+'</button><label class="filebtn">'+esc(t(T.importB))+'<input id="imp" type="file" accept="application/json" hidden></label><button id="erase" type="button">'+esc(t(T.eraseB))+"</button></div>");
function draw(){var animals=log.reduce(function(s,x){return s+Number(x.count||0);},0);
document.getElementById("tot").textContent=num(log.length)+" / "+num(animals)+" — "+t(T.total);
document.getElementById("entries").innerHTML=log.length?log.map(function(x,i){return '<div class="entry"><span>'+esc(x.date)+" · "+esc(x.place)+" · "+esc(speciesName(x.species))+" · ×"+num(x.count)+(x.note?" · "+esc(x.note):"")+'</span><button type="button" data-del="'+i+'">'+esc(t(T.del))+"</button></div>";}).join(""):"<p>"+esc(t(T.emptyLog))+"</p>";
main.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){log.splice(+b.dataset.del,1);saveLog(log);draw();};});}
document.getElementById("f").onsubmit=function(e){e.preventDefault();var fd=new FormData(e.target);
var x={date:fd.get("date"),place:String(fd.get("place")||"").trim(),species:fd.get("species"),count:Number(fd.get("count")),note:String(fd.get("note")||"").trim()};
var errs=C.validateSighting(x,today());
if(errs.length){document.getElementById("err").textContent=t(T.err)+errs.join(", ");return;}
log.push(x);log.sort(function(a,b){return a.date<b.date?1:-1;});saveLog(log);e.target.reset();document.getElementById("err").textContent="";draw();};
document.getElementById("exp").onclick=function(){var blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="monitor-lizard-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
document.getElementById("imp").onchange=function(e){var file=e.target.files[0];if(!file)return;file.text().then(function(txt){var parsed;try{parsed=JSON.parse(txt);}catch(err){parsed=null;}
var valid=C.validateImport(parsed,today());
if(!valid){document.getElementById("err").textContent=t(T.importErr);return;}
log=valid;saveLog(log);draw();});};
document.getElementById("erase").onclick=function(){if(prompt(t(T.eraseQ))==="DELETE"){log=[];saveLog(log);draw();}};
draw();}
function viewQuiz(){var best=Number(localStorage.getItem("monitorbd-best")||0);
main.innerHTML=card('<p>'+esc(t(T.best))+": "+num(best)+" / "+num(C.QUIZ.length)+'</p><form id="qf">'+C.QUIZ.map(function(q,i){return "<fieldset><legend>"+num(i+1)+". "+esc(t(q.q))+"</legend>"+q.opts.map(function(o,j){return '<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(t(o))+"</label>";}).join("")+'<p class="why" id="why'+i+'"></p></fieldset>';}).join("")+'<button class="primary" type="submit">'+esc(t(T.quizGo))+'</button><p id="out"></p></form>');
document.getElementById("qf").onsubmit=function(e){e.preventDefault();var picked=C.QUIZ.map(function(q,i){var el=document.querySelector('input[name="q'+i+'"]:checked');return el?Number(el.value):-1;});
var s=C.quizScore(picked);
C.QUIZ.forEach(function(q,i){document.getElementById("why"+i).textContent=(picked[i]===q.ans?"✓ ":"✗ ")+t(q.why);});
if(s>best){best=s;localStorage.setItem("monitorbd-best",String(best));}
document.getElementById("out").textContent=t(T.score)+": "+num(s)+" / "+num(C.QUIZ.length);};
}
function render(){renderTabs();({guide:viewGuide,species:viewSpecies,identify:viewIdentify,places:viewPlaces,log:viewLog,quiz:viewQuiz})[tab]();}
document.getElementById("lang").onclick=function(){lang=lang==="en"?"bn":"en";localStorage.setItem("monitorbd-lang",lang);render();};
render();
})();
