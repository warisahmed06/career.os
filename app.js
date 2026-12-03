/* CareerOS app logic. Depends on data.js and utils.js. */
var S={auth:false,user:"",name:"",stage:0,ans:{},goal:null,done:{},sk:{},track:[],ok:{},tab:"disc"};
try{var r=localStorage.getItem("careeros");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
function save(){try{localStorage.setItem("careeros",JSON.stringify(S))}catch(e){}}
function $(id){return document.getElementById(id)}
function car(id){return CAR.filter(function(c){return c.id==id})[0]}
function score(c){return scoreFor(c,S.ans)}
function ranked(){return CAR.slice().sort(function(a,b){return score(b)-score(a)})}
function go(t){S.tab=t;save();draw()}
function setS(k,v){S[k]=v;save()}
function login(g){S.user=g?"":($("ln").value||"").trim();S.auth=true;save();draw()}function out(){S.auth=false;save();draw()}
function start(){S.name=$("nm").value||S.user||"Student";S.stage=+$("st").value;for(var k in DIM)S.ans[k]=+$("r_"+k).value;S.tab="disc";S.goal=null;save();draw()}
function pick(id){S.goal=id;S.done={};S.sk={};S.tab="road";save();draw()}
function tick(k){S.done[k]=!S.done[k];save();draw()}
function skl(i,v){S.sk[S.goal+i]=+v;save();draw()}
function addT(t,d){S.track.push({t:t,d:d||"",x:0});save();draw()}
function addC(){var t=$("tt").value;if(!t)return;addT(t,$("td").value)}
function fin(i){S.track[i].x=!S.track[i].x;save();draw()}
function del(i){S.track.splice(i,1);save();draw()}
function days(d){return daysUntil(d)}
function prog(){var c=car(S.goal),n=0,t=0;c.ph.forEach(function(p,i){p[1].forEach(function(x,j){t++;if(S.done[i+"_"+j])n++})});c.sk.forEach(function(s,i){t++;n+=(S.sk[c.id+i]||0)/100});return Math.round(100*n/t)}
var LG={stage:0},FL=[],LOOP=false,PI=0,PH=['starts here.','step by step.','after Class 10.','first job next.'],NOW=['Class 10 student','Intermediate / Diploma','College student'],DIST=[['Discover',.55,.26],['Roadmap',.87,.2],['Skills Park',.66,.56],['Project Square',.91,.66],['Hackathon Harbor',.5,.84],['First Job Ave',.8,.93]];
var CARSVG=`<svg viewBox='0 0 44 24' width='30' height='16' fill='none'><rect x='1' y='2' width='42' height='20' rx='8' fill='#fff' stroke='#14161B' stroke-opacity='.25'/><path d='M28 5.5h4.5c2.6 0 4.5 2.9 4.5 6.5s-1.9 6.5-4.5 6.5H28c.9-2 1.4-4.2 1.4-6.5S28.9 7.5 28 5.5Z' fill='#14161B'/><rect x='14' y='6.5' width='12' height='11' rx='3' fill='#F2ECE1'/><rect x='40' y='4.5' width='2' height='4' rx='1' fill='#F6B51E'/><rect x='40' y='15.5' width='2' height='4' rx='1' fill='#F6B51E'/></svg>`;
function LMK(n){return `<svg viewBox='0 0 24 24' width='${n}' height='${n}'><rect width='24' height='24' rx='7' fill='#F6B51E'/><path d='M12 4.8a6.4 6.4 0 0 0-1.6 12.6l3.1 2.4.4-2.6A6.4 6.4 0 0 0 12 4.8Z' fill='#14161B'/><circle cx='12' cy='11.2' r='2.3' fill='#F6B51E'/></svg>`}
function tone(i,j){var n=Math.sin(i*127.1+j*311.7)*43758.5453;return n-Math.floor(n)}
function city(svg,w,h,s,app,nc){
 var n=Math.ceil(Math.hypot(w,h)/s/2)+2,far=n*s,L=[],o='',k,gap=s*(app?.1:.09),G='<g transform=\'translate('+w/2+' '+h*.55+') rotate(-12)\'>';
 for(k=-n;k<=n;k++)L.push(k);
 o+=(app?'<rect width=\''+w+'\' height=\''+h+'\' fill=\'#ECE6DA\'/>':'')+G;
 if(!app)L.forEach(function(i){L.forEach(function(j){var t=tone(i,j);if(t>.28)o+='<rect x=\''+(i*s+gap)+'\' y=\''+(j*s+gap)+'\' width=\''+(s-gap*2)+'\' height=\''+(s-gap*2)+'\' rx=\'2\' fill=\'#EFE8DC\' fill-opacity=\''+(.35+t*.65).toFixed(2)+'\'/>'})});
 [[2,-3],[-6,2],[5,3],[-2,-8]].forEach(function(p){o+='<rect x=\''+(p[0]*s+gap)+'\' y=\''+(p[1]*s+gap)+'\' width=\''+(s*2-gap*2)+'\' height=\''+(s-gap*2)+'\' rx=\''+(app?s*.12:3)+'\' fill=\''+(app?'#D7E4C4':'#E1E6D3')+'\'/>'});
 o+='</g><path d=\'M '+w*.36+' '+h*1.04+' C '+w*.5+' '+h*.74+', '+w*.6+' '+h*.66+', '+w*.74+' '+h*.5+' S '+w*.93+' '+h*.12+', '+w*1.04+' '+h*.02+'\' fill=\'none\' stroke=\''+(app?'#C3D9E4':'#DCE5E9')+'\' stroke-width=\''+s*.8+'\' stroke-linecap=\'round\'/>'+G;
 L.forEach(function(k){var av=k%4==0,sw=app?(av?s*.32:s*.2):(av?s*.2:1),st=(app||av)?'#fff':'#14161B',so=(app||av)?1:.07,a=' stroke=\''+st+'\' stroke-opacity=\''+so+'\' stroke-width=\''+sw+'\'/>';o+='<line x1=\''+k*s+'\' x2=\''+k*s+'\' y1=\''+(-far)+'\' y2=\''+far+'\''+a+'<line x1=\''+(-far)+'\' x2=\''+far+'\' y1=\''+k*s+'\' y2=\''+k*s+'\''+a});
 o+='<g class=\'cs\'></g></g>';svg.innerHTML=o;
 var cs=[],i;for(i=0;i<nc;i++)cs.push({a:i%2,k:Math.round((Math.random()*2-1)*(n-3)),p:(Math.random()*2-1)*far,d:Math.random()<.5?1:-1,v:(.6+Math.random()*.8)*s});
 var cg=svg.querySelector('.cs');cg.innerHTML=cs.map(function(c,i){return '<g><rect x=\'-9\' y=\'-5\' width=\'18\' height=\'10\' rx=\'4\' fill=\''+(i%4==0?'#F6B51E':'#fff')+'\' stroke=\'#14161B\' stroke-opacity=\'.3\'/><rect x=\'-3\' y=\'-3.5\' width=\'6\' height=\'7\' rx=\'1.5\' fill=\'#14161B\' fill-opacity=\'.8\'/></g>'}).join('');
 cs.forEach(function(c,i){c.e=cg.children[i]});
 FL=FL.filter(function(f){return f.id!=svg.id});FL.push({id:svg.id,c:cs,s:s,far:far});
}
function frame(t){if(!$('gr')){LOOP=false;FL=[];return}var dt=Math.min(.05,(t-(frame.l||t))/1000);frame.l=t;FL.forEach(function(f){f.c.forEach(function(c){c.p+=c.d*c.v*dt;if(c.p>f.far)c.p=-f.far;if(c.p<-f.far)c.p=f.far;var x=c.a?c.k*f.s:c.p,y=c.a?c.p:c.k*f.s,r=c.a?(c.d>0?90:-90):(c.d>0?0:180);c.e.setAttribute('transform','translate('+x+' '+y+') rotate('+r+') scale('+f.s/40+')')})});requestAnimationFrame(frame)}
function drawPage(){var c=$('pcv');if(!c)return;var w=c.offsetWidth,h=c.offsetHeight;city($('psv'),w,h,w>=1024?46:38,false,14)}
window.addEventListener('resize',function(){clearTimeout(window.__rt);window.__rt=setTimeout(drawPage,150)});
function setPh(){var e=$('ph');if(!e){clearInterval(window.__pi);return}e.innerHTML=PH[PI%PH.length].split(' ').map(function(w,i){return '<span style=\'animation-delay:'+(.1+i*.09)+'s\'>'+w+'</span>'}).join(' ');PI++}
function setSt(i){LG.stage=i;[].forEach.call(document.querySelectorAll('.ch'),function(b,j){b.setAttribute('aria-checked',j==i)});$('nw').textContent=NOW[i]}
function foc(){var e=$('ln');e.scrollIntoView({behavior:'smooth',block:'center'});e.focus({preventScroll:true})}
function loginGo(g){var e=$('ln'),n=e?e.value.trim():'';S.user=g?'':n;if(!S.name)S.stage=LG.stage;S.auth=true;save();draw()}
function holdInit(){var b=$('hb'),f=b.querySelector('.hf'),c=b.querySelector('.hc'),t2=b.querySelector('.t2'),v=0,down=false,last=0,run=false,done=false;
 function loop(now){var dt=Math.min(.05,(now-last)/1000);last=now;v=down?Math.min(1,v+dt/.7):Math.max(0,v-dt/.25);f.style.transform='scaleX('+v+')';c.style.left=(v*100)+'%';c.style.opacity=v>.03?1:0;t2.style.clipPath='inset(0 '+(100-v*100)+'% 0 0)';if(v>=1&&!done){done=true;loginGo(false);return}if(down||v>0)requestAnimationFrame(loop);else run=false}
 function kick(){if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}}
 b.onpointerdown=function(e){if(e.button)return;down=true;kick()};b.onpointerup=b.onpointerleave=b.onpointercancel=function(){down=false;kick()};
 b.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();loginGo(false)}}}
function loginView(){
 var first=!window.__sp;window.__sp=1;LG.stage=S.stage||0;
 var arrow=`<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M7 17 17 7M8 7h9v9'/></svg>`;
 var chips=[['🎒','Class 10'],['📘','Inter'],['🎓','College']].map(function(c,i){return `<button type='button' class='ch' role='radio' aria-checked='${i==LG.stage}' onclick='setSt(${i})'><span>${c[0]}</span>${c[1]}</button>`}).join('');
 $('app').innerHTML=(first?`<div class='spl' aria-hidden='true'><div class='spc'><span class='spm'>${LMK(72)}</span><span class='spn'>CareerOS</span><span class='spt'>Your career. Step by step.</span><span class='spr'><i>${CARSVG}</i></span></div></div>`:'')+
 `<div class='gr' id='gr' style='--b:${first?'1.9s':'0s'}'><div class='cvw' id='pcv'><svg id='psv' class='cv' aria-hidden='true'></svg>${DIST.map(function(d){return `<span class='dist' style='left:${d[1]*100}%;top:${d[2]*100}%'>${d[0]}</span>`}).join('')}</div>
 <header class='gn'><nav class='gnb' aria-label='Main'><span class='lg2'>${LMK(28)} CareerOS</span><button class='glink' onclick='loginGo(true)'>Guest</button><button class='cta' style='height:44px;border-radius:12px;padding:0 5px 0 16px;font-size:14.5px' onclick='foc()'><span class='fl' style='clip-path:inset(5px 5px 5px calc(100% - 39px) round 8px)'></span><span class='lb'><span>Get started</span><span aria-hidden='true'>Sign in free</span></span><span class='tl' style='width:34px;height:34px'>${arrow}</span></button></nav></header>
 <div class='gl'><div class='cp'>
 <p class='tk rise'><b><span class='dot'></span>NEW</b><span>Class 10 to first job, in one app</span></p>
 <h1 class='rise' style='--d:.1s'>Your career,<em class='phr' id='ph'></em></h1>
 <p class='lede rise' style='--d:.3s'>Tell us what you enjoy. We match careers, build your roadmap and plan your week, from choosing a stream to landing your first job.</p>
 <div class='btns rise' style='--d:.42s'><button class='cta' onclick='foc()'><span class='fl'></span><span class='lb'><span>Get started</span><span aria-hidden='true'>Sign in free</span></span><span class='tl'>${arrow}</span></button><button class='ghost' onclick='loginGo(true)'>Try as guest</button></div>
 <div class='stt rise' style='--d:.56s'><span><b>6</b> careers</span><span><b>4</b> stages</span><span><b>Weekly</b> action plan</span></div></div>
 <div class='pw'><span class='pg'></span><div class='pho'><div class='bz'><div class='sc'><svg id='msv' class='map' preserveAspectRatio='xMidYMid slice' aria-hidden='true'></svg>
 <div class='pin'><span>Start here</span><i></i></div><span class='stop'></span><div class='sbar'><span>9:41</span><span class='bt'></span></div><span class='isl'></span>
 <div class='sbr'>${LMK(18)} CareerOS</div>
 <div class='srch'><div class='sr'><i></i><span><small>Now</small><b id='nw'>${NOW[LG.stage]}</b></span></div><div class='sr'><i></i><span><small>Goal</small><b>Your dream career</b></span></div></div>
 <div class='sh'><span class='grip'></span><p class='s1'>Sign in to start your journey</p>
 <input class='ni' id='ln' placeholder='Your name' maxlength='30' autocomplete='given-name' aria-label='Your name' onkeydown='if(event.key===\'Enter\')loginGo(false)'>
 <div class='chs' role='radiogroup' aria-label='Where are you now'>${chips}</div>
 <button class='hd' id='hb' type='button' aria-label='Hold to start, or press Enter'><span class='hf'></span><span class='t1'>Hold to start</span><span class='t2'>Hold to start</span><span class='hc'>${CARSVG}</span></button>
 <button class='gst' type='button' onclick='loginGo(true)'>Continue as guest</button><p class='nt'>No password. Your progress stays on this device.</p></div>
 </div></div></div></div></div></div>`;
 drawPage();city($('msv'),260,560,36,true,6);holdInit();PI=0;setPh();clearInterval(window.__pi);window.__pi=setInterval(setPh,2800);
 if(!LOOP){LOOP=true;frame.l=0;requestAnimationFrame(frame)}
}
function draw(){
 var fe=document.activeElement,fid=fe&&fe.id;
 document.body.classList.toggle('lg',!S.auth);
 $("who").innerHTML=S.auth?'<span>'+esc(S.name||S.user||"")+'</span> <button class="btn sm alt" onclick="out()">Sign out</button>':"";
 var h="";
 if(!S.auth){loginView();return}
 if(false){$("app").innerHTML='<div class="login"><div class="hero"><span class="tag">AI Career OS</span><h2>Your career, step by step.</h2><p>Discover what fits you, get a roadmap, learn the right skills, build projects and never miss an opportunity.</p><div><span class="tag">🎯 Discover</span><span class="tag">🗺️ Roadmap</span><span class="tag">🚀 Opportunities</span><span class="tag">🤖 Weekly agent</span></div></div><div class="card"><h3>Welcome 👋</h3><label class="field"><span>What should we call you?</span><input id="ln" placeholder="Your name" onkeydown="if(event.key==\'Enter\')login(false)"></label><button class="btn lg" onclick="login(false)">Sign in and start →</button><div class="row" style="margin:12px 0 0;justify-content:center"><button class="btn ghost sm" onclick="login(true)">Continue as guest</button></div><p class="mu" style="text-align:center;margin:12px 0 0">No password needed. Your progress stays on this device.</p></div></div>';return}
 if(!S.name||S.tab=="start"){
  h+='<div class="card"><h2 style="margin-top:0">Hi! Let’s find your path.</h2><p class="mu">Tell us a bit about you. Nothing here is right or wrong, and the result stays on your device.</p><div class="row"><input id="nm" placeholder="Your name" value="'+esc(S.name||S.user||"")+'"><select id="st"><option value="0">I finished Class 10</option><option value="1">I’m in Intermediate / Diploma</option><option value="2">I’m in college</option></select></div><h3 style="margin-top:14px">How much do you enjoy each of these? (1 = not at all, 5 = love it)</h3>';
  for(var k in DIM)h+='<div style="margin:10px 0"><div>'+DIM[k]+' <b id="v_'+k+'">'+(S.ans[k]||3)+'</b></div><input type="range" id="r_'+k+'" min="1" max="5" value="'+(S.ans[k]||3)+'" oninput="$(\'v_'+k+'\').textContent=this.value"></div>';
  h+='<button class="btn lg" onclick="start()">Show my careers →</button></div>';$("app").innerHTML=h;if($("st"))$("st").value=S.stage;return}
 var T=[["disc","🎯 Discover"],["road","🗺️ Roadmap"],["learn","📚 Learn"],["build","🛠️ Build"],["opp","🚀 Opportunities"],["agent","🤖 My Agent"]];
 h+='<nav aria-label="Sections">'+T.map(function(t){return'<button aria-current="'+(S.tab==t[0]?"page":"false")+'" class="'+(S.tab==t[0]?"on":"")+'" onclick="go(\''+t[0]+'\')">'+t[1]+'</button>'}).join("")+'<button onclick="go(\'start\')">↺ Redo</button></nav>';
 var need=S.tab!="disc"&&S.tab!="opp"&&!S.goal;
 if(need){h+='<div class="card">Pick a career goal first in <b>Discover</b>. You can change it any time.</div>';$("app").innerHTML=h;return}
 var c=S.goal?car(S.goal):null;
 if(S.tab=="disc"){
  h+='<h2>Careers that fit you, '+esc(S.name)+'</h2><p class="mu">Matched from your interests. Emerging careers are marked ⚡.</p>';
  ranked().forEach(function(x,i){h+='<div class="card"><div class="row" style="justify-content:space-between"><h3>'+(i+1)+'. '+x.n+(x.e?" ⚡":"")+'</h3><b>'+score(x)+'% match</b></div><div class="bar"><i style="width:'+score(x)+'%"></i></div><p>'+x.d+'</p><div class="mu">First step: '+x.ph[S.stage][1][0]+'</div><div class="row" style="margin-top:8px"><button class="btn sm" onclick="pick(\''+x.id+'\')">'+(S.goal==x.id?"✓ My goal":"Make this my goal")+'</button></div></div>'});
 }
 if(S.tab=="road"){
  h+='<h2>Roadmap to '+c.n+'</h2><div class="row"><div class="bar" style="flex:1"><i style="width:'+prog()+'%"></i></div><b>'+prog()+'%</b></div>';
  c.ph.forEach(function(p,i){h+='<div class="card" style="'+(i==S.stage?"border-color:var(--pr)":"")+'"><h3>'+p[0]+(i==S.stage?' <span class="tag">You are here</span>':"")+'</h3>'+p[1].map(function(x,j){var k=i+"_"+j;return'<label class="ck"><input type="checkbox" '+(S.done[k]?"checked":"")+' onchange="tick(\''+k+'\')"><span class="'+(S.done[k]?"done":"")+'">'+x+'</span></label>'}).join("")+'</div>'});
  var alt=ranked().filter(function(x){return x.id!=c.id}).slice(0,2);
  h+='<div class="card"><h3>Alternative pathways</h3><p class="mu">Not sure? These also suit you: '+alt.map(function(x){return x.n+' ('+score(x)+'%)'}).join(", ")+'. Switch in Discover without losing anything else.</p></div>';
 }
 if(S.tab=="learn"){
  h+='<h2>Skills for '+c.n+'</h2>';
  var low=0,lv=101;c.sk.forEach(function(s,i){var v=S.sk[c.id+i]||0;if(v<lv&&v<100){lv=v;low=i}});
  var s0=c.sk[low];
  h+='<div class="card" style="border-color:var(--pr)"><h3>Today’s 30-minute plan</h3><p>10 min: watch or read an intro to <b>'+s0[0]+'</b> ('+s0[1]+')<br>15 min: do one small practice exercise<br>5 min: write one line on what you learned</p><a target="_blank" rel="noopener" href="https://www.google.com/search?q='+encodeURIComponent(s0[0]+' free beginner course')+'">Find a free resource ↗</a></div>';
  c.sk.forEach(function(s,i){var v=S.sk[c.id+i]||0;h+='<div class="card"><div class="row" style="justify-content:space-between"><h3>'+s[0]+'</h3><span class="mu">'+s[1]+'</span></div><div class="row"><input type="range" min="0" max="100" step="25" value="'+v+'" style="flex:1" onchange="skl('+i+',this.value)"><b>'+v+'%</b></div></div>'});
  h+='<p class="mu">Slide each skill as you progress. The gap list (lowest first) drives your daily plan and weekly agent.</p>';
 }
 if(S.tab=="build"){
  h+='<h2>Projects to build</h2>';
  c.pr.forEach(function(p){h+='<div class="card"><h3>'+p+'</h3><div class="mu">Plan: 1) Write the problem in one line. 2) List 3 must-have features. 3) Build the smallest version this week. 4) Push to GitHub with a README. 5) Share it on LinkedIn.</div><div class="row" style="margin-top:8px"><button class="btn sm alt" onclick="addT(\'Build: '+p.replace(/'/g,"")+'\')">Add to my tracker</button></div></div>'});
  h+='<div class="card"><h3>GitHub profile checklist</h3><div class="mu">Profile photo and short bio · pinned top 3 repos · README per project with screenshots · weekly commits · one open-source issue attempted</div></div>';
 }
 if(S.tab=="opp"){
  h+='<h2>Opportunities and deadlines</h2><div class="card"><h3>My tracker</h3><div class="row"><input id="tt" placeholder="e.g. Hackathon registration"><input id="td" type="date"><button class="btn sm" onclick="addC()">Add</button></div>';
  S.track.forEach(function(x,i){var d=days(x.d);h+='<label class="ck"><input type="checkbox" '+(x.x?"checked":"")+' onchange="fin('+i+')"><span class="'+(x.x?"done":"")+'">'+esc(x.t)+(x.d?' · '+esc(x.d)+(d!==null&&!x.x?(d<0?' · <b>overdue</b>':d<=3?' · <b>'+d+' day(s) left ⏰</b>':' · '+d+' days left'):""):"")+'</span> <button class="btn sm alt" onclick="del('+i+')">✕</button></label>'});
  h+='</div>';
  OPP.filter(function(o){return o[2]=="all"||o[2]==S.goal||!S.goal}).forEach(function(o){h+='<div class="card"><h3>'+o[0]+'</h3><div class="mu">'+o[1]+' · '+o[3]+'</div><div class="row" style="margin-top:8px"><button class="btn sm alt" onclick="addT(\''+o[0]+'\')">Track this</button></div></div>'});
 }
 if(S.tab=="agent"){
  var low2=0,lv2=101;c.sk.forEach(function(s,i){var v=S.sk[c.id+i]||0;if(v<lv2&&v<100){lv2=v;low2=i}});
  var ms=null;c.ph.forEach(function(p,i){p[1].forEach(function(x,j){if(!ms&&!S.done[i+"_"+j]&&i>=S.stage)ms=x})});
  var proj=c.pr[Math.floor(prog()/34)%c.pr.length];
  var pl=[["Mon–Tue","Learn: "+c.sk[low2][0]+" (30 min a day)"],["Wed","Milestone: "+(ms||"All roadmap items done! Pick a stretch goal")],["Thu–Sat","Build: "+proj+" (smallest version)"],["Sun","Reflect and update your skill sliders; apply or register for one opportunity"]];
  h+='<h2>Your weekly action plan</h2><div class="card"><div class="row"><div class="bar" style="flex:1"><i style="width:'+prog()+'%"></i></div><b>'+prog()+'% to '+c.n+'</b></div></div>';
  pl.forEach(function(p){h+='<div class="card"><span class="tag">'+p[0]+'</span> '+p[1]+'</div>'});
  var open=S.track.filter(function(x){return !x.x});var near=open.filter(function(x){var d=days(x.d);return d!==null&&d<=7});
  h+='<h2>Agent suggestions (you decide)</h2>';
  var sug=[];
  if(near.length)sug.push(["⏰ "+near.length+" deadline(s) within 7 days: "+near.map(function(x){return esc(x.t)}).join(", ")+". Do these before anything else.",null]);
  var alt=ranked().filter(function(x){return x.id!=c.id})[0];
  if(score(alt)>=score(c)-5)sug.push(["Your interests also fit "+alt.n+" ("+score(alt)+"%). Want to compare in Discover?","disc"]);
  if(!S.track.some(function(x){return /hackathon/i.test(x.t)}))sug.push(["Add a hackathon to your tracker. Real events teach faster than courses.","opp"]);
  if(prog()<20)sug.push(["Tip: 3 small wins this week beats one big plan. Finish one roadmap item today.","road"]);
  sug.forEach(function(s,i){h+='<div class="card">'+s[0]+(s[1]&&!S.ok[i]?'<div class="row" style="margin-top:8px"><button class="btn sm" onclick="go(\''+s[1]+'\')">Take me there</button></div>':"")+'</div>'});
  if(!sug.length)h+='<div class="card">You’re on track. Keep your streak going. 🎯</div>';
 }
 $("app").innerHTML=h;
}
draw();
