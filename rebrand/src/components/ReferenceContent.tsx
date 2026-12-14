import { useEffect, useState, type CSSProperties } from 'react';
import type { Dictionary } from '@/locales/en';
import { Arrow } from './Icons';
import SourceHomepage from './SourceHomepage';
import SectionBlend from './SectionBlend';
import source from '@/locales/source-homepage.json';

const matrixGlyphs='01AITSCCTV<>/{}[]:;+=アイツセキュリティ';
const matrixColumns=Array.from({length:96},(_,column)=>Array.from({length:64},(_,row)=>matrixGlyphs[(column*11+row*7)%matrixGlyphs.length]).join(''));

export default function ReferenceContent({lang,t,consult,solution,project}:{lang:'th'|'en';t:Dictionary;consult:()=>void;solution:(index:number)=>void;project:(index:number)=>void}) {
  const [slide,setSlide]=useState(1);
  const [visible,setVisible]=useState(true);
  const [reduced,setReduced]=useState(false);
  const [previous,setPrevious]=useState<number|null>(null);
  function changeSlide(next:number) {
    if (next===slide || previous!==null) return;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setPrevious(slide);
    setSlide(next);
  }
  const content=source[lang];
  const images=['residence','office','industrial'].map(name=>({src:`/website/images/${name}.webp?v=2`}));
  const names=['Smart Home','Smart Office','Smart Industrial'];
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setReduced(media.matches);
    const visibility=()=>setVisible(!document.hidden);
    update(); visibility(); media.addEventListener('change',update); document.addEventListener('visibilitychange',visibility);
    return ()=>{media.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)};
  },[]);
  useEffect(()=>{
    if(!visible||reduced||previous!==null) return;
    const timer=window.setTimeout(()=>{if(!document.hidden){setPrevious(slide);setSlide((slide+1)%images.length)}},3000);
    return ()=>window.clearTimeout(timer);
  },[slide,previous,visible,reduced,images.length]);
  const thai=lang==='th';
  const copy=thai ? {
    quote:'ขอใบเสนอราคา',video:'ชมวิดีโอ',solutions:'โซลูชันของเรา',security:'ความปลอดภัย\nเพื่อชีวิตยุคใหม่',safe:'ปลอดภัย  /  อัจฉริยะ  /  เชื่อมต่อ',why:'ทำไมต้อง AITS',benefits:['ออกแบบอย่างมืออาชีพ','ติดตั้งอย่างมีคุณภาพ','ดูแลและให้คำปรึกษา','มั่นคงในระยะยาว'],recent:'โครงการของเรา',lead:'สร้างพื้นที่ที่ปลอดภัยและชาญฉลาดไปด้วยกัน',cta:'โซลูชันที่ใช่ เริ่มได้วันนี้',next:'โครงการถัดไป',previous:'โครงการก่อนหน้า',down:'ดูโซลูชันของเรา',tag:'สมาร์ทโฮม  /  ความปลอดภัย  /  เครือข่าย  /  AI'
  } : {quote:'Get a Quote',video:'Watch Video',solutions:'OUR SOLUTIONS',security:'Security\nfor Modern Living',safe:'SAFE  /  SMART  /  CONNECTED',why:'WHY AITS',benefits:['Professional Design','Quality Installation','Reliable Support','Long-Term Stability'],recent:'RECENT PROJECTS',lead:"LET’S BUILD A SAFER, SMARTER SPACE",cta:'GET YOUR SOLUTION TODAY',next:'Next project',previous:'Previous project',down:'Explore our solutions',tag:'SMART HOME  /  SECURITY  /  NETWORK  /  AI'};
  return <main id="main" className="reference-v2">
    <section id="home" className="v2-hero" data-enter>
      <img className="v2-background" src="/website/images/hero-aits-building.webp" width="1706" height="960" alt="" fetchPriority="high"/>
      <div className="v2-hero-copy">
        <p className="v2-kicker">AITS CCTV</p>
        <h1>{thai?'กล้องวงจรปิดและบ้านอัจฉริยะ':'CCTV & Smart Home'}</h1>
        <p className="source-hero-description">{thai?'ออกแบบ ติดตั้ง และดูแลระบบ ด้วยประสบการณ์กว่า 20 ปี':'Design, installation and support. Over 20 years of experience.'}</p>
        <div className="v2-hero-actions">
          <button className="btn" data-magnetic onClick={consult}>{thai?'ประเมินหน้างานฟรี':'Free site assessment'}<Arrow/></button>
          <a className="v2-video" href="https://www.youtube.com/@aitscctv9107" target="_blank" rel="noreferrer"><span className="v2-play" aria-hidden="true">▷</span>{copy.video}</a>
        </div>
      </div>
      <a className="v2-scroll-cue" href="#solutions" aria-label={copy.down}><span/>↓</a>
    </section>
    <SectionBlend/>
    <section id="applications" className={`v2-projects${previous!==null?' is-transitioning':''}`} aria-roledescription="carousel" aria-label={thai?'โซลูชันสำหรับทุกพื้นที่':'Solutions for every space'}>
      <div className="v2-project-visual" data-reveal>{images.map((image,index)=><img key={image.src} className={index===slide?`is-active${previous!==null?' is-decoding':''}`:index===previous?'is-previous':''} onAnimationEnd={event=>{if(event.animationName==='project-decode')setPrevious(null)}} src={image.src} alt={index===slide?names[index]:''} aria-hidden={index!==slide} width="3840" height="2160" loading="lazy"/>)}</div>{previous!==null&&<div className="v2-terminal" aria-hidden="true">{matrixColumns.map((code,index)=><div className="matrix-column" key={index} style={{'--column':index,'--delay':`${(index*71)%160}ms`} as CSSProperties}><span>{code}</span><span className="matrix-alternate">{code.split('').reverse().join('')}</span></div>)}</div>}
      <h2 className="v2-section-label" data-reveal>{thai?'โซลูชันสำหรับทุกพื้นที่':'Solutions for every space'}</h2>
      <div className="v2-carousel-controls"><button aria-label={copy.previous} onClick={()=>changeSlide((slide+images.length-1)%images.length)}>←</button><button aria-label={copy.next} onClick={()=>changeSlide((slide+1)%images.length)}>→</button></div>
      <button className="v2-project-detail" onClick={consult}><span aria-live="off">{names[slide]}</span><Arrow/></button>
      <div className="v2-carousel-progress">{images.map((image,index)=><button key={image.src} aria-label={names[index]} aria-pressed={slide===index} onClick={()=>changeSlide(index)}><span className="carousel-bar"><span key={`${slide}-${previous===null}-${visible}-${reduced}`} className={slide===index&&previous===null&&visible&&!reduced?'is-counting':''} style={{transform:`scaleX(${slide===index&&reduced?1:0})`}}/></span></button>)}</div>
    </section>
    <SectionBlend/>
    <SourceHomepage lang={lang} consult={consult}/>
  </main>;
}
