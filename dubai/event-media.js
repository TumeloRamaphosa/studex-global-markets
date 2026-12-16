// Add approved clips to either list, for example {title:"Highlights",youtube:"VIDEO_ID"} or {title:"Recap",mp4:"https://example.com/recap.mp4",captions:"recap.vtt"}.
const eventClips={dubai:[],fightNight:[{title:"Durban 2024 · Newzroom Afrika interview",youtube:"AxED4Qx3fJk"}]};
const clips=eventClips[location.pathname.includes('fight-night')?'fightNight':'dubai'];
for(const clip of clips){
  let player;
  if(/^[a-zA-Z0-9_-]{11}$/.test(clip.youtube||'')){
    player=document.createElement('iframe');
    player.src='https://www.youtube-nocookie.com/embed/'+clip.youtube;
    player.loading='lazy';player.allowFullscreen=true;player.title=clip.title;
  }else if(clip.mp4 && new URL(clip.mp4,location.href).protocol==='https:'){
    player=document.createElement('video');player.src=clip.mp4;
    player.controls=true;player.playsInline=true;player.preload='metadata';
    if(clip.captions){const t=document.createElement('track');t.kind='captions';t.src=clip.captions;t.srclang='en';t.label='English';player.append(t)}
  }else continue;
  const section=document.createElement('section'),h=document.createElement('h2');
  h.textContent=clip.title;player.style.cssText='width:100%;aspect-ratio:16/9;border:0;background:#000';
  section.append(h,player);
  if(clip.youtube){
    const link=document.createElement('a');
    link.href='https://www.youtube.com/watch?v='+clip.youtube;
    link.textContent='Watch on YouTube';link.className='cta';section.append(link);
  }
  document.currentScript.before(section);
}
