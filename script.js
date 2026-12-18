const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const prefersReducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
const revealItems=document.querySelectorAll('.section-kicker,.intro-grid,.intro-text,.work-heading,.project-card,.all-work,.expertise>h2,.services article,.contact h2,.contact-actions,.hero-meta,.hero-copy,.hero-index');
revealItems.forEach(item=>item.classList.add('reveal'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
revealItems.forEach(item=>observer.observe(item));
const videoDialog=document.querySelector('.video-modal');
const dialogVideo=videoDialog.querySelector('video');
const dialogTitle=videoDialog.querySelector('.modal-title');
const detailRole=document.querySelector('#detail-role');
const detailIntent=document.querySelector('#detail-intent');
const detailTools=document.querySelector('#detail-tools');
const projectDetails={
  djamo:{role:'Motion design · animation produit',intent:'Donner un rythme clair à une expérience mobile et rendre les interactions faciles à suivre.',tools:'Photoshop · After Effects'},
  spotify:{role:'Motion design · identité visuelle',intent:'Faire vivre l’univers musical de Spotify dans une séquence visuelle reconnaissable.',tools:'Photoshop · After Effects'},
  jumia:{role:'Vidéographie · montage · postproduction',intent:'Mettre le produit en situation dans un film publicitaire rythmé.',tools:'After Effects · Photoshop · Blender'},
  drone:{role:'Prise de vue aérienne · vidéographie',intent:'Révéler l’échelle et l’environnement du lieu par le mouvement de caméra.',tools:'Premiere Pro'},
  explicative:{role:'Animation 2D · montage',intent:'Rendre un sujet accessible à travers des scènes illustrées et une narration visuelle.',tools:'Illustrator · After Effects'},
  podcast:{role:'Motion design · montage · habillage',intent:'Installer l’identité du podcast dès les premières secondes.',tools:'Photoshop · After Effects · Blender'},
  routiere:{role:'Animation · montage vidéo',intent:'Sensibiliser à la sécurité routière par une situation animée facile à comprendre.',tools:'Illustrator · Blender'},
  phone:{role:'Modélisation 3D · animation produit',intent:'Mettre en valeur la forme et les détails du smartphone avec un mouvement précis.',tools:'Photoshop · After Effects'}
};
const heroVideo=document.querySelector('.featured-video');
if(!prefersReducedMotion.matches){
  const heroPlaybackObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting)heroVideo.play().catch(()=>{});
    else heroVideo.pause();
  }),{rootMargin:'160px 0px',threshold:.01});
  heroPlaybackObserver.observe(heroVideo);
}
document.querySelectorAll('.video-card').forEach(card=>card.addEventListener('click',()=>{
  dialogVideo.src=card.dataset.video;
  dialogTitle.textContent=card.dataset.title;
  const details=projectDetails[card.dataset.project]||{};
  detailRole.textContent=details.role||'';
  detailIntent.textContent=details.intent||'';
  detailTools.textContent=details.tools||'';
  videoDialog.showModal();
  dialogVideo.play().catch(()=>{});
}));
document.querySelector('.modal-close').addEventListener('click',()=>videoDialog.close());
videoDialog.addEventListener('click',event=>{if(event.target===videoDialog)videoDialog.close()});
videoDialog.addEventListener('close',()=>{dialogVideo.pause();dialogVideo.removeAttribute('src');dialogVideo.load()});
document.querySelectorAll('.video-card').forEach(card=>{
  const preview=card.querySelector('.project-preview');
  const startPreview=()=>{if(prefersReducedMotion.matches)return;card.classList.add('is-previewing');preview.play().catch(()=>{})};
  const stopPreview=()=>{preview.pause();preview.currentTime=0;card.classList.remove('is-previewing')};
  card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')startPreview()});
  card.addEventListener('pointerleave',stopPreview);
  card.addEventListener('focus',startPreview);
  card.addEventListener('blur',stopPreview);
});
const backToTop=document.querySelector('.back-to-top');
const updateBackToTop=()=>backToTop.classList.toggle('is-visible',window.scrollY>520);
window.addEventListener('scroll',updateBackToTop,{passive:true});
updateBackToTop();
backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
const motionCursor=document.querySelector('.motion-cursor');
const finePointer=matchMedia('(pointer: fine) and (hover: hover)');
if(finePointer.matches&&!prefersReducedMotion.matches){
  let cursorFrame=0;
  let pointerX=0,pointerY=0,cursorX=0,cursorY=0;
  const trails=[...motionCursor.querySelectorAll('.cursor-trail')].map((element,index)=>({element,x:0,y:0,lag:.24-index*.045}));
  const animateCursor=()=>{
    cursorX+=(pointerX-cursorX)*.82;cursorY+=(pointerY-cursorY)*.82;
    motionCursor.style.transform=`translate3d(${cursorX}px,${cursorY}px,0)`;
    let lead={x:cursorX-5,y:cursorY+12};
    trails.forEach((trail,index)=>{
      trail.x+=(lead.x-trail.x)*trail.lag;trail.y+=(lead.y-trail.y)*trail.lag;
      trail.element.style.transform=`translate3d(${trail.x-cursorX}px,${trail.y-cursorY}px,0) translate(-50%,-50%)`;
      lead={x:trail.x-3-index,y:trail.y+7};
    });
    cursorFrame=requestAnimationFrame(animateCursor);
  };
  document.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse')return;
    pointerX=event.clientX;pointerY=event.clientY;
    if(!cursorFrame){cursorX=pointerX;cursorY=pointerY;trails.forEach((trail,index)=>{trail.x=pointerX-5-index*4;trail.y=pointerY+12+index*7});cursorFrame=requestAnimationFrame(animateCursor)}
    document.body.classList.add('motion-pointer');
    const target=event.target instanceof Element?event.target.closest('.video-card,.project-card,.contact-cta,.nav a,.round-link'):null;
    motionCursor.classList.toggle('is-active',Boolean(target));
    motionCursor.classList.toggle('is-play',Boolean(target?.classList.contains('video-card')));
    motionCursor.querySelector('.cursor-label').textContent=target?.classList.contains('video-card')?'PLAY':'↗';
  });
  document.addEventListener('pointerleave',()=>{document.body.classList.remove('motion-pointer');motionCursor.classList.remove('is-active','is-play');cancelAnimationFrame(cursorFrame);cursorFrame=0});
}
if(finePointer.matches&&!prefersReducedMotion.matches){
  const gravityTargets=[...document.querySelectorAll('.hero-art,.video-card')];
  let gravityPointer=null,gravityFrame=0;
  const updateGravity=()=>{
    gravityFrame=0;
    gravityTargets.forEach(element=>{
      if(!gravityPointer){element.style.transform='';return}
      const rect=element.getBoundingClientRect();
      const dx=gravityPointer.x-(rect.left+rect.width/2);
      const dy=gravityPointer.y-(rect.top+rect.height/2);
      const distance=Math.hypot(dx,dy);
      const strength=Math.max(0,1-distance/520);
      const x=Math.max(-9,Math.min(9,dx*.022*strength));
      const y=Math.max(-9,Math.min(9,dy*.022*strength));
      const rotate=Math.max(-1.4,Math.min(1.4,dx*.0035*strength));
      element.style.transform=strength?`translate3d(${x}px,${y}px,0) rotate(${rotate}deg)`:'';
    });
  };
  const scheduleGravity=()=>{if(!gravityFrame)gravityFrame=requestAnimationFrame(updateGravity)};
  document.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse')return;
    gravityPointer={x:event.clientX,y:event.clientY};
    scheduleGravity();
  },{passive:true});
  document.addEventListener('pointerleave',()=>{gravityPointer=null;scheduleGravity()});
  window.addEventListener('scroll',scheduleGravity,{passive:true});
}
