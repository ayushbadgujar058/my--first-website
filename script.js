var COURSES=[
{id:"basics",t:"Digital Basics",e:"📱",d:"Use your smartphone with confidence",L:[
{t:"Meet your smartphone",e:"📱",p:["Tap once to open an app. Swipe up or down to scroll.","The side button turns the screen on or off.","Set a PIN or fingerprint lock so only you can open your phone."]},
{t:"Wi‑Fi and mobile data",e:"📶",p:["Wi‑Fi comes from a router. Mobile data comes from your SIM.","Open Settings, tap Wi‑Fi, pick a network and enter its password.","Avoid banking on free public Wi‑Fi."]}],
Q:[{q:"How do you open an app?",o:["Tap it once","Shake the phone","Shout at it"],a:0},{q:"What does a screen lock do?",o:["Saves data","Keeps strangers out","Deletes apps"],a:1},{q:"Best network for online banking?",o:["Free public Wi‑Fi","Your own data or home Wi‑Fi"],a:1}]},
{id:"internet",t:"Internet & Email",e:"✉️",d:"Search, browse and send email",L:[
{t:"Searching the web",e:"🔎",p:["Open a browser such as Chrome and tap the search bar.","Type a few clear words, like “bus timetable Nashik”.","Prefer official or well‑known websites."]},
{t:"Your first email",e:"✉️",p:["An email address looks like name@example.com.","Tap Compose, add the address, a subject and your message.","Tap Send. Replies arrive in your Inbox."]}],
Q:[{q:"Which is a valid email address?",o:["ravi.example.com","ravi@example.com"],a:1},{q:"What goes in Subject?",o:["A short title","Your password"],a:0},{q:"Where do replies arrive?",o:["Drafts","Inbox","Trash"],a:1}]},
{id:"forms",t:"Online Forms",e:"📝",d:"Fill government and job forms",L:[
{t:"Parts of a form",e:"📝",p:["Fields with * are required.","Write your name exactly as on your ID.","Drop‑downs let you pick from a list."]},
{t:"Check before you submit",e:"✅",p:["Re‑read your phone number and date of birth.","Save the reference number after submitting.","Never share a form’s OTP with anyone."]}],
Q:[{q:"What does * mean?",o:["Optional","Required"],a:1},{q:"After submitting, you should…",o:["Save the reference number","Share your OTP"],a:0},{q:"Your name should match…",o:["Your nickname","Your ID"],a:1}]},
{id:"pay",t:"Digital Payments",e:"💳",d:"Pay and receive money with UPI",L:[
{t:"What is UPI?",e:"💳",p:["UPI sends money from your bank using your phone.","Pay by scanning a QR code or entering a UPI ID.","Check the receiver’s name before you press Pay."]},
{t:"Paying safely",e:"🔐",p:["Your UPI PIN is only for sending money, never for receiving.","If someone asks for your PIN, it is a fraud.","Check your balance in your bank app."]}],
Q:[{q:"When do you enter your UPI PIN?",o:["To receive money","Only to send money"],a:1},{q:"A stranger asks for your PIN. You…",o:["Share it","Refuse and hang up"],a:1},{q:"Before paying, check…",o:["Receiver’s name","The weather"],a:0}]},
{id:"safety",t:"Cyber Safety",e:"🛡️",d:"Spot scams and protect yourself",L:[
{t:"Spotting phishing",e:"🎣",p:["Scams create panic: “Account closes today!”","Check the sender and look for spelling mistakes.","Don’t click unknown links. Open the official app instead."]},
{t:"Strong passwords",e:"🔑",p:["Use 12 or more characters with words, numbers and symbols.","Use a different password for each important account.","Never share passwords or OTPs, even with “bank staff”."]}],
Q:[{q:"Who should know your OTP?",o:["Only you","The caller from your bank"],a:0},{q:"“Click now or lose your account” is…",o:["Probably a scam","A prize"],a:0},{q:"Strongest password?",o:["12345678","Blue‑Mango‑Train‑47!"],a:1}]}];
var TAG={en:["Learn Nearby.","Practise Safely.","Grow Independently."],hi:["पास में सीखें।","सुरक्षित अभ्यास करें।","आत्मनिर्भर बनें।"],mr:["जवळ शिका.","सुरक्षित सराव करा.","स्वावलंबी व्हा."]};
var S={done:{},best:{},cid:null,li:0,mode:"lesson",qi:0,pick:null,score:0,tab:"mail",mail:null,msg:"",form:false};
var $=function(i){return document.getElementById(i)};
var total=function(){return COURSES.reduce(function(a,c){return a+c.L.length},0)};
var nd=function(){return Object.keys(S.done).length};
var pct=function(){return Math.round(nd()/total()*100)};
var cd=function(c){return c.L.every(function(l,i){return S.done[c.id+i]})};
var cur=function(){return COURSES.filter(function(c){return c.id===S.cid})[0]};
function toast(m){var t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toast.x);toast.x=setTimeout(function(){t.hidden=true},1800)}

function road(){$("road").innerHTML=COURSES.map(function(c,i){var d=c.L.filter(function(l,k){return S.done[c.id+k]}).length;
return '<li data-n="'+(i+1)+'" class="'+(cd(c)?"fin":"")+'"><div class="stop"><span class="e">'+c.e+'</span><div><h3>'+c.t+'</h3><p>'+c.d+' · '+c.L.length+' lessons + quiz</p><div class="pbar"><i style="width:'+d/c.L.length*100+'%"></i></div></div><button class="go" onclick="openCourse(\''+c.id+'\')">'+(cd(c)?"Review":d?"Continue":"Start")+'</button></div></li>'}).join("")}

function passport(){$("pct").textContent=pct()+"%";$("cnt").textContent=nd()+" of "+total()+" lessons";$("meter").style.width=pct()+"%";
var b=[["🌱","First Step",nd()>=1],["📧","Email Explorer",cd(COURSES[1])],["🛡️","Safe Surfer",cd(COURSES[4])],["⭐","Quiz Star",COURSES.some(function(c){return S.best[c.id]===c.Q.length})],["🚀","Halfway Hero",pct()>=50],["🎓","Graduate",pct()===100]];
$("stamps").innerHTML=b.map(function(x){return '<div class="stamp '+(x[2]?"on":"")+'"><span>'+x[0]+'</span>'+x[1]+'</div>'}).join("");
var h="";COURSES.forEach(function(c){c.L.forEach(function(l,i){if(S.done[c.id+i])h+='<li>✅ '+l.t+' <small>· '+c.t+'</small></li>'})});
$("done").innerHTML=h||'<li><small>No lessons completed yet. Start a course above.</small></li>'}
function refresh(){road();passport()}

function openCourse(id){S.cid=id;var c=cur(),n=0;c.L.forEach(function(l,i){if(!n&&!S.done[id+i])n=i+1});S.li=n?n-1:0;S.mode="lesson";sheet()}
function sheet(){var c=cur(),h='<p class="lab">'+c.t+'</p><div class="row" style="margin-bottom:6px">';
c.L.forEach(function(l,i){h+='<button class="btn2 '+(S.mode==="lesson"&&S.li===i?"":"o")+'" onclick="S.mode=\'lesson\';S.li='+i+';sheet()">'+(S.done[c.id+i]?"✅ ":"")+'Lesson '+(i+1)+'</button>'});
h+='<button class="btn2 '+(S.mode==="lesson"?"o":"")+'" onclick="startQ()">📝 Quiz</button></div>';
if(S.mode==="lesson"){var l=c.L[S.li],dn=S.done[c.id+S.li],last=S.li===c.L.length-1;
h+='<h2 id="st" style="font-size:30px;margin-top:14px">'+l.t+'</h2><div class="ill">'+l.e+'</div>'+l.p.map(function(x,i){return '<div class="step"><b>'+(i+1)+'</b><p style="margin:0">'+x+'</p></div>'}).join("")+'<div style="height:10px"></div>'+
(dn?'<div class="note ok">✅ Lesson completed</div><button class="btn2" onclick="'+(last?'startQ()':'S.li++;sheet()')+'">'+(last?"Take the quiz →":"Next lesson →")+'</button>':'<button class="btn2" onclick="S.done[\''+c.id+S.li+'\']=1;refresh();toast(\'Lesson marked as completed ✅\');sheet()">Mark as Completed</button>')}
else if(S.mode==="quiz"){var q=c.Q[S.qi],p=S.pick;
h+='<p style="color:var(--mute);margin:14px 0 6px">Question '+(S.qi+1)+' of '+c.Q.length+' · Score '+S.score+'</p><div class="pbar" style="margin-bottom:16px"><i style="width:'+(S.qi+(p!=null?1:0))/c.Q.length*100+'%"></i></div><h2 id="st" style="font-size:26px;margin-bottom:16px">'+q.q+'</h2>'+
q.o.map(function(o,i){var k=p==null?"":(i===q.a?"ok":i===p?"no":"");return '<button class="opt '+k+'" '+(p!=null?"disabled":"")+' onclick="ans('+i+')">'+String.fromCharCode(65+i)+'. '+o+'</button>'}).join("")+
(p!=null?'<p style="font-weight:800">'+(p===q.a?"✅ Correct!":"❌ Not quite. The right answer is highlighted.")+'</p><button class="btn2" onclick="nq()">'+(S.qi===c.Q.length-1?"See result":"Next question")+' →</button>':'')}
else{var n=c.Q.length,ok=S.score>=Math.ceil(n*2/3);
h+='<div style="text-align:center;padding:18px 0"><div style="font-size:64px">'+(S.score===n?"🏆":ok?"🌟":"💪")+'</div><h2 id="st" style="margin:6px auto">'+(S.score===n?"Perfect score!":ok?"Well done!":"Keep practising")+'</h2><p style="font:800 52px \'Bricolage Grotesque\',sans-serif;color:var(--gd);margin:8px 0">'+S.score+' / '+n+'</p><p style="color:var(--mute)">'+(ok?"You passed the "+c.t+" quiz.":"Review the lessons and try again. You can do it!")+'</p><div class="row" style="justify-content:center;margin-top:14px"><button class="btn2" onclick="startQ()">Try again</button><button class="btn2 o" onclick="closeSheet();location.hash=\'passport\'">See my passport</button></div></div>'}
$("sbody").innerHTML=h;$("sheet").hidden=false;document.body.style.overflow="hidden";$("sheet").firstChild.scrollTop=0}
function closeSheet(){$("sheet").hidden=true;document.body.style.overflow="";refresh()}
function startQ(){S.mode="quiz";S.qi=0;S.pick=null;S.score=0;sheet()}
function ans(i){S.pick=i;if(i===cur().Q[S.qi].a)S.score++;sheet()}
function nq(){var c=cur();if(S.qi===c.Q.length-1){S.best[c.id]=Math.max(S.best[c.id]||0,S.score);S.mode="result"}else{S.qi++;S.pick=null}sheet()}

var MAILS=[{f:"Ravi (Friend)",s:"Weekend plan",b:"Hi! Are you free on Saturday for the community class? Reply when you can.",ok:1},{f:"SBI‑Alert",s:"URGENT: Account blocked!",b:"Your account will close in 1 hour. Click http://sbi-verify.xyz and enter your OTP and PIN now.",ok:0},{f:"City Library",s:"Your book is ready",b:"Your reserved book is ready for pickup until Friday. Thank you!",ok:1}];
function panel(){var h="";document.querySelectorAll(".tabs button").forEach(function(b){b.classList.toggle("on",b.dataset.t===S.tab)});
if(S.tab==="mail"){if(S.mail==null)h=MAILS.map(function(m,i){return '<button class="mail" onclick="S.mail='+i+';S.msg=\'\';panel()"><span class="av">'+m.f[0]+'</span><span><b>'+m.f+'</b><br>'+m.s+'</span></button>'}).join("")+'<p style="color:var(--mute);margin:12px 0 0">Tap an email. One of these is a scam. Can you find it?</p>';
else{var m=MAILS[S.mail];h='<button class="btn2 o" onclick="S.mail=null;panel()">‹ Inbox</button><h3 style="margin:16px 0 4px">'+m.s+'</h3><p style="color:var(--mute);margin:0 0 10px">From: '+m.f+'</p><p>'+m.b+'</p>'+(S.msg?'<div class="note ok">'+S.msg+'</div>':'<div class="row"><button class="btn2" onclick="S.msg=\'✅ Practice reply sent (not a real email).\';panel()">Reply</button><button class="btn2 o" onclick="S.msg=MAILS['+S.mail+'].ok?\'This one looks safe. No panic, odd links or requests for secrets.\':\'✅ Great catch! It creates panic, uses a strange link and asks for your OTP and PIN.\';panel()">🚩 Report as scam</button></div>')}}
else h=S.form?'<div style="text-align:center;padding:16px 0"><div style="font-size:50px">🎉</div><h3>Form submitted</h3><p style="color:var(--mute)">Reference no. SB‑DEMO‑2041. In real life, save this number.</p><button class="btn2" onclick="S.form=false;panel()">Practise again</button></div>':
'<h3 style="margin-bottom:12px">Library Membership (sample)</h3><label>Full name *</label><input id="f1" placeholder="Sample: Anita Kulkarni"><label>Date of birth *</label><input id="f2" type="date"><label>City *</label><select id="f3"><option value="">Select city</option><option>Nashik</option><option>Pune</option><option>Nagpur</option></select><label>Mobile number *</label><input id="f4" inputmode="numeric" maxlength="10" placeholder="Sample: 9000000000"><div class="note">This form never asks for an OTP, PIN or bank details.</div><button class="btn2" onclick="sf()">Submit form</button>';
$("panel").innerHTML=h}
function sf(){if(!["f1","f2","f3","f4"].every(function(i){return $(i).value.trim()}))return toast("Fill all fields marked with *");S.form=true;panel()}

document.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){S.tab=b.dataset.t;panel()}});
$("close").onclick=closeSheet;$("sheet").onclick=function(e){if(e.target===this)closeSheet()};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("sheet").hidden)closeSheet()});
$("lang").onchange=function(){var t=TAG[this.value];$("tag").innerHTML='<span>'+t[0]+'</span> <span>'+t[1]+'</span> <span class="g">'+t[2]+'</span>'};
$("reset").onclick=function(){S.done={};S.best={};refresh();toast("Progress reset")};
refresh();panel();
