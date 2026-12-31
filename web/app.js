const envelope=document.getElementById('envelope'), invitation=document.getElementById('invitation');
function reveal(){envelope.classList.add('opening');setTimeout(()=>{envelope.hidden=true;invitation.hidden=false;window.scrollTo(0,0);document.getElementById('top').setAttribute('tabindex','-1');document.getElementById('top').focus({preventScroll:true});},550);}
document.getElementById('open').addEventListener('click',reveal);
document.getElementById('close').addEventListener('click',()=>{invitation.hidden=true;envelope.hidden=false;envelope.classList.remove('opening');window.scrollTo(0,0);document.getElementById('open').focus({preventScroll:true});});
const calendar=document.getElementById('calendar');
for(const day of ['S','M','T','W','T','F','S']){const el=document.createElement('div');el.className='dow';el.textContent=day;calendar.append(el);}
for(let i=0;i<5;i++)calendar.append(document.createElement('div'));
for(let d=1;d<=31;d++){const el=document.createElement('div');el.textContent=d;if(d===30){el.className='special';el.setAttribute('aria-label','January 30, wedding day');}calendar.append(el);}
const date=new Date('2027-01-30T14:00:00+08:00');
function tick(){const remaining=Math.max(0,Math.floor((date-Date.now())/1000));const units=[Math.floor(remaining/86400),Math.floor(remaining/3600)%24,Math.floor(remaining/60)%60,remaining%60];['days','hours','minutes','seconds'].forEach((id,i)=>document.getElementById(id).textContent=String(units[i]).padStart(2,'0'));}
tick();setInterval(tick,1000);
document.getElementById('music').addEventListener('click',()=>{let n=document.getElementById('music-note');n.hidden=!n.hidden;});
const form=document.getElementById('rsvp-form'), status=document.getElementById('form-status'), submit=form.querySelector('button[type=submit]'), guestLabel=document.getElementById('guest-label'), guestCount=form.elements.guests;
form.addEventListener('change',()=>{const decline=form.elements.attending.value==='No';guestLabel.hidden=decline;guestCount.disabled=decline;});
form.addEventListener('submit',async e=>{e.preventDefault();submit.disabled=true;status.textContent='Sending your response…';try{const data=Object.fromEntries(new FormData(form));const r=await fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await r.json();if(!r.ok)throw new Error(result.error||'Unable to send your response.');status.textContent='Thank you! Your RSVP has been received.';form.reset();guestLabel.hidden=false;guestCount.disabled=false;}catch(e){status.textContent=e.message||'Unable to send your response. Please try again.';}finally{submit.disabled=false;}});
