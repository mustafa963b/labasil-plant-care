'use strict';
/* A shared photograph and heading connect the showcase to the real care dialog.
   Opening updates the content immediately; motion never gates care information. */
(function attachCareMotion(){
  const dialog=document.querySelector('#plant-dialog');
  const launch=document.querySelector('#showcase-care');
  if(!dialog||!launch)return;
  const baseOpen=openPlant,baseClose=closePlant;
  let origin=null,active=null,phase='idle',epoch=0,closing=false,entranceAnimations=[];
  const named=new Set();
  const names={photo:'care-plant-photo',title:'care-plant-title',sheet:'care-sheet',facts:['care-fact-light','care-fact-water','care-fact-place']};
  function name(el,value){if(!el)return;el.style.viewTransitionName=value;named.add(el);}
  function clearNames(){named.forEach(el=>el.style.viewTransitionName='');named.clear();}
  function stopEntrance(){entranceAnimations.forEach(a=>a.cancel());entranceAnimations=[];}
  function canMove(){return gardenMotion()&&!document.hidden;}
  function supportsShared(){return canMove()&&typeof document.startViewTransition==='function';}
  function inViewport(el){if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth;}
  function setDirection(direction){document.documentElement.dataset.careMotion=direction;}
  function clearDirection(){delete document.documentElement.dataset.careMotion;}
  function stopTransition(){if(active){active.skipTransition();return active.updateCallbackDone.catch(()=>{});}return Promise.resolve();}
  function simpleEntrance(){
    if(!canMove()||typeof dialog.animate!=='function')return;
    entranceAnimations.push(dialog.animate([{opacity:.65,transform:'translateY(16px) scale(.985)'},{opacity:1,transform:'none'}],{duration:270,easing:'cubic-bezier(.16,1,.3,1)'}));
    dialog.querySelectorAll('.quick>div').forEach((el,i)=>entranceAnimations.push(el.animate([{opacity:.45,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:270,delay:35*i,easing:'ease-out'})));
  }
  function watch(transition,ticket){
    active=transition;
    transition.ready.catch(()=>{if(ticket===epoch&&dialog.open&&phase==='opening')simpleEntrance();});
    transition.finished.catch(()=>{}).finally(()=>{
      if(ticket!==epoch)return;
      active=null;phase='idle';clearNames();clearDirection();
    });
  }
  function openFromShowcase(event){
    if(event.button&&event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const target=event.target.closest('#showcase-care');if(!target)return;
    const hash=target.getAttribute('href')||'',id=hash.startsWith('#plant/')?hash.slice(7):null;
    if(!id||!PLANTS.some(p=>p.id===id))return;
    event.preventDefault();event.stopImmediatePropagation();
    if(phase!=='idle'||dialog.open)return;
    const photo=document.querySelector('#showcase-image'),title=document.querySelector('#showcase-name');
    origin={id,link:target,photo,title,url:location.href};lastCard=target;
    const ticket=++epoch;phase='opening';stopEntrance();clearNames();
    const update=()=>{
      clearNames();history.pushState(null,'',hash);baseOpen(id);
      document.body.classList.add('care-cinematic-open');
      if(supportsShared()){
        name(dialog,names.sheet);name(dialog.querySelector('.profile-hero img'),names.photo);name(dialog.querySelector('#plant-title'),names.title);
        dialog.querySelectorAll('.quick>div').forEach((el,i)=>name(el,names.facts[i]));
      }
    };
    if(supportsShared()&&inViewport(photo)&&photo.complete&&photo.naturalWidth){
      setDirection('opening');name(photo,names.photo);name(title,names.title);
      try{watch(document.startViewTransition(update),ticket);}
      catch{clearNames();clearDirection();if(!dialog.open)update();clearNames();phase='idle';simpleEntrance();}
    }else{update();clearNames();phase='idle';simpleEntrance();}
  }
  async function closeWithReturn(){
    if(closing)return;
    if(!origin||current?.id!==origin.id){origin=null;document.body.classList.remove('care-cinematic-open');baseClose();return;}
    closing=true;const ticket=++epoch,returnTo=origin;
    const destination=location.hash.startsWith('#plant/')?returnTo.url:location.href;
    stopEntrance();await stopTransition();active=null;clearNames();phase='closing';
    const sourcePhoto=dialog.querySelector('.profile-hero img'),sourceTitle=dialog.querySelector('#plant-title');
    const shared=supportsShared()&&dialog.open&&inViewport(returnTo.photo)&&returnTo.photo.isConnected;
    const finish=()=>{
      clearNames();document.body.classList.remove('care-cinematic-open');baseClose();
      history.replaceState(null,'',destination);
      returnTo.link?.focus({preventScroll:true});origin=null;
      if(shared){name(returnTo.photo,names.photo);name(returnTo.title,names.title);}
    };
    try{
      if(shared){
        setDirection('closing');if(inViewport(sourcePhoto))name(sourcePhoto,names.photo);if(inViewport(sourceTitle))name(sourceTitle,names.title);name(dialog,names.sheet);
        const transition=document.startViewTransition(finish);watch(transition,ticket);await transition.finished.catch(()=>{});
      }else{finish();phase='idle';clearNames();clearDirection();}
    }catch{if(dialog.open)finish();phase='idle';clearNames();clearDirection();}
    finally{closing=false;}
  }
  document.addEventListener('click',openFromShowcase,true);
  closePlant=function(){return closeWithReturn();};
  dialog.querySelector('#close-dialog').addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();void closeWithReturn();},true);
  dialog.addEventListener('cancel',event=>{event.preventDefault();event.stopImmediatePropagation();void closeWithReturn();},true);
  dialog.addEventListener('close',()=>{
    stopEntrance();document.body.classList.remove('care-cinematic-open');
    if(phase!=='closing'){++epoch;active?.skipTransition();active=null;phase='idle';origin=null;clearNames();clearDirection();}
  });
  gardenReduced.addEventListener('change',()=>{if(!gardenMotion()){active?.skipTransition();stopEntrance();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){active?.skipTransition();stopEntrance();}});
  const previousMotion=syncGardenMotion;
  syncGardenMotion=function(){previousMotion();if(!gardenMotion()){active?.skipTransition();stopEntrance();}};
})();
