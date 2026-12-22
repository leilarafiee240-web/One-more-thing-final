const slides=[...document.querySelectorAll('.slide')];let current=0;const dots=document.getElementById('dots');const prev=document.getElementById('prevSlide');const next=document.getElementById('nextSlide');const progress=document.getElementById('progress');
slides.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',s.dataset.name);b.addEventListener('click',()=>show(i));dots.appendChild(b)});
function show(i){if(i<0||i>=slides.length)return;slides[current].classList.remove('active');current=i;slides[current].classList.add('active');slides[current].scrollTop=0;[...dots.children].forEach((d,j)=>d.classList.toggle('active',j===i));prev.disabled=i===0;next.disabled=i===slides.length-1;next.innerHTML=i===slides.length-1?'پایان':'بعدی <span>→</span>';progress.style.width=((i+1)/slides.length*100)+'%'}
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));document.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>show(current+1)));show(0);
// Free Fire gallery
const gameImage=document.getElementById('gameImage');document.querySelectorAll('.thumb').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.thumb').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');gameImage.style.opacity=0;setTimeout(()=>{gameImage.src=b.dataset.img;gameImage.style.opacity=1},160)}));
// Birthday moment: wish pause, 15-to-1 countdown, then the chibi boy leans forward and blows the PS candle.
let birthdayDone=false;
document.getElementById('startBirthday').addEventListener('click',()=>{
 if(birthdayDone)return; birthdayDone=true;
 const note=document.getElementById('birthdayNote'),wish=document.getElementById('wishText'),count=document.getElementById('countdown'),puff=document.getElementById('puff'),glow=document.getElementById('blowGlow'),scene=document.getElementById('cakeScene'),btn=document.getElementById('startBirthday');
 btn.disabled=true; btn.textContent='MAKE A WISH'; wish.textContent='چشماتو ببند و یه آرزو کن…'; note.textContent='چهار ثانیه فقط برای آرزوت…';
 setTimeout(()=>{
  let n=15; count.textContent=n; count.classList.add('show'); note.textContent='آرزوت رو نگه دار…';
  const timer=setInterval(()=>{n--; if(n>0){count.textContent=n;} else {
   clearInterval(timer); count.classList.remove('show'); note.textContent='حالا امیر شمع رو فوت می‌کنه…';
   scene.classList.add('lean-in'); scene.src='birthday_frame_2.webp';
   setTimeout(()=>{scene.src='birthday_frame_3.webp'; scene.classList.remove('lean-in'); scene.classList.add('blown-out'); puff.classList.remove('show'); void puff.offsetWidth; puff.classList.add('show'); glow.classList.add('show'); note.textContent='تولدت مبارک عمرم! ♡'; btn.textContent='WISH MADE'; document.querySelector('.after-birthday').classList.remove('hidden');},850);
  }},1000);
 },4000);
});
document.querySelector('.after-birthday').addEventListener('click',()=>show(current+1));
// Photo carousel, one image at a time.
const photoSet=[['couple_twilight.png','A MOMENT TO KEEP'],['couple_car.png','JUST US'],['chibi_hug.png','THE SOFTEST MOMENT'],['chibi_holding.png','YOU & ME'],['chibi_pouting.png','DON’T MAKE ME GRUMPY']];let photo=0;function renderPhoto(){const im=document.getElementById('photoImage');im.style.opacity=0;setTimeout(()=>{im.src=photoSet[photo][0];document.getElementById('photoCaption').textContent=photoSet[photo][1];document.getElementById('photoIndex').textContent=String(photo+1).padStart(2,'0')+' / 05';im.style.opacity=1},140)}document.getElementById('photoNext').addEventListener('click',()=>{photo=(photo+1)%photoSet.length;renderPhoto()});document.getElementById('photoPrev').addEventListener('click',()=>{photo=(photo+photoSet.length-1)%photoSet.length;renderPhoto()});
// The playful answer gate
const answers=[...document.querySelectorAll('.answers button')],feedback=document.getElementById('answerFeedback'),toLetter=document.getElementById('toLetter');answers.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.answer!=='3'){answers.forEach(a=>{if(a.dataset.answer!=='3')a.classList.add('shrunk')});feedback.textContent='نه نه… یه بار دیگه فکر کن :)';return}answers.forEach(a=>{a.disabled=true;if(a!==b)a.classList.add('shrunk')});feedback.textContent='می‌دونستم همینو انتخاب می‌کنی! ♡';toLetter.classList.remove('hidden')}));toLetter.addEventListener('click',()=>show(slides.findIndex(s=>s.dataset.name==='نامه')));
