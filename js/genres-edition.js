(() => {
  const panel=document.querySelector('.genre-panel');if(!panel)return;
  panel.setAttribute('role','region');panel.setAttribute('aria-label','Selected genre');panel.hidden=true;
  const nodes=[...document.querySelectorAll('.genre-node')];
  const bar=document.createElement('div');bar.className='container genre-picker';
  bar.innerHTML='<label for="genre-picker">Jump to a genre</label><select id="genre-picker"><option value="">Choose a sound…</option></select><button id="genre-list-toggle" aria-pressed="false">Use compact list</button><p class="micro">Use the list on a small screen, or explore the connections on the map.</p>';
  document.querySelector('.tree-wrap').before(bar);
  const select=document.getElementById('genre-picker');nodes.slice().sort((a,b)=>a.textContent.localeCompare(b.textContent)).forEach(n=>{const o=document.createElement('option');o.value=n.id;o.textContent=n.textContent;select.append(o)});
  let last=null;
  nodes.forEach(n=>{n.tabIndex=0;n.setAttribute('role','button');n.setAttribute('aria-expanded','false');n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();n.click()}});n.addEventListener('click',()=>{last=n;select.value=n.id;nodes.forEach(x=>x.setAttribute('aria-expanded',String(x===n)));panel.hidden=false;try{history.replaceState(null,'','#'+n.id)}catch{};panel.tabIndex=-1;panel.focus({preventScroll:true});let link=panel.querySelector('.genre-browse');if(!link){link=document.createElement('a');link.className='genre-browse btn';panel.append(link)}link.href='artists.html?q='+encodeURIComponent(n.id.replaceAll('-',' '));link.textContent='Find artists in this sound →'})});
  select.addEventListener('change',()=>{if(select.value)document.getElementById(select.value).click()});
  function close(){panel.classList.remove('open');panel.hidden=true;nodes.forEach(n=>n.setAttribute('aria-expanded','false'));if(last)last.focus({preventScroll:true})}
  panel.querySelector('.close-btn')?.addEventListener('click',close);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open'))close()});
  document.getElementById('genre-list-toggle').addEventListener('click',function(){const yes=document.querySelector('.tree-wrap').classList.toggle('compact');this.setAttribute('aria-pressed',yes);this.textContent=yes?'Use connection map':'Use compact list';window.dispatchEvent(new Event('resize'))});
})();
