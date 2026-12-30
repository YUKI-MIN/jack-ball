(()=>{
 const base=new URL('.',document.currentScript.src), channel='https://www.youtube.com/@JackBallStories';
 const movies=[
 ['9zYEjTLt_1w','Jack & the kitten','ジャックと こねこ'],
 ['LQLUCyLTxiA','The giraffe quiz','きりんの クイズ'],
 ['3pW3adBGZUg','Paper Airplane','かみひこうき'],
 ['txTdyADXAs4','Wet Paint','ペンキぬりたて']];
 const picks={five:0,memory:2,kana:0,share:0,pattern:3,missing:0,bridge:1,map:2,clock:2,tracks:1,shadows:1,arrows:2,shapes:3,'Watch-Color':0,'JackBall-Color':3};
 const style=document.createElement('style');
 style.textContent=`
 .jbFollow{display:block;box-sizing:border-box;max-width:560px;width:100%;margin:16px auto;padding:18px;background:#fff6dd;border:1px solid #eedda9;border-radius:20px;color:#132b40;font:15px/1.5 system-ui;text-align:left;white-space:normal}
 .jbFollow .jhead{display:flex;align-items:center;gap:14px;margin-bottom:12px}
 .jbFollow .jhead img{width:68px;height:68px;object-fit:contain;margin:0;border:0;background:none;box-shadow:none}
 .jbFollow b{font:800 21px/1.2 system-ui;color:#112944}
 .jbFollow small{display:block;font:700 12px/1.5 system-ui;color:#236454;letter-spacing:.4px}
 .jbFollow a.jbtn{display:block;width:auto;max-width:none;padding:12px 14px;margin:8px 0;background:#07594d;color:white;border:0;border-radius:14px;font:700 16px/1.45 system-ui;text-align:center;text-decoration:none}
 .jbFollow a.jbtn.jsub{background:none;color:#16433f;text-decoration:underline;font-size:14px;padding:6px 0;margin:0}
 .jbFollow details{background:transparent;border:0;border-top:1px solid #dcc88e;padding:9px 0 0;margin:0}
 .jbFollow .jlabel{font:bold 14px/1.6 system-ui;color:#16433f;text-align:center;cursor:pointer}
 @media print{.jbFollow{display:none!important}}`;
 document.head.append(style);
 function track(id,e){
   if(!e.isTrusted||location.hostname!=='yuki-min.github.io'||! /^(game|pdf|club|guide|home)-(watch|channel)$/.test(id))return;
   if(globalThis.jbGuideTest){e.preventDefault();globalThis.jbGuideCount(id);return}
   const probe=location.search==='?qa=yt-receipt';
   const p=new URLSearchParams(location.search);
   if(!probe){
   if(navigator.webdriver)return;
   if(['staff','test','preview','qa'].some(k=>p.has(k))||location.hash==='#test'||/^(test|qa|staff|internal)$/i.test(p.get('utm_source')||''))return;
   try{if(localStorage.getItem('jb-print-operator-v1')==='yes')return}catch{return}
   }
   if(!probe)globalThis.jbGuideCount?.(id);
   const frame=document.createElement('iframe');frame.hidden=true;frame.title='Link count';frame.dataset.gameReceipt=id;
   frame.src=new URL((probe?'yt-qa/':'yt-ok/')+id+'.html',base);document.body.append(frame);setTimeout(()=>frame.remove(),10000)
 }
 document.addEventListener('click',e=>{const a=e.target.closest('a[data-jbclick]');if(a){track(a.dataset.jbclick,e);if(location.search==='?qa=yt-receipt')e.preventDefault()}},true);
 globalThis.jbFollow=(source,key,anchor)=>{
  document.getElementById('jb-'+source)?.remove();
  if(!anchor)return;
  const pdf=source==='pdf', [id,en,jp]=movies[source==='club'?[1,1,3,2,0,1,1,2][key]:picks[key]??0];
  const box=document.createElement('div');box.className='jbFollow';box.id='jb-'+source;
  box.innerHTML=`<div class="jhead"><img alt="" src="${new URL('think/jack.png',base)}"><div><small>${pdf?'JACK BALL　/　PDF':'★ ★ ★　JACK BALL'}</small><b>${pdf?'Ready to print!':'You did it!'}</b><br>${pdf?'プリントの じゅんびが できたよ':'よくできたね！'}</div></div>
   <details><summary class="jlabel">YouTube · For grown-ups / おうちの方へ</summary>
   <a class="jbtn" target="_blank" rel="noopener noreferrer" data-jbclick="${source}-watch" href="https://www.youtube.com/shorts/${id}">▶　${en} · ${jp} ↗</a>
   <a class="jbtn jsub" target="_blank" rel="noopener noreferrer" data-jbclick="${source}-channel" href="${channel}">Subscribe on YouTube · チャンネル登録 ↗</a></details>`;
  if(pdf)box.querySelector('details').open=true;
  anchor.after(box)
 };
})();
