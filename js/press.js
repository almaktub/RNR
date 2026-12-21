const singles=[["elvis-presley", "1954", "Elvis Presley", "elvis-presley", "That’s All Right", "DCP_g7X31nI", "Catch the quick guitar replies between vocal lines."], ["british-invasion", "1964", "The Beatles", "the-beatles", "I Want to Hold Your Hand", "XT4pwRi2JmY", "Clap along, then follow the two voices as they split apart."], ["dylan-goes-electric", "1965", "Bob Dylan", "bob-dylan", "Maggie’s Farm", "fgphPFNiVZw", "Listen for the electric guitar pushing back against the vocal."], ["hendrix", "1967", "The Jimi Hendrix Experience", "jimi-hendrix", "Wild Thing · Live at Monterey", "sqBuIi3DlLY", "Listen past the riff for the space Hendrix leaves the crowd."], ["led-zeppelin", "1971", "Led Zeppelin", "led-zeppelin", "When the Levee Breaks", "JM3fodiK9rY", "Hear how long the snare hangs in the room."], ["sex-pistols-punk", "1976", "Sex Pistols", "sex-pistols", "Anarchy in the U.K.", "q31WY0Aobro", "Count the beats under that opening laugh."], ["nirvana-grunge", "1991", "Nirvana", "nirvana", "Smells Like Teen Spirit", "hTWKbfoikeg", "Follow the bass through the quiet verse into the chorus."], ["strokes-garage-revival", "2001", "The Strokes", "the-strokes", "Last Nite", "TOypSnKFHrE", "Pick one guitar and follow it when the other comes in."], ["roots", "", "Sister Rosetta Tharpe", "sister-rosetta-tharpe", "Strange Things Happening Every Day", "UQSgyrAFCp4", "Listen for the bounce between piano and guitar."], ["heavy", "", "Black Sabbath", "black-sabbath", "Iron Man · Live", "7-thChxjcVw", "Listen for the voice doubling the guitar riff."], ["texture", "", "My Bloody Valentine", "my-bloody-valentine", "Only Shallow", "nwfCoKNI5hs", "Try to hold onto the vocal as the guitars swell."], ["80s", "", "Guns N’ Roses", "guns-n-roses", "Sweet Child O’ Mine", "1w7OgIMMRc4", "Keep humming the opening guitar figure when the bass enters."], ["10s", "", "Tame Impala", "tame-impala", "Let It Happen", "pFptt7Cargc", "Follow the pulse as the synths build up around it."]];
(()=>{
const $=q=>document.querySelector(q);
const menu=$('#menu');
function toggle(open){menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close ×':'Menu +';$('#links').classList.toggle('open',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').classList.contains('open')){toggle(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-nav'))toggle(false)});
if($('.deck')){
 const list=[...document.querySelectorAll('.selection')],disc=$('.plinth');
 let idx=6;
 const select=step=>{
  idx=(idx+step+list.length)%list.length;list.forEach((item,i)=>item.hidden=i!==idx);
  disc.style.setProperty('--spot',list[idx].style.getPropertyValue('--spot'));
  $('#stamp').textContent=singles[idx][1];$('#num').textContent='0'+(idx+1)+' / 08';
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches) $('.wax').animate([{transform:'translateY(-8%) rotate(-24deg)',opacity:.4},{transform:'none',opacity:1}],{duration:360,easing:'ease-out'});
 };
 $('#prev').onclick=()=>select(-1);$('#next').onclick=()=>select(1);
 $('#motion').hidden=false;
 $('#motion').onclick=e=>{const pause=disc.classList.toggle('still');e.target.textContent=pause?'Spin record':'Pause spin'};
 let x,y;
 disc.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 disc.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))select(dx<0?1:-1)},{passive:true});
}
if($('#profile-tools')){
 const item=singles.find(t=>t[3]===new URLSearchParams(location.search).get('slug'));
 if(item){
 const note=document.createElement('div');note.className='container needle';
 note.innerHTML='<aside class="single"><div class="pressing" aria-hidden="true"></div><div><h3>'+item[4]+'</h3><div class="cue">'+item[6]+'</div></div><a class="yt" href="https://www.youtube.com/watch?v='+item[5]+'" target="_blank" rel="noopener noreferrer">▶ &nbsp; Listen on YouTube ↗</a></aside>';
 $('.moment-hero').after(note);
 }
}
if($('#genre-list-toggle')&&matchMedia('(max-width:760px)').matches)$('#genre-list-toggle').click();
if($('#saved')&&$('#saved').checked){$('#links a[aria-current]')?.removeAttribute('aria-current');$('#links a:last-child').setAttribute('aria-current','page')}
})();
