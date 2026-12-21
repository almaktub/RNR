(() => {
  const a=ARTISTS.find(a=>a.slug===new URLSearchParams(location.search).get('slug'));
  if(!a)return;
  const e=RockEdition.escape, root=document.getElementById('profile-tools');
  if(!root)return;
  const related=ARTISTS.filter(b=>b.slug!==a.slug).map(b=>({b,score:(b.tags||[]).filter(t=>(a.tags||[]).includes(t)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,4);
  root.innerHTML=`<section class="listening-tools"><div class="section-line"><h2>Keep exploring.</h2><button id="profile-save" aria-pressed="false"></button></div><p>Choose a recording from the original selection. Listening links open an external search; nothing plays automatically.</p><div class="album-links">${a.albums.map(al=>`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(a.name+' '+al)}" target="_blank" rel="noopener noreferrer">${e(al)} ↗</a>`).join('')}</div><h3>Nearby on the shelf</h3><p class="micro">Connected by shared genre tags, not a claim of direct influence.</p><div class="related">${related.map(({b})=>`<a href="artist.html?slug=${encodeURIComponent(b.slug)}">${e(b.name)} <small>${e(b.genre)}</small></a>`).join('')||'Explore the full artist collection for another starting point.'}</div><p class="micro">Activity dates and catalog highlights are inherited information. <a href="sources.html">Read the editorial scope and verified corrections.</a></p></section>`;
  const button=document.getElementById('profile-save');function update(){const yes=RockEdition.saved.has(a.slug);button.textContent=yes?'✓ On your listening shelf':'+ Save to listening shelf';button.setAttribute('aria-pressed',yes)}button.addEventListener('click',()=>{RockEdition.toggle(a.slug);update()});update();
})();
