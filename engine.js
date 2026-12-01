// Each snapshot is immutable. Comparison and update are separate frames.
function solve(t,input){
 const a=[0,...input],n=input.length,frames=[],lines=[];
 const add=(s,help,tag)=>{lines.push({s,help,tag});};
 const h=(k,r,e)=>tr(k,r,e);
 const emit=(phase,vars={},extra={})=>frames.push({a:a.slice(1),phase,vars:{...vars},active:[],selected:[],...extra});
 const range=(l,r)=>Array.from({length:Math.max(0,r-l+1)},(_,i)=>l+i);
 const cmp=(x,y,op)=>op==="<"?x<y:op===">"?x>y:x===y;
 const H={
 init:h("Бастапқы мәнді сақтаймыз.","Сохраняем начальное значение.","Store the initial value."),
 loop:h("Көршілерді ретімен қараймыз. i=2: сол жақта a[1] бар. i≤n: оң жақ индекс массивтен шықпайды.","Проходим соседей слева направо. Начинаем с i=2, чтобы слева был a[1]. i≤n не даёт выйти за массив.","Scan neighbours from left to right. Start at i=2 so a[1] exists on the left. i≤n keeps the right index in bounds."),
 cond:h("Екі мәнді салыстырамыз. Шарт ақиқат болса ғана келесі амалды орындаймыз.","Сравниваем два значения. Следующее действие выполняем только при истинном условии.","Compare two values. Execute the following action only when the condition is true."),
 record:h("Ағымдағы нәтиже рекордтан үлкен болса, рекордты жаңартамыз.","Если текущий результат больше рекорда, обновляем рекорд.","Update the record only if the current result is larger."),
 reset:h("Шарт бұзылды: жаңа бөлік осы элементтен басталады, ұзындығы 1.","Условие нарушено: новый участок начинается с этого элемента и имеет длину 1.","The condition broke: a new run starts at this element with length 1."),
 output:h("Есеп сұраған нәтижені шығарамыз.","Выводим результат, который требуется в задаче.","Print the result required by the problem."),
 brace:h("Фигуралы жақша командалар блогын ашады немесе жабады.","Фигурная скобка открывает или закрывает блок команд.","A brace opens or closes a block of statements.")
 };
 add("#include <iostream>",h("cin және cout кітапханасы.","Библиотека для cin и cout.","The library for cin and cout."));
 add("using namespace std;",h("std:: жазбай cin, cout қолдануға мүмкіндік береді.","Позволяет писать cin и cout без std::.","Allows cin and cout without the std:: prefix."));
 add("int main() {",h("Бағдарламаның басталуы.","Начало программы.","The program starts here."));
 add("    int n, a[105];",h("n — элемент саны. a[105] ішінде 1–100 индекстерге орын бар.","n — число элементов. В a[105] достаточно места для индексов 1–100.","n is the number of elements. a[105] has room for indices 1–100."));
 add("    cin >> n;",h("Алдымен массив өлшемін оқимыз.","Сначала читаем размер массива.","Read the array size first."));
 add("    for (int i = 1; i <= n; i++) cin >> a[i];",h("n бүтін санды a[1]…a[n] ішіне оқимыз. ++ келесі индекске өткізеді.","Читаем n целых чисел в a[1]…a[n]. ++ переводит к следующему индексу.","Read n integers into a[1]…a[n]. ++ advances to the next index."));
 const code=(s,help=H.init,tag)=>add("    "+s,help,tag);
 let result=0;
 const pairFrame=(i,op,vars,extra={})=>emit("compare",vars,{active:[i-1,i],comparison:a[i-1]+" "+op+" "+a[i],truth:cmp(a[i-1],a[i],op),tag:"compare",i,...extra});
 const update=(i,vars,formula,extra={})=>emit("update",vars,{active:i>1?[i-1,i]:[i],formula,tag:"update",i,...extra});
 const finish=()=>{code("return 0;",h("Бағдарлама сәтті аяқталады.","Программа успешно завершается.","Finish the program successfully."));add("}",H.brace);emit("done",{answer:result},{result,tag:"output"});return {frames,lines,result};};
 if(t.kind==="pairs"||t.kind==="blocks"){
  let count=t.kind==="blocks"?1:0; const op=t.kind==="blocks"?"!=":t.op;
  code("int count = "+count+";",H.init,"init");code("for (int i = 2; i <= n; i++) {",H.loop);
  code("    if (a[i-1] "+op+" a[i])",H.cond,"compare");code("        count++;",h("Бір сәйкес жұп немесе жаңа блок табылды: санауышқа 1 қосамыз.","Найдена подходящая пара или новый блок: прибавляем 1 к счётчику.","A matching pair or a new block was found: add 1 to the counter."),"update");code("}",H.brace);code("cout << count;",H.output,"output");
  emit("init",{count});for(let i=2;i<=n;i++){const ok=op==="!="?a[i-1]!==a[i]:cmp(a[i-1],a[i],op);emit("compare",{count},{i,active:[i-1,i],comparison:a[i-1]+" "+op+" "+a[i],truth:ok,tag:"compare"});const old=count;if(ok)count++;update(i,{count},ok?"count: "+old+" + 1 = "+count:"count = "+count);}
  result=count;return finish();
 }
 if(["run","first","all","circle"].includes(t.kind)){
  const circular=t.kind==="circle",all=t.kind==="all",first=t.kind==="first",op=t.op||"<";
  let len=1,best=1,total=0,start=1,bestStart=1;
  code("int len = 1, best = 1"+(all?", total = 0":"")+(first?", start = 1, bestStart = 1":"")+";",H.init,"init");
  if(circular){
   code("for (int i = 1; i < 2*n; i++) {",h("Шеңбер шекарасынан өтетін бөліктерді де көру үшін екі айналым қараймыз.","Проходим два круга, чтобы увидеть участки через границу массива.","Scan twice to include runs crossing the array boundary."));
   code("    int p = (i-1)%n + 1, q = i%n + 1;",h("%n индексті 0…n−1 аралығына қайтарады; +1 оны 1…n етеді.","%n возвращает индекс в 0…n−1; +1 переводит его в 1…n.","%n wraps an index into 0…n−1; +1 converts it to 1…n."));
   code("    if (a[p] < a[q]) len++;",H.cond,"compare");
  }else{code("for (int i = 2; i <= n; i++) {",H.loop);code("    if (a[i-1] "+op+" a[i]) len++;",H.cond,"compare");}
  code("    else { len = 1;"+(first?" start = i;":"")+" }",H.reset);
  if(circular)code("    if (len > n) len = n;",h("Бір орынды екі рет алмау үшін ұзындық n-нен аспайды.","Ограничиваем длину числом n, чтобы не повторять позиции.","Cap the length at n to avoid reusing positions."));
  if(all)code("    total += len - 1;",t.idea,"update");
  else code("    if (len > best) { best = len;"+(first?" bestStart = start;":"")+" }",H.record,"update");
  code("}",H.brace);code("cout << "+(all?"total":first?'bestStart << " " << best':"best")+";",H.output,"output");
  emit("init",{len,best,...(all?{total}:{}),...(first?{start,bestStart}:{})});
  const end=circular?2*n:n;
  for(let i=2;i<=(circular?end:n);i++){
   const p=circular?(i-2)%n+1:i-1,q=circular?(i-1)%n+1:i,ok=cmp(a[p],a[q],op);
   emit("compare",{len,best,...(all?{total}:{}),...(first?{start,bestStart}:{})},{i:circular?i-1:i,active:[p,q],comparison:a[p]+" "+op+" "+a[q],truth:ok,tag:"compare"});
   const old=len;len=ok?len+1:1;if(!ok)start=i;if(circular&&len>n)len=n;
   if(len>best){best=len;bestStart=start;}if(all)total+=len-1;
   const sel=circular?Array.from({length:len},(_,k)=>(i-len+k)%n+1):range(i-len+1,i);
   update(q,{len,best,...(all?{total}:{}),...(first?{start,bestStart}:{})},all?"total += "+(len-1)+" → "+total:"len: "+old+" → "+len+"; best = "+best,{i:circular?i-1:i,selected:sel,active:[p,q]});
  }result=all?total:first?bestStart+" "+best:best;return finish();
 }
 if(t.kind==="order"){
  code("bool up = true, down = true;",H.init,"init");code("for (int i = 2; i <= n; i++) {",H.loop);code("    if (a[i-1] >= a[i]) up = false;",t.idea,"compare");code("    if (a[i-1] <= a[i]) down = false;",t.idea,"update");code("}",H.brace);code("if (up) cout << 1;",H.output,"output");code("else if (down) cout << -1;",H.output);code("else cout << 0;",H.output);
  let up=true,down=true;emit("init",{up,down});for(let i=2;i<=n;i++){pairFrame(i,"<",{up,down});if(a[i-1]>=a[i])up=false;if(a[i-1]<=a[i])down=false;update(i,{up,down},"up = "+up+"; down = "+down);}result=up?1:down?-1:0;return finish();
 }
 if(t.kind==="descents"){
  code("int count = 0;",H.init,"init");code("bool inDown = false;",H.init);code("for (int i = 2; i <= n; i++) {",H.loop);code("    if (a[i-1] > a[i]) {",H.cond,"compare");code("        if (!inDown) count++;",t.idea,"update");code("        inDown = true;",t.idea);code("    } else inDown = false;",t.idea);code("}",H.brace);code("cout << count;",H.output,"output");
  let count=0,inDown=false;emit("init",{count,inDown});for(let i=2;i<=n;i++){pairFrame(i,">",{count,inDown});const ok=a[i-1]>a[i],newRun=ok&&!inDown;if(newRun)count++;inDown=ok;update(i,{count,inDown},newRun?"count += 1 → "+count:"count = "+count);}result=count;return finish();
 }
 if(t.kind==="three"){
  code("int up=1, down=1, equal=1, bu=1, bd=1, be=1;",H.init,"init");code("for (int i=2; i<=n; i++) {",H.loop);code("    if (a[i-1]<a[i]) up++; else up=1;",H.cond,"compare");code("    if (a[i-1]>a[i]) down++; else down=1;",H.cond);code("    if (a[i-1]==a[i]) equal++; else equal=1;",H.cond);code("    if (up>bu) bu=up;",H.record,"update");code("    if (down>bd) bd=down;",H.record);code("    if (equal>be) be=equal;",H.record);code("}",H.brace);code('cout << bu << " " << bd << " " << be;',H.output,"output");
  let up=1,down=1,equal=1,bu=1,bd=1,be=1;emit("init",{up,down,equal,bu,bd,be});for(let i=2;i<=n;i++){emit("compare",{up,down,equal,bu,bd,be},{i,active:[i-1,i],comparison:a[i-1]+(a[i-1]<a[i]?" < ":a[i-1]>a[i]?" > ":" = ")+a[i],tag:"compare"});up=a[i-1]<a[i]?up+1:1;down=a[i-1]>a[i]?down+1:1;equal=a[i-1]===a[i]?equal+1:1;bu=Math.max(bu,up);bd=Math.max(bd,down);be=Math.max(be,equal);update(i,{up,down,equal,bu,bd,be},"bu = "+bu+"; bd = "+bd+"; be = "+be);}result=bu+" "+bd+" "+be;return finish();
 }
 if(t.kind==="window"){
  code("int left=1, last=1, best=1;",H.init,"init");code("for (int i=2; i<=n; i++) {",H.loop);code("    if (a[i-1]>=a[i]) {",H.cond,"compare");code("        left=last;",t.idea,"update");code("        last=i;",t.idea);code("    }",H.brace);code("    int len=i-left+1;",h("Екі шекара да кіреді: ұзындық оң−сол+1.","Обе границы включены: длина равна правый−левый+1.","Both endpoints are included: length is right−left+1."));code("    if (len>best) best=len;",H.record);code("}",H.brace);code("cout << best;",H.output,"output");
  let left=1,last=1,best=1;emit("init",{left,last,best});for(let i=2;i<=n;i++){emit("compare",{left,last,best},{i,active:[i-1,i],comparison:a[i-1]+" >= "+a[i],truth:a[i-1]>=a[i],tag:"compare"});if(a[i-1]>=a[i]){left=last;last=i;}const len=i-left+1;best=Math.max(best,len);update(i,{left,last,len,best},"len = "+i+" − "+left+" + 1 = "+len,{selected:range(left,i)});}result=best;return finish();
 }
 if(t.kind==="zigzag"){
  code("int len=1, best=1, previous=0;",H.init,"init");code("for (int i=2; i<=n; i++) {",H.loop);code("    int sign=0;",H.init);code("    if (a[i-1]<a[i]) sign=1;",H.cond,"compare");code("    if (a[i-1]>a[i]) sign=-1;",H.cond);code("    if (sign==0) len=1;",t.idea);code("    else if (sign==-previous) len++;",t.idea);code("    else len=2;",t.idea);code("    previous=sign;",h("Келесі жұп үшін ағымдағы белгіні сақтаймыз.","Запоминаем текущий знак для следующей пары.","Remember this sign for the next pair."),"update");code("    if (len>best) best=len;",H.record);code("}",H.brace);code("cout << best;",H.output,"output");
  let len=1,best=1,previous=0;emit("init",{len,best,previous});for(let i=2;i<=n;i++){const sign=Math.sign(a[i]-a[i-1]);emit("compare",{len,best,previous,sign},{i,active:[i-1,i],comparison:a[i-1]+(sign===1?" < ":sign===-1?" > ":" = ")+a[i],tag:"compare"});len=sign===0?1:sign===-previous?len+1:2;previous=sign;best=Math.max(best,len);update(i,{len,best,previous},"len = "+len+"; previous = "+previous,{selected:range(i-len+1,i)});}result=best;return finish();
 }
 if(["mountain","valley","mountains","delete"].includes(t.kind)){
  const valley=t.kind==="valley",del=t.kind==="delete",count=t.kind==="mountains";
  const leftOp=valley?">":"<",rightOp=(valley||del)?"<":">",L=Array(n+2).fill(1),R=Array(n+2).fill(1);
  code("int L[105], R[105];",h("Әр орынға солдан және оңға қарай бөлік ұзындығын сақтаймыз.","Для каждой позиции храним длины участков слева и справа.","Store a left and right run length for each position."));
  code("for (int i=1; i<=n; i++) L[i]=R[i]=1;",H.init,"init");
  code("for (int i=2; i<=n; i++) {",H.loop);code("    if (a[i-1] "+leftOp+" a[i]) L[i]=L[i-1]+1;",t.idea,"left");code("}",H.brace);
  code("for (int i=n-1; i>=1; i--) {",h("Оң жақтағы R[i+1] дайын болуы үшін оңнан солға жүреміз.","Идём справа налево, чтобы R[i+1] уже было вычислено.","Scan right to left so R[i+1] is already known."));
  code("    if (a[i] "+rightOp+" a[i+1]) R[i]=R[i+1]+1;",t.idea,"right");code("}",H.brace);
  code("int answer="+(del?"1":"0")+";",H.init);
  if(del){
   code("for (int i=1; i<=n; i++) if (L[i]>answer) answer=L[i];",h("Өшірмейтін нұсқаның ең ұзын өсуін сақтаймыз.","Сохраняем лучший рост без удаления.","Keep the best increasing run with no deletion."));
   code("for (int k=2; k<n; k++) {",h("Тек ішкі элементті өшіру жаңа бірігуді жасай алады. Шеткі элементті өшіру бұрынғы ең ұзын бөліктен жақсы нәтиже бермейді.","Только удаление внутреннего элемента может соединить два участка. Удаление края не улучшит лучший исходный участок.","Only an internal deletion can join two runs. Removing an endpoint cannot improve the best original run."));
   code("    if (a[k-1]<a[k+1]) {",t.idea,"compare");code("        int len=L[k-1]+R[k+1];",t.idea,"update");code("        if (len>answer) answer=len;",H.record);code("    }",H.brace);code("}",H.brace);
  }else{
   code("for (int i=1; i<=n; i++) {",h("Әр орынды ықтимал орта ретінде тексереміз.","Проверяем каждую позицию как возможную середину.","Check each position as a potential middle."));
   code("    if (L[i]>1 && R[i]>1) {",h("&& екі шартты бірге талап етеді: екі жақ та болуы тиіс.","&& требует выполнения обоих условий: нужны обе стороны.","&& requires both conditions: both sides must exist."),"compare");
   if(count)code("        answer+=(L[i]-1)*(R[i]-1);",t.idea,"update");
   else{code("        int len=L[i]+R[i]-1;",t.idea,"update");code("        if (len>answer) answer=len;",H.record);}
   code("    }",H.brace);code("}",H.brace);
  }code("cout << answer;",H.output,"output");
  emit("init",{answer:del?1:0},{aux:{L:L.slice(1,n+1),R:R.slice(1,n+1)}});
  for(let i=2;i<=n;i++){const ok=cmp(a[i-1],a[i],leftOp);emit("prepare",{i},{active:[i-1,i],comparison:a[i-1]+" "+leftOp+" "+a[i],truth:ok,tag:"left",aux:{L:L.slice(1,n+1),R:R.slice(1,n+1)}});if(ok)L[i]=L[i-1]+1;emit("prepare",{i,"L[i]":L[i]},{active:[i],formula:"L["+i+"] = "+L[i],tag:"left",aux:{L:L.slice(1,n+1),R:R.slice(1,n+1)}});}
  for(let i=n-1;i>=1;i--){const ok=cmp(a[i],a[i+1],rightOp);emit("prepare",{i},{active:[i,i+1],comparison:a[i]+" "+rightOp+" "+a[i+1],truth:ok,tag:"right",aux:{L:L.slice(1,n+1),R:R.slice(1,n+1)}});if(ok)R[i]=R[i+1]+1;emit("prepare",{i,"R[i]":R[i]},{active:[i],formula:"R["+i+"] = "+R[i],tag:"right",aux:{L:L.slice(1,n+1),R:R.slice(1,n+1)}});}
  let answer=del?Math.max(...L.slice(1,n+1)):0;const aux={L:L.slice(1,n+1),R:R.slice(1,n+1)};
  if(del){emit("candidate",{answer},{formula:"answer = "+answer,aux});for(let k=2;k<n;k++){const ok=a[k-1]<a[k+1];emit("compare",{k,answer},{active:[k-1,k+1],mark:[k],comparison:a[k-1]+" < "+a[k+1],truth:ok,aux,tag:"compare"});const len=ok?L[k-1]+R[k+1]:0;answer=Math.max(answer,len);emit("remove",{k,len,answer},{removed:k,selected:ok?range(k-L[k-1],k+R[k+1]).filter(x=>x!==k):[],formula:ok?"L["+(k-1)+"] + R["+(k+1)+"] = "+L[k-1]+" + "+R[k+1]+" = "+len:"0",aux,tag:"update"});}}
  else for(let i=1;i<=n;i++){const ok=L[i]>1&&R[i]>1;emit("candidate",{i,"L[i]":L[i],"R[i]":R[i],answer},{mark:[i],comparison:L[i]+" > 1 && "+R[i]+" > 1",truth:ok,aux,tag:"compare"});const len=ok?L[i]+R[i]-1:0,added=ok?(L[i]-1)*(R[i]-1):0;answer=count?answer+added:Math.max(answer,len);emit("update",{i,...(count?{added}:{len}),answer},{mark:[i],selected:ok?range(i-L[i]+1,i+R[i]-1):[],formula:count?"("+L[i]+" − 1) × ("+R[i]+" − 1) = "+added:L[i]+" + "+R[i]+" − 1 = "+(L[i]+R[i]-1)+(ok?"":"; 0"),aux,tag:"update"});}
  result=answer;return finish();
 }
 if(t.kind==="swap"){
  code("int answer=1;",H.init,"init");
  code("for (int k=0; k<n; k++) {",h("k=0 — алмастырмаймыз; k=1…n−1 — осы көрші жұпты тексереміз.","k=0 — без обмена; k=1…n−1 — проверка соответствующей пары.","k=0 checks no swap; k=1…n−1 checks each adjacent pair."));
  code("    if (k>0) {",H.cond);code("        int temp=a[k];",h("Сол мәнді temp қорабына сақтаймыз: ол жоғалмайды.","Сохраняем левое значение в temp, чтобы оно не потерялось.","Save the left value in temp so it is not lost."),"save");code("        a[k]=a[k+1];",h("Оң мәнді сол орынға көшіреміз.","Копируем правое значение в левую ячейку.","Copy the right value into the left position."),"move");code("        a[k+1]=temp;",h("Сақталған сол мәнді оң орынға қоямыз.","Помещаем сохранённое левое значение справа.","Put the saved left value into the right position."),"swap");code("    }",H.brace);
  code("    int len=1;",H.init);code("    for (int i=2; i<=n; i++) {",H.loop);code("        if (a[i-1]<a[i]) len++; else len=1;",t.idea,"compare");code("        if (len>answer) answer=len;",H.record,"update");code("    }",H.brace);
  code("    if (k>0) {",H.cond);code("        int temp=a[k];",h("Сол екі мәнді қайта алмастырамыз: келесі тәжірибе бастапқы массивпен басталады.","Повторно меняем те же значения: следующий опыт начнётся с исходного массива.","Swap the same two values again so the next trial starts from the original array."),"restore");code("        a[k]=a[k+1];",H.init);code("        a[k+1]=temp;",H.init);code("    }",H.brace);code("}",H.brace);code("cout << answer;",H.output,"output");
  let answer=1;emit("init",{answer});for(let k=0;k<n;k++){
   if(k){const temp=a[k];emit("swap",{k,temp,answer},{active:[k,k+1],swap:[k,k+1],formula:"temp = a["+k+"] = "+temp,tag:"save",swapStage:1});a[k]=a[k+1];emit("swap",{k,temp,answer},{active:[k,k+1],formula:"a["+k+"] = a["+(k+1)+"] = "+a[k],tag:"move"});a[k+1]=temp;emit("swap",{k,temp,answer},{active:[k,k+1],formula:"a["+(k+1)+"] = temp = "+temp,tag:"swap"});}
   else emit("nochange",{k,answer});
   let len=1;for(let i=2;i<=n;i++){pairFrame(i,"<",{k,len,answer});len=a[i-1]<a[i]?len+1:1;answer=Math.max(answer,len);update(i,{k,len,answer},"len = "+len+"; answer = "+answer,{selected:range(i-len+1,i)});}
   if(k){const temp=a[k];a[k]=a[k+1];a[k+1]=temp;emit("restore",{k,answer},{active:[k,k+1],tag:"restore"});}
  }result=answer;return finish();
 }
 throw Error("Unknown task");
}
if(typeof module!=="undefined") module.exports={solve};
