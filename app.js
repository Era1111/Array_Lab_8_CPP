let lang=localStorage.getItem("arraylab-language")||"kk";if(!UI[lang])lang="kk";
let taskIndex=0,run=null,pos=0,timer=null,values=DEFAULT.slice(),chosen=-1;
const $=id=>document.getElementById(id),tx=x=>typeof x==="object"?x[lang]:x;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function stop(){if(timer)clearTimeout(timer);timer=null;$("play").textContent=UI[lang].play;}
function menu(){const q=$("search").value.toLowerCase();$("tasks").innerHTML="";TASKS.forEach((t,i)=>{if(!tx(t.title).toLowerCase().includes(q))return;const b=document.createElement("button");b.className=i===taskIndex?"active":"";b.innerHTML='<b>'+String(i+1).padStart(2,"0")+'</b> '+esc(tx(t.title));b.onclick=()=>selectTask(i);$("tasks").appendChild(b);});}
function localize(){
 const u=UI[lang];document.documentElement.lang=lang;$("language").value=lang;
 ["tagline","course","eyebrow","ideaTitle","basicsTitle","basics","labTitle","inputLabel","apply","example","speedLabel","motionLabel","historyTitle","codeTitle","copy","codeHint","ioTitle","inTitle","outTitle","checkTitle","check","reveal","pitfallTitle","pitfall","footer"].forEach(id=>$(id).textContent=u[id==="tagline"?"tag":id]);
 $("search").placeholder=u.search;$("reset").title=tx(tr("Басына","В начало","Reset"));$("prev").title=tx(tr("Алдыңғы қадам","Предыдущий шаг","Previous step"));$("next").title=tx(tr("Келесі қадам","Следующий шаг","Next step"));
 $("historyHead").innerHTML="<tr>"+[u.step,u.phase,u.action,u.state].map(x=>"<th>"+esc(x)+"</th>").join("")+"</tr>";
 stop();menu();renderTask();render();
}
function selectTask(i){stop();taskIndex=i;values=(TASKS[i].sample||DEFAULT).slice();$("values").value=values.join(" ");pos=0;chosen=-1;run=solve(TASKS[i],values);location.hash="task-"+(i+1);menu();renderTask();render();}
function renderTask(){
 const t=TASKS[taskIndex],u=UI[lang];$("title").textContent=tx(t.title);$("statement").textContent=tx(t.desc);$("idea").textContent=tx(t.idea);
 $("complexity").textContent=t.kind==="swap"?"O(n²) · n ≤ 100":"O(n)";
 $("sampleIn").textContent=values.length+"\n"+values.join(" ");$("sampleOut").textContent=run.result;
 $("code").innerHTML=run.lines.map((l,i)=>'<button class="code-line" data-line="'+i+'"><span class="ln">'+(i+1)+'</span>'+esc(l.s)+'</button>').join("");
 $("code").querySelectorAll("button").forEach(b=>b.onclick=()=>{chosen=+b.dataset.line;lineHelp(chosen);});
 $("answer").hidden=true;
}
function lineHelp(i){$("lineHelp").textContent=UI[lang].line+" "+(i+1)+": "+tx(run.lines[i].help);$("code").querySelectorAll("button").forEach((b,j)=>b.classList.toggle("chosen",i===j));}
function reason(f){
 const u=UI[lang],t=TASKS[taskIndex];
 if(f.phase==="init")return u.basics;
 if(f.phase==="done")return tx(tr("Барлық қажетті нұсқа қаралды. Шығару: ","Все нужные варианты проверены. Вывод: ","All required candidates have been checked. Output: "))+f.result;
 if(f.phase==="compare")return (f.truth===undefined?"":u[f.truth?"true":"false"]+". ")+tx(tr("Боялған қораптардың мәндерін ғана салыстырамыз; бұл қадамда массив өзгермейді.","Сравниваем только значения в выделенных коробках; на этом шаге массив не меняется.","Compare only the values in the highlighted boxes; the array does not change on this step."))+" "+tx(t.idea);
 if(f.phase==="update"){
  const before=run.frames[Math.max(0,pos-1)],v=f.vars,old=before.vars;
  let lead="";
  if(["run","first","all","circle"].includes(t.kind)){
   const continued=before.truth===true;
   lead=continued?tx(tr("Көршілер шартқа сай: бөлік жалғасады.","Соседи подходят: участок продолжается.","The neighbours match: extend the run.")):tx(tr("Шарт бұзылды. Бұрынғы бөлікті жалғастыра алмаймыз; ағымдағы элемент жаңа бөліктің біріншісі.","Условие нарушено. Старый участок продолжить нельзя; текущий элемент становится первым в новом участке.","The condition failed. The old run cannot continue; the current element starts a new run."));
   lead+=" len: "+old.len+" → "+v.len+". ";
   if(t.kind==="all")lead+=tx(tr("Жаңа бөліктер саны ","Новых участков ","New subarrays: "))+(v.len-1)+". total: "+old.total+" → "+v.total+".";
   else lead+=v.best>old.best?tx(tr("Жаңа рекорд: ","Новый рекорд: ","New record: "))+v.best+".":tx(tr("Рекорд өзгермейді: ","Рекорд не меняется: ","The record stays at "))+v.best+".";
   if(t.kind==="first"&&v.best===old.best)lead+=" "+tx(tr("Тең рекордта алғашқы басталу индексін сақтаймыз.","При равном рекорде сохраняем первый начальный индекс.","A tie keeps the earliest start index."));
   return lead;
  }
  if(t.kind==="pairs"||t.kind==="blocks")return before.truth?tx(tr("Шарт ақиқат, сондықтан біреу қосамыз: ","Условие истинно, поэтому прибавляем единицу: ","The condition is true, so add one: "))+"count "+old.count+" → "+v.count+".":tx(tr("Шарт жалған, санауыш өзгермейді: ","Условие ложно, счётчик не меняется: ","The condition is false, so the counter stays at "))+"count = "+v.count+".";
  if(t.kind==="window")return tx(tr("Терезе басы left=","Начало окна left=","The window starts at left="))+v.left+". "+tx(tr("Соңы i=","Конец i=","Its end is i="))+f.i+". "+tx(tr("Терезедегі элемент саны: ","Количество элементов в окне: ","Number of elements in the window: "))+(f.i-v.left+1)+". "+tx(t.idea);
  if(["mountain","valley","mountains"].includes(t.kind)&&before.truth===false)return tx(tr("Екі жақтың бірі жоқ: бұл орын есепке кірмейді. Жауап өзгермейді.","Одной из сторон нет: эта позиция не подходит. Ответ не меняется.","One side is missing: this position does not qualify. The answer stays unchanged."));
 }
 if(f.phase==="restore")return tx(tr("Келесі алмастыруды бастапқы массивтен бастау үшін екі мәнді кері қайтарамыз.","Возвращаем оба значения, чтобы следующий обмен проверять на исходном массиве.","Restore both values so the next swap is tested on the original array."));
 if(f.phase==="swap")return tx(run.lines.find(l=>l.tag===f.tag)?.help||t.idea);
 if(f.phase==="remove")return tx(tr("Күңгірт қорап алынады. Екі көрші тек салыстыру дұрыс болса бірігеді. Бұл — жеке сынақ; келесі сынақ бастапқы массивтен басталады.","Тусклая коробка удаляется. Соседи соединяются, только если сравнение верно. Это отдельная проба; следующая начнётся с исходного массива.","The faded box is deleted. Its neighbours join only if the comparison holds. This is one trial; the next trial starts from the original array."));
 return tx(t.idea);
}
function render(){
 const u=UI[lang],f=run.frames[pos];$("stepCount").textContent=u.step+" "+(pos+1)+" / "+run.frames.length;
 $("timeline").max=run.frames.length-1;$("timeline").value=pos;$("prev").disabled=pos===0;$("next").disabled=pos===run.frames.length-1;
 $("phase").textContent=u[f.phase]||f.phase;
 $("array").innerHTML=f.a.map((v,j)=>{const i=j+1,c=["cell-wrap"];if(f.active?.includes(i))c.push("active");if(f.selected?.includes(i))c.push("selected");if(f.mark?.includes(i))c.push("mark");if(f.removed===i)c.push("removed");if(f.swapStage===1&&f.swap?.[0]===i)c.push("swap-left");if(f.swapStage===1&&f.swap?.[1]===i)c.push("swap-right");return '<div class="'+c.join(" ")+'"><div class="pointer">'+(f.active?.includes(i)?(i===f.active[0]?"p":"q"):"")+'</div><div class="cell">'+v+'</div><div class="idx">'+u.index+' '+i+'</div></div>';}).join("");
 $("comparison").textContent=f.comparison?f.comparison+(f.truth===undefined?"":f.truth?" ✓":" ✗"):f.formula||"";
 $("variables").innerHTML=Object.entries(f.vars).map(([k,v])=>'<div class="variable">'+esc(k)+'<b>'+esc(v)+'</b></div>').join("");
 $("action").textContent=f.phase==="done"?u.result+": "+f.result:f.formula||u[f.phase]||"";
 $("reason").textContent=reason(f);
 $("aux").innerHTML=f.aux?Object.entries(f.aux).map(([k,arr])=>'<div class="aux-row"><b>'+k+'</b>'+arr.map(v=>'<span>'+v+'</span>').join("")+'</div>').join(""):"";
 const activeLine=run.lines.findIndex(l=>l.tag===f.tag);$("code").querySelectorAll("button").forEach((b,i)=>b.classList.toggle("running",i===activeLine));
 if(chosen<0&&activeLine>=0)lineHelp(activeLine);
 // Show a bounded, scrollable history, preserving every iteration.
 const historyStart=Math.max(0,pos-149);
 $("history").innerHTML=run.frames.slice(historyStart,pos+1).map((s,j)=>{const i=j+historyStart;return '<tr class="'+(i===pos?"current":"")+'"><td>'+(i+1)+'</td><td>'+esc(u[s.phase]||s.phase)+'</td><td>'+esc(s.comparison||s.formula||"")+'</td><td>'+esc(Object.entries(s.vars).map(([k,v])=>k+"="+v).join("; "))+'</td></tr>';}).join("");
 const next=run.frames[Math.min(pos+1,run.frames.length-1)];$("answer").textContent=(u[next.phase]||next.phase)+": "+(next.comparison||next.formula||JSON.stringify(next.vars));
 const currentBox=$("array").querySelector(".active,.mark");if(currentBox){const parent=$("array").parentElement;const left=currentBox.offsetLeft-$("array").offsetLeft;if(left<parent.scrollLeft||left>parent.scrollLeft+parent.clientWidth-140)parent.scrollTo({left:Math.max(0,left-100),behavior:$("motion").checked?"instant":"smooth"});}
}
function advance(delta){stop();pos=Math.max(0,Math.min(run.frames.length-1,pos+delta));$("answer").hidden=true;render();}
function tick(){if(pos>=run.frames.length-1){stop();return;}pos++;render();timer=setTimeout(tick,+$("speed").value);}
function applyValues(){
 const text=$("values").value.trim(),parts=text?text.split(/\s+/):[];
 if(parts.length<1||parts.length>100||parts.some(s=>!/^[-+]?\d+$/.test(s)||+s< -50||+s>50)){$("error").textContent=UI[lang].error;return;}
 $("error").textContent="";stop();values=parts.map(Number);run=solve(TASKS[taskIndex],values);pos=0;chosen=-1;renderTask();render();
}
// Event handlers are registered once; language changes preserve the current trace.
$("language").onchange=e=>{lang=e.target.value;localStorage.setItem("arraylab-language",lang);localize();};
$("search").oninput=menu;$("apply").onclick=applyValues;$("values").onkeydown=e=>{if(e.key==="Enter")applyValues();};
$("example").onclick=()=>selectTask(taskIndex);$("next").onclick=()=>advance(1);$("prev").onclick=()=>advance(-1);$("reset").onclick=()=>{stop();pos=0;render();};
$("play").onclick=()=>{if(timer){stop();return;}if(pos===run.frames.length-1)pos=0;$("play").textContent=UI[lang].pause;timer=setTimeout(tick,+$("speed").value);};
$("timeline").oninput=e=>{stop();pos=+e.target.value;render();};$("motion").onchange=e=>document.body.classList.toggle("no-motion",e.target.checked);
$("copy").onclick=async()=>{const text=run.lines.map(l=>l.s).join("\n");try{await navigator.clipboard.writeText(text);$("copy").textContent=UI[lang].copied;}catch{const el=document.createElement("textarea");el.value=text;document.body.appendChild(el);el.select();document.execCommand("copy");el.remove();$("copy").textContent=UI[lang].copied;}};
$("reveal").onclick=()=>$("answer").hidden=!$("answer").hidden;
document.addEventListener("keydown",e=>{if(["INPUT","SELECT","TEXTAREA","BUTTON"].includes(e.target.tagName))return;if(e.key==="ArrowRight")advance(1);if(e.key==="ArrowLeft")advance(-1);});
const hash=location.hash.match(/^#task-(\d+)$/);if(hash)taskIndex=Math.max(0,Math.min(19,+hash[1]-1));values=(TASKS[taskIndex].sample||DEFAULT).slice();$("values").value=values.join(" ");run=solve(TASKS[taskIndex],values);localize();
