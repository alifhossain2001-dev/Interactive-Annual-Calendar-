function addDays(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function key(d){var m=String(d.getMonth()+1).padStart(2,"0");var day=String(d.getDate()).padStart(2,"0");return d.getFullYear()+"-"+m+"-"+day}
function nthDowOfMonth(y,m,dow,n){var first=new Date(y,m,1);var shift=(dow-first.getDay()+7)%7;var date=1+shift+7*(n-1);var last=new Date(y,m+1,0).getDate();if(n===5||date>last){var lastDate=new Date(y,m+1,0);var back=(lastDate.getDay()-dow+7)%7;return new Date(y,m+1,0-back)}return new Date(y,m,date)}
function usHolidays(y){var list=[];list.push({date:new Date(y,0,1)});list.push({date:nthDowOfMonth(y,0,1,3)});list.push({date:nthDowOfMonth(y,1,1,3)});list.push({date:nthDowOfMonth(y,4,1,5)});list.push({date:new Date(y,5,19)});list.push({date:new Date(y,6,4)});list.push({date:nthDowOfMonth(y,8,1,1)});list.push({date:nthDowOfMonth(y,9,1,2)});list.push({date:new Date(y,10,11)});list.push({date:nthDowOfMonth(y,10,4,4)});list.push({date:new Date(y,11,25)});return list}
function observedDate(d){var wd=d.getDay();if(wd===6)return new Date(d.getFullYear(),d.getMonth(),d.getDate()-1);if(wd===0)return new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);return null}
var calEl=document.getElementById("calendar")
var weekStartSel=document.getElementById("weekStart")
var showHolidays=document.getElementById("showHolidays")
var showObserved=document.getElementById("showObserved")
var yearInput=document.getElementById("year")
var yearTitle=document.getElementById("yearTitle")
document.getElementById("prevBtn").onclick=function(){yearInput.value=parseInt(yearInput.value||2025)-1;draw()}
document.getElementById("nextBtn").onclick=function(){yearInput.value=parseInt(yearInput.value||2025)+1;draw()}
weekStartSel.onchange=showHolidays.onchange=showObserved.onchange=function(){draw()}
yearInput.oninput=function(){draw()}
var MONTHS=["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"]
var DOW_SUN=["SUN","MON","TUE","WED","THU","FRI","SAT"]
var DOW_MON=["MON","TUE","WED","THU","FRI","SAT","SUN"]
function draw(){var y=parseInt(yearInput.value||2025,10);if(y<1900)y=1900;if(y>2099)y=2099;yearInput.value=y;yearTitle.innerHTML=y;var weekStart=parseInt(weekStartSel.value||0,10);var labels=weekStart===0?DOW_SUN:DOW_MON;var H=usHolidays(y),hol={},obs={};for(var i=0;i<H.length;i++){hol[key(H[i].date)]=true;var od=observedDate(H[i].date);if(od)obs[key(od)]=true}calEl.innerHTML="";for(var m=0;m<12;m++){var box=document.createElement("div");box.className="month";var name=document.createElement("div");name.className="mname";name.innerHTML=MONTHS[m];box.appendChild(name);var wk=document.createElement("div");wk.className="wk";for(var w=0;w<7;w++){var s=document.createElement("div");s.innerHTML=labels[w];wk.appendChild(s)}box.appendChild(wk);var grid=document.createElement("div");grid.className="grid";var first=new Date(y,m,1);var off=(first.getDay()-weekStart+7)%7;var start=new Date(y,m,1-off);for(var c=0;c<42;c++){var d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+c);var td=document.createElement("div");td.className="cell";td.innerHTML=d.getDate();if(d.getMonth()!==m)td.className+=" out";if(showHolidays.checked&&hol[key(d)])td.className+=" holiday";if(showObserved.checked&&obs[key(d)])td.className+=" observed";grid.appendChild(td)}box.appendChild(grid);calEl.appendChild(box)}}
draw()
