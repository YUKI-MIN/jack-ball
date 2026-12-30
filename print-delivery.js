(() => {
  const root = new URL('/jack-ball/', location.origin);
  const key = 'jb-print-operator-v1';
  const query = new URLSearchParams(location.search);
  let internal = location.hostname !== 'yuki-min.github.io' || navigator.webdriver ||
    ['test','qa','preview','staff'].some(k=>query.has(k)) || location.hash==='#test' ||
    /^(test|qa|staff|internal)$/i.test(query.get('utm_source') || '');
  try {
    if (query.get('staff')==='1') localStorage.setItem(key,'yes');
    internal ||= localStorage.getItem(key)==='yes';
  } catch { /* URL exclusion still works. */ }
  const sent=new Set(), busy=new Set();
  const links=[...document.links].filter(a=>a.href.startsWith(new URL('print-pdf/',root).href)||a.href.startsWith('https://github.com/YUKI-MIN/jack-ball/releases/download/printables-v1/'));
  if (!links.length) return;
  const note=document.createElement('div');
  note.setAttribute('role','status');
  note.style.cssText='font:600 15px/1.6 system-ui;color:#065749;background:white;border-radius:10px;text-align:center';
  links.at(-1).after(note);
  const prefix='';
  note.textContent=prefix;
  for (const a of links) {
    const file=a.href.split('/').pop();
    const match=/^(JackBall-Color|Watch-Color|tracks|shadows|boxes|shapes|arrows|kitten-maze|fish-pattern|five|memory|kana|share|pattern|missing|bridge|map|clock)-(A4|Letter)\.pdf$/.exec(file);
    if (!match) continue;
    const fallback=a.href;
    a.href=new URL('print-pdf/'+file,root);
    a.download=file;
    a.addEventListener('click',async e=>{
      if (e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0) return;
      e.preventDefault();
      if(busy.has(file))return;
      globalThis.jbFollow?.('pdf');busy.add(file);a.after(note);
      note.textContent=prefix+'Getting PDF… / よみこみちゅう';
      try {
        const res=await fetch(a.href,{credentials:'omit',signal:AbortSignal.timeout(20000)});
        if(res.status!==200) throw Error();
        const blob=await res.blob();
        if(blob.size<1000||await blob.slice(0,5).text()!=='%PDF-'||!(await blob.slice(-1024).text()).includes('%%EOF'))throw Error();
        const save=document.createElement('a');
        save.href=URL.createObjectURL(blob);save.download=file;
        document.body.append(save);save.click();save.remove();
        setTimeout(()=>URL.revokeObjectURL(save.href),60000);
        note.textContent=prefix+'PDF ready / PDFを よみこみました';
        globalThis.jbFollow?.('pdf',match[1],note);const probe=query.get('qa')==='receipt' && file==='kitten-maze-A4.pdf';
        if(globalThis.jbGuideTest&&e.isTrusted&&!sent.has(file)){sent.add(file);globalThis.jbGuideCount('pdf-'+file.slice(0,-4))}
        if((!internal || probe) && e.isTrusted && !sent.has(file)) {
          sent.add(file);
          if(!probe)globalThis.jbGuideCount?.('pdf-'+file.slice(0,-4));
          const frame=document.createElement('iframe');
          frame.title='PDF · '+match[2];frame.dataset.printReceipt=file;
          frame.style.cssText='border:none;width:100%;height:32px;display:block';
          frame.src=new URL((probe?'print-qa/':'print-ok/')+file.replace('.pdf','.html'),root);
          note.append(frame);
          setTimeout(()=>frame.remove(),10000);
        }
      }catch{
        const retry=document.createElement('a');retry.href=fallback;
        retry.textContent='Open PDF directly / PDFをひらく';
        note.textContent=prefix;note.append(retry);
      }finally{busy.delete(file)}
    });
  }
})();
