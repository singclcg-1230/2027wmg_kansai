
var D=[
{d:"5/14",w:"五",t:"抵達京都",a:"京都",c:"coral",s:[["10:15 起飛","台灣桃園機場","f:JX822"],["14:00 抵達","關西機場 KIX","w"],["入境後","關西機場站 → 京都","t:JR／HARUKAS"],["下午","WAYFARER Kyoto Shijo","t:JR,t:市區交通,w"],["傍晚","四条／河原町／鴨川","w,t:市區交通"]]},
{d:"5/15",w:"六",t:"東山散步＋金閣寺",a:"京都",c:"coral",s:[["8:30","清水寺","b:市區巴士,x"],["10:00","八坂庚申堂","w"],["10:30","二年坂／三年坂","w"],["12:00","午餐／休息","w,t:市區交通"],["14:00","金閣寺","x,b:市區巴士"],["17:00","八坂神社／花見小路","t:市區交通,w"]]},
{d:"5/16",w:"日",t:"嵐山一日",a:"京都・嵐山",c:"coral",s:[["9:00","京都站 → 嵯峨嵐山站","t:JR 嵯峨野線"],["9:30","渡月橋","w"],["10:00","嵐山竹林小徑","w"],["11:00","天龍寺","w"],["12:30","嵐山老街／午餐","w"],["下午","嵯峨野湯","w"],["16:00 左右","嵯峨嵐山站 → 京都站","t:JR 嵯峨野線"]]},
{d:"5/17",w:"一",t:"近江八幡小旅行",a:"滋賀・近江八幡",c:"green",s:[["9:00","京都站 → 近江八幡站","t:JR 琵琶湖線／東海道本線"],["10:00","八幡堀","b:當地巴士,x,w"],["11:00","日牟禮八幡宮","w"],["11:45","白雲館／舊八幡郵便局周邊","w"],["12:30","近江八幡市區","w"],["14:00","La Collina 近江八幡","b:當地巴士,x"],["16:00","近江八幡站 → 京都站","t:JR"],["傍晚","京都住宿","w,t:市區交通"],["晚上","京都",""]]},
{d:"5/18",w:"二",t:"天橋立",a:"京都北部・天橋立",c:"green",s:[["08:38 發車","京都站 → 天橋立站","t:JR 特急「はしだて1号」"],["10:38 抵達","天橋立站／天橋立沙洲","w,o:自行車"],["·","智恩寺／文殊周邊","w"],["·","天橋立 View Land","w,o:景區交通"],["搭車返回","迴旋橋／天橋立沙洲 → 京都","t:JR 特急「はしだて10号」","天橋立 迴旋橋"]]},
{d:"5/19",w:"三",t:"前往和歌山",a:"京都 → 和歌山",c:"water",s:[["8:00","WAYFARER Kyoto Shijo → 京都站","w,t:市區交通,t:JR"],["·","京都 → 和歌山","t:JR（依正式班次選擇）"],["下午／晚上","APA Hotel Wakayama","w,t:市區交通"],["·","比賽地點場勘","x"]]},
{d:"5/20",w:"四",t:"比賽日",a:"和歌山",c:"yellow",s:[["依賽程","和歌山","o:依比賽場地安排"]]},
{d:"5/21",w:"五",t:"比賽日",a:"和歌山",c:"yellow",s:[["依賽程","和歌山","o:依比賽場地安排"]]},
{d:"5/22",w:"六",t:"比賽日",a:"和歌山",c:"yellow",s:[["依賽程","和歌山","o:依比賽場地安排"]]},
{d:"5/23",w:"日",t:"前往大阪",a:"和歌山 → 大阪",c:"water",s:[["依賽程／賽後","和歌山 → 大鳥神社","t:JR,t:市區交通","大鳥神社 大阪"],["·","大鳥神社 → 日本橋","","大阪 日本橋"]]},
{d:"5/24",w:"一",t:"勝尾寺＋心齋橋",a:"大阪・箕面",c:"coral",s:[["8:00","大阪難波 → 箕面萱野／勝尾寺","t:北大阪急行,b:巴士,t:大阪市區交通"],["上午","勝尾寺","w"],["中午","勝尾寺 → 大阪市區","b:巴士,t:北大阪急行／地鐵"],["下午","千日前／道具屋筋／心齋橋","w,t:市區地鐵"],["傍晚至晚上","道頓堀／戎橋","w"]]},
{d:"5/25",w:"二",t:"姬路城",a:"兵庫・姬路",c:"green",s:[["上午","大阪站／新大阪站 → 姬路站","t:JR 新快速"],["上午至下午","姬路城","w,b:當地巴士"],["下午","姬路市區","w"],["傍晚","姬路站 → 大阪難波","t:JR"]]},
{d:"5/26",w:"三",t:"回家囉",a:"大阪 → 桃園",c:"water",s:[["依航班","大阪難波 → 關西機場 KIX","t:JR／南海電鐵（依住宿與航班）"],["15:10 起飛","關西機場 KIX","f:JX823"],["17:05 抵達","台灣桃園機場",""]]}
];
var L={w:"步行",t:"電車",b:"巴士",x:"計程車",f:"航班",o:""},$=function(i){return document.getElementById(i)},cur="o",SK=/午餐|休息|住宿|比賽地點|^(京都|和歌山)$/,rm=function(){return matchMedia("(prefers-reduced-motion:reduce)").matches};
var H=[["WAYFARER Kyoto Shijo","京都・四条","5/14 入住 → 5/19 退房","WAYFARER Kyoto Shijo"],["APA Hotel Wakayama","和歌山","5/19 入住 → 5/23 退房","APA Hotel Wakayama"],["Apartment Hotel 11 Nippombashi","大阪・日本橋","5/23 入住 → 5/26 退房","Apartment Hotel 11 Nippombashi"]];
var LD=[0,0,0,0,0,1,1,1,1,2,2,2,2],NT={5:"今早從 WAYFARER Kyoto Shijo 退房。",9:"今早從 APA Hotel Wakayama 退房。",12:"今天退房後前往機場。"};
function mu(q){return"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q)}
function nm(s){var n=s[1];if(n.indexOf("→")>-1)n=n.split("→")[1];return n.trim()}
function tags(s){if(!s)return"";return'<div class="tags">'+s.split(",").map(function(k){var p=k.split(":"),c=p[0],l=p[1]||L[c];return'<span class="'+c+'">'+l+'</span>'}).join("")+"</div>"}
function hot(h){return'<div class="hot"><svg class="ic"><use href="#home"/></svg><div><b>'+h[0]+'</b><small>'+h[1]+'・'+h[2]+'</small><small><a href="'+mu(h[3])+'" target="_blank" rel="noopener">map</a></small></div></div>'}
$("ovplan").innerHTML=D.map(function(x,i){var n=[];x.s.forEach(function(s){var a=nm(s);if(!SK.test(a)&&n.indexOf(a)<0)n.push(a)});if(!n.length)n=[x.t];return'<button class="ovr" data-i="'+i+'"><b>Day '+(i+1)+'・'+x.d+'（'+x.w+'）'+x.t+'</b><small>'+n.join("、")+'</small></button>'}).join("");
$("stayc").innerHTML=H.map(hot).join("")+'<p class="note">入住與退房日期依行程推算，請以訂房憑證為準。</p>';
function mh(){var n=document.querySelector("nav"),j=document.querySelector(".jump"),s=document.documentElement.style;s.setProperty("--nh",n.offsetHeight+"px");s.setProperty("--jh",(j.offsetHeight||56)+"px")}
addEventListener("resize",mh);addEventListener("load",mh);
function show(v,top){
cur=v;var o=v==="o",book=v==="b";if(o){setSc(0,false)}if(typeof v==="number"){activeDay=v;setSc(DS[v],true);if(typeof refreshTimeline==="function")refreshTimeline()}$("ov").hidden=!o;$("dv").hidden=o;mh();
document.querySelectorAll(".chip").forEach(function(b){var on=b.dataset.i===String(v);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
var ch=document.querySelector(".chip.on");if(ch)ch.scrollIntoView({inline:"nearest",block:"nearest"});
if(book){renderLedger();}
else if(!o){var x=D[v],h='<section class="card"><div class="dh" style="--dc:var(--'+x.c+')"><button class="back-trip" type="button" data-back-trip>返回行程</button><span class="badge">Day '+(v+1)+'</span><h3>'+x.t+'</h3><p>'+x.d+'（'+x.w+'）・'+x.a+'</p></div><div class="tl">';
x.s.forEach(function(s,k){var a=nm(s),q=s[3]||(SK.test(a)?"":a.replace(/／/g," "));h+='<div class="it" style="--i:'+k+'"><span class="time">'+s[0]+'</span><p class="pl">'+s[1]+(q?'<a class="mp" href="'+mu(q)+'" target="_blank" rel="noopener">map</a>':'')+'</p>'+tags(s[2])+'</div>'});
h+='</div>'+(x.c=="yellow"?'<p class="note">比賽行程依賽程安排，確定後可再補上。</p>':'')+'<hr class="sep"><p class="lb">'+(v==12?"今日退房":"今晚住宿")+'</p>'+hot(H[LD[v]])+(NT[v]?'<p class="note">'+NT[v]+'</p>':'')+'</section>';
$("dv").innerHTML=h}
if(top)scrollTo({top:0,behavior:rm()?"auto":"smooth"})}
// Navigation click delegation: overview, ledger, daily tabs and overview jump links.
document.addEventListener("click",function(e){
 var tab=e.target.closest(".chip[data-i]");
 if(tab){var v=tab.dataset.i;if(v==="o"||v==="b")show(v,true);return;}
 var dayCard=e.target.closest(".ovr[data-i]");
 if(dayCard){var day=Number(dayCard.dataset.i);if(Number.isInteger(day)&&day>=0&&day<D.length){activeDay=day;show(day,true);setSc(DS[day],true);refreshTimeline();scrollDayToStart(day);}return;}
 var back=e.target.closest("[data-back-trip]");
 if(back){show("o",false);setTimeout(function(){var target=$("s1");if(target)target.scrollIntoView({behavior:rm()?"auto":"smooth",block:"start"});},30);return;}
 var jump=e.target.closest("[data-j]");
 if(jump){var target=$(jump.dataset.j);if(target)target.scrollIntoView({behavior:rm()?"auto":"smooth",block:"start"});}
});

// 倒數：出發當天起改顯示「今天是行程的 DAY _」
(function(){var now=new Date(),st=new Date("2027-05-14T00:00:00+08:00"),en=new Date("2027-05-27T00:00:00+08:00"),el=$("cd");
if(now<st){el.innerHTML="<span>距離出發還有</span><b>"+Math.ceil((st-now)/864e5)+" 天</b>"}
else if(now<en){var n=Math.min(12,Math.floor((now-st)/864e5));el.innerHTML="<span>今天是行程的</span><b>DAY "+(n+1)+"</b>";cur=n}
else el.innerHTML="<span>旅程已結束</span><b>辛苦了！</b>"})();
// hero scenes
var hi=0,SC=[
{n:"關西總景點",u:"images/00_總景點.jpg"},
{n:"清水寺",u:"images/01_清水寺.jpg"},
{n:"金閣寺",u:"images/02_金閣寺.jpg"},
{n:"近江八幡",u:"images/03_近江八幡.jpg"},
{n:"天橋立",u:"images/04_天橋立.jpg"},
{n:"和歌山",u:"images/05_和歌山.jpg"},
{n:"排球比賽・室內體育館",u:"images/06_排球比賽室內體育館.jpg"},
{n:"勝尾寺",u:"images/07_勝尾寺.jpg"},
{n:"道頓堀",u:"images/08_道頓堀.jpg"},
{n:"姬路城",u:"images/09_姬路城.jpg"},
{n:"關西機場",u:"images/10_關西機場.jpg"}
],DS=[10,1,1,3,4,5,6,6,6,8,7,9,10];
function setSc(i,today){hi=i;$("hs").src=SC[i].u;$("hs").alt=SC[i].n+"手繪風景插圖";$("cap").textContent=(today?"今日景點｜":"")+safe(SC[i].n)}
// 日期時間軸：選取日期後自動將該日期滑到第一項，並限制滑動範圍不露白。
var tripDates=D.map(function(x){return x.d}),activeDay=0;
function currentTripDay(){var now=new Date(),start=new Date("2027-05-14T00:00:00+08:00"),end=new Date("2027-05-27T00:00:00+08:00");if(now<start)return 0;if(now>=end)return 12;return Math.max(0,Math.min(12,Math.floor((now-start)/86400000)))}
function scrollDayToStart(i,behavior){var sc=$("timelineScroll"),node=$("timelineTrack").querySelector('[data-day="'+i+'"]');if(!node)return;var max=Math.max(0,sc.scrollWidth-sc.clientWidth),left=Math.min(max,Math.max(0,node.offsetLeft));sc.scrollTo({left:left,behavior:rm()?"auto":(behavior||"smooth")});}
function buildTimeline(){var track=$("timelineTrack"),today=currentTripDay();activeDay=(typeof cur==="number"?cur:today);track.innerHTML="";D.forEach(function(x,i){var b=document.createElement("button");b.className="date-node";b.type="button";b.dataset.day=i;b.textContent=x.d;b.setAttribute("aria-label",x.d+" 行程日期");if(i<today)b.classList.add("past");if(i===activeDay)b.classList.add("current");b.onclick=function(){activeDay=i;show(i,true);setSc(DS[i],true);refreshTimeline();scrollDayToStart(i)};track.appendChild(b);if(i<D.length-1){var c=document.createElement("span");c.className="date-connector"+(i<today?" past":"");c.textContent="";track.appendChild(c)}});requestAnimationFrame(function(){scrollDayToStart(activeDay,"auto");updateTimelineArrows()});}
function refreshTimeline(){var today=currentTripDay();document.querySelectorAll(".date-node").forEach(function(b){var i=Number(b.dataset.day);b.classList.toggle("past",i<today);b.classList.toggle("current",i===activeDay)});document.querySelectorAll(".date-connector").forEach(function(c,i){c.classList.toggle("past",i<today)});updateTimelineArrows();}
function updateTimelineArrows(){var sc=$("timelineScroll"),max=Math.max(0,sc.scrollWidth-sc.clientWidth);$("datePrev").style.visibility=sc.scrollLeft<=1?"hidden":"visible";$("dateNext").style.visibility=sc.scrollLeft>=max-1?"hidden":"visible";}
$("datePrev").onclick=function(){$("timelineScroll").scrollBy({left:-150,behavior:rm()?"auto":"smooth"})};$("dateNext").onclick=function(){$("timelineScroll").scrollBy({left:150,behavior:rm()?"auto":"smooth"})};
$("timelineScroll").addEventListener("scroll",updateTimelineArrows,{passive:true});
buildTimeline();addEventListener("resize",function(){scrollDayToStart(activeDay,"auto");updateTimelineArrows()});
$("hs").addEventListener("click",function(){setSc((hi+1)%SC.length,false)});
$("hs").addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();setSc((hi+1)%SC.length,false)}});
// personal todo (saved in this browser only)
var K="kansai27-mytodo2",TD=null;
try{var r=localStorage.getItem(K);if(r)TD=JSON.parse(r)}catch(e){}
if(!Array.isArray(TD))TD=[{t:"兌換日幣",d:0},{t:"購買 eSIM/網卡",d:0},{t:"辦理 Visit Japan Web",d:0},{t:"行李",d:0,open:0,sub:["護照","換洗衣物","球鞋","指定球襪"].map(function(t){return{t:t,d:0}})}];
function sv(){try{localStorage.setItem(K,JSON.stringify(TD))}catch(e){}}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function item(o,arr,i){
var r=E("div","ti"),l=E("label"),c=E("input"),bx=E("span","bx"),tt=E("span","tt",o.t);
c.type="checkbox";c.checked=!!o.d;c.onchange=function(){o.d=c.checked?1:0;sv()};l.append(c,bx,tt);r.append(l);
if(o.sub){var g=E("button","tg",o.open?"－":"＋");g.setAttribute("aria-label","展開或收合"+o.t);g.setAttribute("aria-expanded",o.open?"true":"false");g.onclick=function(){o.open=!o.open;sv();rt()};r.append(g)}
var x=E("button","del","×");x.setAttribute("aria-label","刪除"+o.t);x.onclick=function(){arr.splice(i,1);sv();rt()};r.append(x);return r}
function rt(){var b=$("tl");b.textContent="";TD.forEach(function(o,i){b.append(item(o,TD,i));if(o.sub&&o.open){var p=E("div","sub");o.sub.forEach(function(s,k){p.append(item(s,o.sub,k))});var a=E("div","add"),inp=E("input"),pl=E("button","plus","＋");inp.maxLength=40;inp.placeholder="新增"+o.t+"項目";inp.setAttribute("aria-label","新增"+o.t+"項目");var go=function(){var v=inp.value.trim();if(!v)return;o.sub.push({t:v,d:0});sv();rt()};pl.onclick=go;inp.onkeydown=function(e){if(e.key==="Enter"&&!e.isComposing)go()};a.append(inp,pl);p.append(a);b.append(p)}})}
function add(){var v=$("ni").value.trim();if(!v)return;TD.push({t:v,d:0});$("ni").value="";sv();rt();$("ni").focus()}
$("plus").onclick=add;
$("ni").onkeydown=function(e){if(e.key==="Enter"&&!e.isComposing)add()};
rt();

// Personal expense ledger: localStorage persists across browser restarts on this device.
var BK="wmg2027-personal-ledger-v1",LED=[];
try{var br=localStorage.getItem(BK);if(br)LED=JSON.parse(br)}catch(e){}
if(!Array.isArray(LED))LED=[];
function saveLedger(){try{localStorage.setItem(BK,JSON.stringify(LED))}catch(e){alert("瀏覽器儲存空間不足，請先匯出或刪除部分紀錄。")}}
function todayISO(){var d=new Date(),m=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0");return d.getFullYear()+"-"+m+"-"+day}
function safe(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmtDate(s){if(!s)return"";var a=s.split("-");return a.length===3?a[1]+"/"+a[2]:s}
function money(n){return Number(n||0).toLocaleString("zh-TW",{maximumFractionDigits:2})}
function renderLedger(){
var today=todayISO();
var cats=["早餐","午餐","晚餐","飲料","交通","購物","門票","機票","住宿","其他"];
var sorted=LED.slice().sort(function(a,b){return (b.date||"").localeCompare(a.date||"")||(b.id||0)-(a.id||0)});
var groups={};sorted.forEach(function(x){var k=x.date||"未設定日期";if(!groups[k])groups[k]=[];groups[k].push(x)});
var html='<section class="card ledger-card"><div class="ledger-head"><h3>旅費</h3><span class="ledger-local">僅保存在此瀏覽器</span></div>'+
'<div class="ledger-summary"><div class="ledger-total"><small>日幣合計</small><b>¥ <span id="totalJPY">0</span></b></div><div class="ledger-total"><small>台幣合計</small><b>NT$ <span id="totalTWD">0</span></b></div></div>'+
'<button class="ledger-toggle" type="button" id="ledgerFormToggle" aria-expanded="true"><span>新增</span><span class="ledger-sign" id="ledgerFormSign">－</span></button>'+
'<div class="ledger-panel" id="ledgerFormPanel"><form id="ledgerForm" class="ledger-form">'+
'<div class="ledger-two"><div class="ledger-field"><label for="ledgerDate">日期</label><input id="ledgerDate" name="date" type="date" value="'+today+'" required></div><div class="ledger-field"><label for="ledgerCategory">項目</label><select id="ledgerCategory" name="category">'+cats.map(function(c){return'<option>'+c+'</option>'}).join("")+'</select></div></div>'+
'<div class="ledger-field"><label for="ledgerAmount">金額</label><div class="ledger-money"><input id="ledgerAmount" name="amount" type="number" min="0" step="0.01" inputmode="decimal" placeholder="輸入金額" required><select id="ledgerCurrency" name="currency" aria-label="幣別"><option value="JPY">日幣 JPY</option><option value="TWD">台幣 TWD</option></select></div></div>'+
'<div class="ledger-field"><label for="ledgerDetail">明細</label><input id="ledgerDetail" name="detail" type="text" maxlength="100" placeholder="例如：便利商店早餐、清水寺門票"></div>'+
'<button class="ledger-submit" type="submit">＋ 新增</button></form></div>'+
'<hr class="sep"><button class="ledger-toggle" type="button" id="ledgerEntriesToggle" aria-expanded="true"><span>帳簿明細</span><span class="ledger-sign" id="ledgerEntriesSign">－</span></button><div id="ledgerEntriesPanel" class="ledger-panel"><div id="ledgerEntries" class="ledger-list">';
if(!sorted.length)html+='<div class="ledger-empty">還沒有記錄，新增第一筆旅費吧！</div>';
else Object.keys(groups).forEach(function(day,index){var dayItems=groups[day],dayJPY=dayItems.filter(function(x){return x.currency!=="TWD"}).reduce(function(a,x){return a+Number(x.amount||0)},0),dayTWD=dayItems.filter(function(x){return x.currency==="TWD"}).reduce(function(a,x){return a+Number(x.amount||0)},0),hasJPY=dayItems.some(function(x){return x.currency!=="TWD"}),hasTWD=dayItems.some(function(x){return x.currency==="TWD"}),dailyTotal=hasJPY&&hasTWD?'<span>¥ '+money(dayJPY)+'</span><span>NT$ '+money(dayTWD)+'</span>':(hasTWD?'NT$ '+money(dayTWD):'¥ '+money(dayJPY));html+='<section class="ledger-day"><button class="ledger-day-toggle" type="button" data-ledger-day="'+safe(day)+'" aria-expanded="true"><b>'+safe(fmtDate(day))+'</b><span class="ledger-day-total">'+dailyTotal+'</span><span class="ledger-sign">－</span></button><div class="ledger-day-body" data-ledger-day-body="'+safe(day)+'">'+dayItems.map(function(x){return'<div class="ledger-entry"><div class="ledger-entry-main"><div class="ledger-entry-top"><span class="ledger-cat">'+safe(x.category)+'</span></div><div class="ledger-detail">'+(safe(x.detail)||'—')+'</div><div class="ledger-amount">'+(x.currency==="TWD"?"NT$ ":"¥ ")+money(x.amount)+'</div></div><button class="ledger-delete" type="button" data-ledger-delete="'+safe(x.id)+'" aria-label="刪除此筆紀錄">×</button></div>'}).join('')+'</div></section>'});
html+='</div></div><p class="note ledger-footer-note"><span>記錄只會保存在目前裝置與瀏覽器，不會與其他旅伴同步。</span><span>請勿刪除瀏覽器資料，以免遺失記錄。</span></p></section>';
$("dv").innerHTML=html;
var jpy=LED.filter(function(x){return x.currency==="JPY"}).reduce(function(a,x){return a+Number(x.amount||0)},0),twd=LED.filter(function(x){return x.currency==="TWD"}).reduce(function(a,x){return a+Number(x.amount||0)},0);
$("totalJPY").textContent=money(jpy);$("totalTWD").textContent=money(twd);
function bindToggle(buttonId,panelId,signId){$(buttonId).addEventListener("click",function(){var panel=$(panelId),open=panel.hidden;panel.hidden=!open;$(buttonId).setAttribute("aria-expanded",String(open));$(signId).textContent=open?"－":"＋"})}
bindToggle("ledgerFormToggle","ledgerFormPanel","ledgerFormSign");
bindToggle("ledgerEntriesToggle","ledgerEntriesPanel","ledgerEntriesSign");
$("ledgerEntries").addEventListener("click",function(e){
var dayBtn=e.target.closest("[data-ledger-day]");
if(dayBtn){var day=dayBtn.dataset.ledgerDay,body=Array.from(document.querySelectorAll("[data-ledger-day-body]")).find(function(el){return el.dataset.ledgerDayBody===day});if(body){body.hidden=!body.hidden;dayBtn.setAttribute("aria-expanded",String(!body.hidden));dayBtn.querySelector(".ledger-sign").textContent=body.hidden?"＋":"－"}return}
var b=e.target.closest("[data-ledger-delete]");if(!b)return;var id=Number(b.dataset.ledgerDelete);LED=LED.filter(function(x){return Number(x.id)!==id});saveLedger();renderLedger()
});
$("ledgerForm").addEventListener("submit",function(e){e.preventDefault();var f=e.currentTarget,fd=new FormData(f),amount=Number(fd.get("amount"));if(!Number.isFinite(amount)||amount<=0){$("ledgerAmount").focus();return}LED.push({id:Date.now()+Math.floor(Math.random()*1000),date:String(fd.get("date")||todayISO()),category:String(fd.get("category")||"其他"),amount:amount,currency:String(fd.get("currency")||"JPY"),detail:String(fd.get("detail")||"").trim()});saveLedger();renderLedger();});
}
setSc(0,false);rt();show(cur,false);refreshTimeline();


