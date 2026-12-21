window.RockEdition=(()=>{
  let values=[];try{const v=JSON.parse(localStorage.getItem('rock-reel-shelf-v1')||'[]');if(Array.isArray(v))values=v.filter(x=>typeof x==='string')}catch{}
  const saved=new Set(values);
  function toggle(slug){if(saved.has(slug))saved.delete(slug);else saved.add(slug);try{localStorage.setItem('rock-reel-shelf-v1',JSON.stringify([...saved]))}catch{let note=document.getElementById('storage-note');if(!note){note=document.createElement('p');note.id='storage-note';note.className='note';note.setAttribute('role','status');document.querySelector('main').prepend(note)}note.textContent='Your browser could not save this shelf. It will last only until this page is closed or reloaded.'}}
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  return {saved,toggle,escape};
})();
document.querySelectorAll('.site-nav a.active').forEach(a=>a.setAttribute('aria-current','page'));if(document.getElementById('totalArtists'))document.getElementById('totalArtists').textContent=window.ARTISTS.length;
