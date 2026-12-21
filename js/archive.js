(() => {
  const $ = id => document.getElementById(id), view = document.querySelector('[data-view]').dataset.view;
  const eras = ['50s','60s','70s','80s','90s','00s','10s'];
  const routes = {
    roots: {title:'The foundations',text:'Start with the rhythmic drive and vocal delivery. These are selected starting points, not a complete list of rock’s originators.',tags:['rock-n-roll','gospel-rb','blues']},
    heavy: {title:'Follow the heavy riff',text:'Compare the weight of the guitar riff and the contrast between quieter passages and full-band impact.',tags:['hard-rock','heavy-metal','grunge']},
    texture: {title:'Guitars as atmosphere',text:'Listen for layered effects, sustained tones, and the way the voice sits inside the arrangement.',tags:['psychedelic-rock','shoegaze','dream-pop','post-rock']}
  };
  const params = new URLSearchParams(location.search);
  let route = params.get('route'), limit = 36, sort = 'name', direction = 1;
  const escape = RockEdition.escape;
  function option(el,value,label=value){const o=document.createElement('option');o.value=value;o.textContent=label;el.appendChild(o)}
  eras.forEach(e=>option($('era'),e,window.ERA_LABELS[e]));
  ['genre','country'].forEach(k=>[...new Set(ARTISTS.map(a=>a[k]))].sort().forEach(v=>option($(k),v)));
  $('query').value=params.get('q')||'';
  ['era','genre','country','type'].forEach(k=>$(k).value=params.get(k)||'');
  $('saved').checked=params.get('saved')==='1';
  function filtered(ignoreEra=false){return ARTISTS.filter(a=>{
    const q=$('query').value.trim().toLocaleLowerCase();
    return (!q || [a.name,a.genre,a.country,...a.albums,...(a.tags||[]),...(a.tags||[]).map(t=>t.replaceAll('-',' '))].join(' ').toLocaleLowerCase().includes(q)) &&
      ['era','genre','country','type'].every(k=>(ignoreEra&&k==='era')||!$(k).value||a[k]===$(k).value) &&
      (!$('saved').checked||RockEdition.saved.has(a.slug)) &&
      (!routes[route]||(a.tags||[]).some(t=>routes[route].tags.includes(t)));
  }).sort((a,b)=>direction*(sort==='era'?eras.indexOf(a.era)-eras.indexOf(b.era):String(a[sort]).replace(/^(The|A)\s+/i,'').localeCompare(String(b[sort]).replace(/^(The|A)\s+/i,''))))}
  function url(){const p=new URLSearchParams();if($('query').value)p.set('q',$('query').value);['era','genre','country','type'].forEach(k=>{if($(k).value)p.set(k,$(k).value)});if($('saved').checked)p.set('saved','1');if(routes[route])p.set('route',route);try{history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))}catch{}}
  const bars=$('counts');
if(bars) eras.forEach((era,i)=>{
 const button=document.createElement('button');
 button.innerHTML='<b></b><i aria-hidden="true"></i><span>'+ERA_LABELS[era].replace('2010s–Now','2010+')+'</span>';
 button.style.setProperty('--bar','var(--era-'+era+')');
 button.onclick=()=>{$('era').value=$('era').value===era?'':era;$('era').dispatchEvent(new Event('change'))};
 bars.append(button);
});
function updateCounts(){
 const set=filtered(true);
 const counts=eras.map(era=>set.filter(a=>a.era===era).length),peak=Math.max(1,...counts);
 [...bars.children].forEach((bar,i)=>{
 const era=eras[i],count=counts[i];
 bar.style.setProperty('--size',100*count/peak+'%');bar.querySelector('b').textContent=count;
 bar.setAttribute('aria-pressed',String($('era').value===era));
 bar.setAttribute('aria-label',ERA_LABELS[era]+', '+count+' matching artists');
 });
}

  function render(){const list=filtered();if(bars)updateCounts();$('result-count').textContent=`${list.length} of ${ARTISTS.length} artists${view==='artists'&&list.length>limit?` · showing ${Math.min(limit,list.length)}`:''}`;
    $('empty').hidden=!!list.length;$('surprise').disabled=!list.length;
    $('route-note').hidden=!routes[route];if(routes[route])$('route-note').textContent=routes[route].title+': '+routes[route].text;
    if(view==='artists'){
      $('results').innerHTML=list.slice(0,limit).map(a=>`<article class="record"><a class="record-link" href="artist.html?slug=${encodeURIComponent(a.slug)}"><div class="record-label"><span>${escape(ERA_LABELS[a.era])}</span><span>${a.type==='band'?'BAND':'SOLO'}</span></div><h2>${escape(a.name)}</h2><p>${escape(a.genre)} · ${escape(a.country)}</p><div class="first-record"><small>A RECORD TO EXPLORE</small>${escape(a.albums[0]||'Open the profile')}</div></a><button class="save" data-save="${escape(a.slug)}" aria-pressed="${RockEdition.saved.has(a.slug)}" aria-label="${RockEdition.saved.has(a.slug)?'Remove':'Save'} ${escape(a.name)}">${RockEdition.saved.has(a.slug)?'✓ On your shelf':'+ Save to shelf'}</button></article>`).join('');
      $('more').hidden=list.length<=limit;
    }else{
      $('results').innerHTML=list.map((a,i)=>`<tr><td>${i+1}</td><th scope="row"><a href="artist.html?slug=${encodeURIComponent(a.slug)}">${escape(a.name)}</a></th><td>${escape(a.genre)}</td><td>${escape(a.country)}</td><td>${escape(ERA_LABELS[a.era])}</td><td>${escape(a.active)}</td></tr>`).join('');
      document.querySelectorAll('th[data-column]').forEach(th=>th.setAttribute('aria-sort',th.dataset.column===sort?(direction===1?'ascending':'descending'):'none'));
    }url();
  }
  ['query','era','genre','country','type','saved'].forEach(k=>$(k).addEventListener(k==='query'?'input':'change',()=>{limit=36;render()}));
  $('reset').addEventListener('click',()=>{['query','era','genre','country','type'].forEach(k=>$(k).value='');$('saved').checked=false;route=null;limit=36;render()});
  $('surprise').addEventListener('click',()=>{const list=filtered();if(list.length)location.href='artist.html?slug='+encodeURIComponent(list[Math.floor(Math.random()*list.length)].slug)});
  if($('more'))$('more').addEventListener('click',()=>{limit+=36;render()});
  document.querySelectorAll('[data-sort]').forEach(b=>b.addEventListener('click',()=>{direction=sort===b.dataset.sort?-direction:1;sort=b.dataset.sort;render()}));
  $('results').addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;RockEdition.toggle(b.dataset.save);if($('saved').checked)render();else{const yes=RockEdition.saved.has(b.dataset.save);b.textContent=yes?'✓ On your shelf':'+ Save to shelf';b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',(yes?'Remove ':'Save ')+ARTISTS.find(a=>a.slug===b.dataset.save).name)}});
  render();
})();
