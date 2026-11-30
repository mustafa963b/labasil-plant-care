'use strict';
/* Photograph-led plant showcase inspired by the supplied motion reference.
   Uses original store photos and the reviewed PLANTS records; no synthetic care data. */
function showcaseDeck(plants,saved){
  const ids=['monstera','zz','peace','snake'];
  const featured=ids.map(id=>plants.find(p=>p.id===id&&p.image)).filter(Boolean);
  if(featured.length<4){const extra=plants.find(p=>p.image&&!featured.includes(p));if(extra)featured.push(extra);}
  const stored=plants.find(p=>p.id===saved&&p.image);
  if(stored&&!featured.includes(stored))featured.unshift(stored);
  return featured;
}
function showcaseStep(index,step,length){return ((index+step)%length+length)%length;}
(function initPlantShowcase(){
  const hero=document.querySelector('.garden-hero');if(!hero)return;
  const deck=showcaseDeck(PLANTS,memory.get('lb-care-saved'));if(!deck.length)return;
  let index=Math.max(0,deck.findIndex(p=>p.id===memory.get('lb-care-saved'))),generation=0,zoom=false,drag=null,suppressClick=false,tiltFrame=0,activeAnimations=[];
  const photo=p=>p.id==='monstera'?HERO_PHOTO:MEDIA.replace('w=500,q=82','w=900,q=88')+p.image;
  const thumb=p=>MEDIA.replace('w=500,q=82','w=120,q=75')+p.image;
  hero.className='garden-hero plant-showcase';
  hero.setAttribute('aria-label','استكشف نباتات لابيزل');
  hero.innerHTML='<div class="showcase-copy"><p class="eyebrow">نباتات لابيزل · دليل العناية</p><h1 id="showcase-name"></h1><p class="showcase-latin" id="showcase-latin" lang="en"></p><p class="showcase-place" id="showcase-place"></p><a class="button" id="showcase-care">دليل العناية بهذه النبتة</a><a class="showcase-all" href="#plants">عرض جميع النباتات</a></div><div class="showcase-visual"><button type="button" class="showcase-stage" id="showcase-stage" aria-label="تكبير صورة النبتة" aria-pressed="false"><span class="showcase-image-layer"><img id="showcase-image" width="700" height="700" alt="" fetchpriority="high" draggable="false"></span><span class="showcase-zoom-label">تكبير الصورة</span></button><p class="showcase-gesture">اسحب لتغيير النبتة، أو اختر من الصور أدناه</p></div><aside class="showcase-notes" aria-label="ملخص العناية"><a class="showcase-saved" id="showcase-saved" hidden></a><span class="showcase-note-label">احتياجاتها الأساسية</span><div><span class="showcase-topic">'+gardenIcon('sun')+' الإضاءة</span><p id="showcase-light"></p></div><div><span class="showcase-topic">'+gardenIcon('drop')+' الري</span><p id="showcase-water"></p></div><p class="showcase-context">تختلف العناية حسب النوع وطريقة الزراعة. التفاصيل في بطاقة النبتة.</p></aside><div class="showcase-selector"><div class="showcase-controls"><button type="button" id="showcase-prev" aria-label="النبتة السابقة">السابقة</button><span id="showcase-position" aria-hidden="true"></span><button type="button" id="showcase-next" aria-label="النبتة التالية">التالية</button></div><div class="showcase-thumbs" role="group" aria-label="اختيار النبتة">'+deck.map((p,i)=>'<button type="button" data-showcase="'+i+'" aria-pressed="false"><img src="'+esc(thumb(p))+'" alt="" width="64" height="72" loading="lazy"><span>'+esc(p.name)+'</span></button>').join('')+'</div></div><p class="showcase-announcement" id="showcase-announcement" role="status" aria-live="polite"></p>';
  const image=hero.querySelector('#showcase-image'),layer=hero.querySelector('.showcase-image-layer'),stage=hero.querySelector('#showcase-stage');
  function paintSavedLink(){const p=PLANTS.find(p=>p.id===memory.get('lb-care-saved')),a=hero.querySelector('#showcase-saved');a.hidden=!p;if(p){a.href='#plant/'+p.id;a.textContent='نبتتك المحفوظة: '+nameFor(p);}}
  function resetTilt(){cancelAnimationFrame(tiltFrame);layer.style.transform='';}
  function resetZoom(){zoom=false;stage.classList.remove('is-zoomed');stage.setAttribute('aria-pressed','false');stage.setAttribute('aria-label','تكبير صورة النبتة');stage.querySelector('.showcase-zoom-label').textContent='تكبير الصورة';resetTilt();}
  function paint(p,announce){
    hero.querySelector('#showcase-name').textContent=p.name;
    hero.querySelector('#showcase-latin').textContent=p.latin;
    hero.querySelector('#showcase-place').textContent=p.place;
    hero.querySelector('#showcase-light').textContent=p.light;
    hero.querySelector('#showcase-water').textContent=p.water;
    hero.querySelector('#showcase-care').href='#plant/'+p.id;
    hero.querySelector('#showcase-position').textContent=(index+1)+' / '+deck.length;
    hero.querySelectorAll('[data-showcase]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.showcase)===index)));
    if(announce)hero.querySelector('#showcase-announcement').textContent=p.name+' — لعرض التعليمات، افتح دليل العناية.';
  }
  function stopAnimations(){activeAnimations.forEach(a=>a.cancel());activeAnimations=[];hero.querySelectorAll('.showcase-outgoing').forEach(el=>el.remove());}
  function show(next,animate=true,direction=1){
    const nextIndex=showcaseStep(next,0,deck.length);if(nextIndex===index&&image.getAttribute('src'))return;
    generation++;const ticket=generation,p=deck[nextIndex];
    stopAnimations();resetZoom();
    const moving=animate&&gardenMotion()&&typeof image.animate==='function';
    let old;if(moving&&image.complete&&image.naturalWidth){old=image.cloneNode();old.removeAttribute('id');old.className='showcase-outgoing';old.alt='';old.setAttribute('aria-hidden','true');layer.append(old);}
    index=nextIndex;image.src=photo(p);image.alt=p.name+' — صورة من لابيزل';paint(p,animate);
    if(moving){
      const leave=old?.animate([{opacity:1,transform:'perspective(1000px) translateX(0) translateY(0) scale(1) rotateY(0)'},{opacity:0,transform:'perspective(1000px) translateX('+(-direction*19)+'%) translateY(15%) scale(.6) rotateY('+(-direction*16)+'deg)'}],{duration:490,easing:'cubic-bezier(.4,0,.4,1)',fill:'forwards'});
      if(leave){activeAnimations.push(leave);leave.finished.catch(()=>{}).finally(()=>old.remove());}
      const enter=image.animate([{opacity:0,transform:'perspective(1000px) translateX('+(direction*22)+'%) translateY(13%) scale(.64) rotateY('+(direction*14)+'deg)'},{opacity:1,transform:'perspective(1000px) translateX(0) translateY(0) scale(1) rotateY(0)'}],{duration:680,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
      activeAnimations.push(enter);enter.finished.catch(()=>{}).then(()=>{if(ticket===generation)image.style.opacity='';});
    }
  }
  hero.querySelectorAll('[data-showcase]').forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.showcase);show(n,true,n>index?1:-1);}));
  hero.querySelector('#showcase-prev').addEventListener('click',()=>show(index-1,true,-1));
  hero.querySelector('#showcase-next').addEventListener('click',()=>show(index+1,true,1));
  hero.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;if(e.target.closest('a'))return;e.preventDefault();if(e.key==='Home')show(0);else if(e.key==='End')show(deck.length-1);else show(index+(e.key==='ArrowLeft'?1:-1),true,e.key==='ArrowLeft'?1:-1);});
  stage.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};suppressClick=false;try{stage.setPointerCapture(e.pointerId);}catch{}});
  stage.addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.4){suppressClick=true;show(index+(dx<0?1:-1),true,dx<0?1:-1);}});
  stage.addEventListener('pointercancel',()=>{drag=null;resetTilt();});
  stage.addEventListener('click',()=>{if(suppressClick){suppressClick=false;return;}zoom=!zoom;stage.classList.toggle('is-zoomed',zoom);stage.setAttribute('aria-pressed',String(zoom));stage.setAttribute('aria-label',zoom?'إعادة الصورة لحجمها الطبيعي':'تكبير صورة النبتة');stage.querySelector('.showcase-zoom-label').textContent=zoom?'الحجم الطبيعي':'تكبير الصورة';resetTilt();});
  stage.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag||zoom||!gardenMotion())return;const rect=stage.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;cancelAnimationFrame(tiltFrame);tiltFrame=requestAnimationFrame(()=>{layer.style.transform='perspective(1200px) rotateY('+(x*5)+'deg) rotateX('+(-y*3)+'deg)';});});
  stage.addEventListener('pointerleave',()=>{if(!stage.hasPointerCapture(drag?.id||0))drag=null;resetTilt();});
  image.addEventListener('error',()=>{stage.classList.add('image-unavailable');stage.setAttribute('aria-label','تعذّر تحميل الصورة؛ يمكنك فتح دليل العناية');});
  image.addEventListener('load',()=>stage.classList.remove('image-unavailable'));
  gardenReduced.addEventListener('change',()=>{resetTilt();if(!gardenMotion())stopAnimations();});
  const oldMotion=syncGardenMotion;syncGardenMotion=function(){oldMotion();if(!gardenMotion()){stopAnimations();resetTilt();}};
  updateGardenHome=function(){const saved=memory.get('lb-care-saved'),i=deck.findIndex(p=>p.id===saved);if(i>=0&&i!==index)show(i,false);paintSavedLink();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAnimations();resetTilt();}});
  paintSavedLink();image.src=photo(deck[index]);image.alt=deck[index].name+' — صورة من لابيزل';paint(deck[index],false);
})();
