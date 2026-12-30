// One start and completion per game per page load. No answers or identifiers.
(() => {
  const allowed = new Set('five memory kana share pattern missing bridge map clock'.split(' '));
  const query = new URLSearchParams(location.search);
  if (location.hostname !== 'yuki-min.github.io' || navigator.webdriver ||
      ['staff','qa','test','preview'].some(k => query.has(k)) ||
      location.hash === '#test' || /^(test|qa|staff|internal)$/i.test(query.get('utm_source') || '')) return;
  try { if (localStorage.getItem('jb-print-operator-v1')==='yes') return; } catch { return; }
  const sent = new Set();
  window.jbGameEvent = (name, stage, event) => {
    if (!allowed.has(name) || !['start','finish'].includes(stage)) return;
    if (stage==='start' ? !event?.isTrusted : !sent.has(name+'-start')) return;
    const id=name+'-'+stage;
    if (sent.has(id)) return;
    sent.add(id);
    const frame=document.createElement('iframe');
    frame.hidden=true;
    frame.title='Game activity';
    frame.dataset.gameReceipt=id;
    frame.src='game-ok/'+id+'.html';
    document.body.append(frame);
    setTimeout(()=>frame.remove(),10000);
  };
})();
