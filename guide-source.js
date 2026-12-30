(()=>{
  const q=new URLSearchParams(location.search);
  const qa=q.get('qa')==='guide-check';
  const src=q.get('utm_source');
  if(location.hostname!=='yuki-min.github.io'||location.pathname!=='/jack-ball/families.html'||
    (!qa&&(navigator.webdriver||q.has('qa')))||location.hash==='#test'||['test','preview','staff'].some(k=>q.has(k))||
    q.get('utm_campaign')!=='guide8'||q.get('utm_medium')!=='social'||
    !((src==='instagram'&&q.get('utm_content')==='bio')||
      (src==='facebook'&&q.get('utm_content')==='post')))return;
  const emit=id=>{
    try{
      if(!qa&&localStorage.getItem('jb-print-operator-v1')==='yes')return;
      const f=document.createElement('iframe');
      f.hidden=true; f.title='Guide count';f.dataset.gameReceipt=id;
      f.src=(qa?'guide-qa/':'guide-ok/')+src+'/'+id+'.html';
      document.body.append(f);setTimeout(()=>f.remove(),10000);
    }catch{}
  };
  globalThis.jbGuideCount=id=>{
    if(/^(?:pdf-(?:five|tracks|pattern|map|memory|arrows|shadows|share)-(?:Letter|A4)|(?:guide|pdf)-(?:channel|watch))$/.test(id))emit(id);
  };
  if(qa)globalThis.jbGuideTest=true;
  emit('visit');
})();
