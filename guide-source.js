(()=>{
  const q=new URLSearchParams(location.search);
  const src=q.get('utm_source');
  if(location.hostname!=='yuki-min.github.io'||location.pathname!=='/jack-ball/families.html'||
    navigator.webdriver||location.hash==='#test'||['qa','test','preview','staff'].some(k=>q.has(k))||
    q.get('utm_campaign')!=='guide8'||q.get('utm_medium')!=='social'||
    !((src==='instagram'&&q.get('utm_content')==='bio')||
      (src==='facebook'&&q.get('utm_content')==='post')))return;
  const emit=id=>{
    try{
      if(localStorage.getItem('jb-print-operator-v1')==='yes')return;
      const f=document.createElement('iframe');
      f.hidden=true; f.title='Guide count';f.dataset.gameReceipt=id;
      f.src='guide-ok/'+src+'/'+id+'.html';
      document.body.append(f);setTimeout(()=>f.remove(),10000);
    }catch{}
  };
  globalThis.jbGuideCount=id=>{
    if(/^(?:pdf-(?:five|tracks|pattern|map|memory|arrows|shadows|share)-(?:Letter|A4)|(?:guide|pdf)-(?:channel|watch))$/.test(id))emit(id);
  };
  emit('visit');
})();
