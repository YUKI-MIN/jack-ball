(()=>{
const by=id=>document.getElementById(id), q=by('q'), feedback=by('feedback'), row=by('choices'), next=by('next');
const games=['five','memory','kana'], tabs=[...document.querySelectorAll('[data-game]')];
const sets=[[0,1,2],[0,3],[0,1,2,4],[2]], words=['ねこ','ほし','りんご','さかな'], pictures=['cat','star','apple','fish'];
const pic=i=>'<img src="think/'+pictures[i]+'.png" alt="'+pictures[i]+'">';
const card=i=>'<span class="card">'+pic(i)+words[i]+'</span>';
let game,step,hidden,seq,locked,back;
function start(g){
 game=g;step=0;hidden=false;seq=[0,1,3];back=[];
 tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.game===g)));show()
}
function dots(done){
 return '<div class="row">'+Array.from({length:5},(_,i)=>'<span class="dot '+(sets[step].includes(i)?'':done?'added':'empty')+'"></span>').join('')+'</div>'
}
function win(text){
 if(step===3)globalThis.jbGameEvent?.(game,'finish');
 locked=true;feedback.textContent='★ Nice work! やったね！ '+text;
 next.hidden=false;next.textContent=step===3?'Finish / おしまい':'Next / つぎへ';
}
function option(html,fn,cls='pick'){
 const b=document.createElement('button');b.className=cls;b.innerHTML=html;
 b.onclick=event=>{if(locked||b.disabled)return;
 if(step<4 && (cls==='pick'||cls==='card'))globalThis.jbGameEvent?.(game,'start',event);
 if(fn(b)){b.classList.add('right')}else{b.classList.add('wrong');feedback.textContent=game==='five'?'Count the empty boxes / あいている はこを かぞえよう':game==='memory'?'Look again / もういちど みよう':'Say it slowly / ゆっくり いってみよう'}};
 row.append(b)
}
function show(){
 globalThis.jbFollow?.('game');row.replaceChildren();next.hidden=true;feedback.textContent='';locked=false;
 by('progress').textContent=step===4?'★ ★ ★ ★':(step+1)+' / 4';
 if(step===4){
 q.innerHTML='<h2>Well done! / よくできたね！</h2><div class="row"><img src="think/jack.png" alt="Jack"></div>';
 option('Play next game / つぎの あそび',()=>{start(games[(games.indexOf(game)+1)%3]);return true},'go');globalThis.jbFollow?.('game',game,row);return
 }
 if(game==='five'){
 const n=sets[step].length;
 q.innerHTML='<h2>あと いくつで ５？</h2>How many more make five?'+dots(false);
 for(let k=1;k<=5;k++)option(String(k),()=>{
 if(n+k!==5)return false;
 q.innerHTML='<h2>'+n+' + '+k+' = 5</h2>'+dots(true);win('Five! / あわせて いつつ！');return true})
 }else if(game==='kana'){
 const word=words[step];
 q.innerHTML='<h2>さいしょの もじは？</h2>Which sound comes first?<div class="row">'+pic(step)+'<strong style="font-size:32px">□'+word.slice(1)+'</strong></div>';
 for(const l of ['ぬねめ','はまほ','りいこ','きさち'][step])option(l,()=>{
 if(l!==word[0])return false;
 q.innerHTML='<div class="row">'+pic(step)+'<strong style="font-size:38px">'+word+'</strong></div>';win(l+' → '+word+' · '+pictures[step]);return true})
 }else if(!hidden){
 q.innerHTML='<h2>じゅんばんを おぼえよう</h2>Remember the order.<div class="row">'+seq.map(card).join('')+'</div>';
 option('Hide / かくす',()=>{hidden=true;show();return true},'go')
 }else{
 q.innerHTML=step===0?'<h2>にばんめは どれ？</h2>Which came second?':'<h2>うしろから '+step+'ばんめは？</h2>Pick in reverse order.<div class="row">'+back.map(card).join('')+'</div>';
 for(const i of [3,0,1])option(card(i),()=>{
 if(i!==seq[step===0?1:3-step])return false;
 if(step>0)back.push(i);
 win(step===0?'★ ほし · Star':back.map(n=>words[n]).join(' → '));return true},'card');
 option('Peek / もういちど みる',()=>{hidden=false;show();return true},'')
 }
}
by('again').onclick=()=>start(game);
next.onclick=()=>{if(locked){step++;show()}};
tabs.forEach(t=>t.onclick=()=>start(t.dataset.game));
start(games.includes(location.hash.slice(1))?location.hash.slice(1):'five')
})();
