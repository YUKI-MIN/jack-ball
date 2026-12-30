(()=>{
const el=id=>document.getElementById(id),task=el('task'),choices=el('choices'),msg=el('feedback'),next=el('next'),tabs=[...document.querySelectorAll('[data-id]')];
const pic=x=>'<img src="think/'+x+'.png" alt="'+x+'">', row=x=>'<div class="row">'+x+'</div>';
const counts=[1,3,1,3,1,3],path=['↑','↑','→','→','↓','→'],cells=[8,4,0,1,2,6,7];
let g,r,done,apples,move,covered;
function start(i){g=i;r=0;reset();tabs.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)))}
function reset(){apples=[0,0];move=0;covered=false;render()}
function choice(label,fn,css='pick'){
 const b=document.createElement('button');b.className=css;b.innerHTML=label;
 b.onclick=event=>{if(!done){if(css!=='go')globalThis.jbGameEvent?.(["share","pattern","missing","bridge","map","clock"][g],'start',event);fn(b)}};choices.append(b)
}
function win(text){
 if(r+1===counts[g])globalThis.jbGameEvent?.(["share","pattern","missing","bridge","map","clock"][g],'finish');
 if(r+1===counts[g])globalThis.jbFollow?.('game',['share','pattern','missing','bridge','map','clock'][g],next);done=true;msg.textContent='★ Nice work! やったね！ '+text;next.hidden=false;
 next.textContent=r+1<counts[g]?'Next / つぎへ':g===5?'Play again / はじめから':'Next game / つぎの あそび'
}
function ask(items,answer,yes,no,format=x=>x,css='pick'){
 items.forEach(x=>choice(format(x),b=>{if(x===answer){b.className+=' right';win(yes)}else{b.disabled=true;b.className+=' wrong';msg.textContent=no}},css))
}
function prompt(j,e,x){task.innerHTML='<h2 lang="ja">'+j+'</h2>'+e+row(x)}
function render(){
 globalThis.jbFollow?.('game');done=false;choices.replaceChildren();msg.textContent='';next.hidden=true;
 el('progress').textContent=(g+1)+' / 6  '+(counts[g]>1?' · '+(r+1)+' / '+counts[g]:'');
 if(g===0){
 const left=6-apples[0]-apples[1];
 prompt('りんごを おなじ かずに しよう','Tap a cat to give it an apple.','<strong>🍎 × '+left+'</strong>');
 apples.forEach((n,i)=>choice(pic('cat')+(i?'B':'A')+' · '+n+'<small>'+'🍎'.repeat(n)+'</small>',()=>{if(left){apples[i]++;render()}},'card'));
 if(!left){
 if(apples[0]===3)win('3 + 3 = 6 · ３こずつ！');
 else{msg.textContent='Move one apple / おおい ほうから ひとつ わたそう';choice('⇄ Move one / ひとつ わたす',()=>{let a=Number(apples[1]>apples[0]);apples[a]--;apples[1-a]++;render()},'go')}
 }
 }else if(g===1){
 let s=['★ ○ ★ ○ □','○ ○ △ ○ □','△ ★ ○ □ ★'][r],a=['★','○','△'][r];
 prompt('しかくに はいるのは？','Fill the gap.','<strong>'+s+'</strong>');
 ask(['○','△','★'],a,s.replace('□',a),'Look for a repeat / くりかえしを さがそう')
 }else if(g===2){
 const pics=covered?['cat','star','apple']:['star','fish','apple','cat'];
 prompt(covered?'なにが きえた？':'よっつの えを おぼえよう',covered?'Which picture disappeared?':'Remember the four pictures.',pics.map(pic).join(''));
 if(covered)ask(['apple','fish','cat','star'],'fish','Fish / さかな','Try again / もういちど',pic,'card');
 choice(covered?'Peek / みなおす':'Hide / かくす',()=>{covered=!covered;render()},'go')
 }else if(g===3){
 const [s,a,h]=[['ね□ → □ま','こ','cat → spinning top'],['ほ□ → □ま','し','star → island'],['さか□ → □す','な','fish → eggplant']][r];
 prompt('おなじ もじで つなごう',h,pic(['cat','star','fish'][r])+'<strong>'+s+'</strong>');
 ask(['し','な','こ'],a,s.replaceAll('□',a),'Say the picture name / えの なまえを いおう')
 }else if(g===4){
 const icons={8:'cat',1:'fish',7:'star',11:'apple'};
 const grid=Array.from({length:12},(_,i)=>'<span class="'+(i===cells[move]?'here':cells.slice(0,move).includes(i)?'trail':'')+'">'+(icons[i]?pic(icons[i]):'')+'</span>').join('');
 prompt('ねこから すすもう','Tap the arrows in order.','<strong>'+path.map((a,i)=>i===move?'['+a+']':a).join(' ')+'</strong><div class="grid">'+grid+'</div>');
 if(move===6)win('Star / ほしに ついた！');
 else ['←','↑','↓','→'].forEach(a=>choice(a,()=>{if(a===path[move]){move++;render()}else msg.textContent='Look inside [ ] / かっこの なかを みよう'}))
 }else{
 const [jp,en,h,list]=[['おひる','Lunch',12,[1,12,2]],['あそぶ','Play',3,[3,6,9]],['ねる','Bedtime',8,[10,7,8]]][r];
 prompt(jp+' は '+h+'じ',en+' · Pick the clock.','<strong>'+h+':00</strong>');
 ask(list,h,h+':00 · '+jp,'Find the short hand / みじかい はりを みよう',n=>'<img src="little/'+n+'.png" alt="'+n+' o’clock">','card')
 }
}
next.onclick=()=>{if(!done)return;if(++r===counts[g])start((g+1)%6);else reset()};
el('again').onclick=()=>start(g);tabs.forEach((t,i)=>t.onclick=()=>start(i));start(Math.max(0,["share","pattern","missing","bridge","map","clock"].indexOf(typeof location==="undefined"?"":location.hash.slice(1))))
})();
