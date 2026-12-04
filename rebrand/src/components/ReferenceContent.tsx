import { useState, type CSSProperties } from 'react';
import type { Dictionary } from '@/locales/en';
import { Arrow } from './Icons';

function LineIcon({kind}:{kind:string}) {
  const paths: Record<string, React.ReactNode> = {
    camera: <><path d="m4 9 14-3 2 9-14 3zM7 18v4m0-2h6M18 10l4-2v7l-3-1"/><circle cx="15" cy="12" r="2"/></>,
    home: <><path d="m2 11 10-9 10 9M5 9v13h5v-7h4v7h5V9"/></>,
    layers: <><path d="m12 2 10 6-10 6L2 8zM3 13l9 5 9-5M3 18l9 5 9-5"/></>,
    access: <><rect x="5" y="2" width="15" height="21" rx="1"/><path d="M9 7h7M9 10h5M9 14c0-6 9-6 9 0m-6-3c3-1 4 3 2 7m-4-5v6m3-4v6"/></>,
    diamond: <><path d="M2 7 6 2h12l4 5-10 15zM2 7h20M6 2l6 20 6-20M8 7l4-5 4 5"/></>,
    tools: <><path d="m4 3 5 5-3 3-5-5 1 6 5 2 10 9 5-5-10-9 1-6-5-2 2 5-3 3M3 21l6-6M16 7l5-5"/></>,
    headset: <><path d="M3 14v-3a9 9 0 0 1 18 0v6c0 4-3 5-7 5"/><rect x="2" y="12" width="5" height="8" rx="2"/><rect x="17" y="12" width="5" height="8" rx="2"/><path d="M11 22h4"/></>,
    shield: <><path d="M12 2 21 6v6c0 6-9 11-9 11S3 18 3 12V6zM7 12l3 3 7-7"/></>,
  };
  return <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}

export default function ReferenceContent({lang,t,consult,solution,project}:{lang:'th'|'en';t:Dictionary;consult:()=>void;solution:(index:number)=>void;project:(index:number)=>void}) {
  const [slide,setSlide]=useState(1);
  const [previous,setPrevious]=useState<number|null>(null);
  function changeSlide(next:number) {
    if (next===slide || previous!==null) return;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setPrevious(slide);
    setSlide(next);
  }
  const images=['residence','office','industrial'];
  const thai=lang==='th';
  const copy=thai ? {
    quote:'ขอใบเสนอราคา',video:'ชมวิดีโอ',solutions:'โซลูชันของเรา',security:'ความปลอดภัย\nเพื่อชีวิตยุคใหม่',safe:'ปลอดภัย  /  อัจฉริยะ  /  เชื่อมต่อ',why:'ทำไมต้อง AITS',benefits:['ออกแบบอย่างมืออาชีพ','ติดตั้งอย่างมีคุณภาพ','ดูแลและให้คำปรึกษา','มั่นคงในระยะยาว'],recent:'โครงการของเรา',lead:'สร้างพื้นที่ที่ปลอดภัยและชาญฉลาดไปด้วยกัน',cta:'โซลูชันที่ใช่ เริ่มได้วันนี้',next:'โครงการถัดไป',previous:'โครงการก่อนหน้า',down:'ดูโซลูชันของเรา',tag:'สมาร์ทโฮม  /  ความปลอดภัย  /  เครือข่าย  /  AI'
  } : {quote:'Get a Quote',video:'Watch Video',solutions:'OUR SOLUTIONS',security:'Security\nfor Modern Living',safe:'SAFE  /  SMART  /  CONNECTED',why:'WHY AITS',benefits:['Professional Design','Quality Installation','Reliable Support','Long-Term Stability'],recent:'RECENT PROJECTS',lead:"LET’S BUILD A SAFER, SMARTER SPACE",cta:'GET YOUR SOLUTION TODAY',next:'Next project',previous:'Previous project',down:'Explore our solutions',tag:'SMART HOME  /  SECURITY  /  NETWORK  /  AI'};
  return <main id="main" className="reference-v2">
    <section id="home" className="v2-hero">
      <img className="v2-background" src="/website/images/hero-v2.webp" width="3840" height="2160" alt="" fetchPriority="high"/>
      <div className="v2-hero-copy">
        <p className="v2-kicker">AITS CCTV</p>
        <h1>ALL IT<br/>SOLUTION <span className="v2-slash" aria-hidden="true">/</span></h1>
        <p className="v2-tagline">{copy.tag}</p>
        <div className="v2-hero-actions">
          <button className="btn" data-magnetic onClick={consult}>{copy.quote}<Arrow/></button>
          <a className="v2-video" href="https://www.youtube.com/@aitscctv9107" target="_blank" rel="noreferrer"><span className="v2-play" aria-hidden="true">▷</span>{copy.video}</a>
        </div>
      </div>
      <a className="v2-scroll-cue" href="#solutions" aria-label={copy.down}><span/>↓</a>
    </section>
    <section id="solutions" className="v2-solutions">
      <h2 className="v2-section-label" data-reveal>{copy.solutions}</h2>
      <div className="v2-solution-grid" data-reveal>
        {[{icon:'camera',index:0},{icon:'home',index:3},{icon:'layers',index:1},{icon:'access',index:2}].map(item=><button key={item.icon} className="v2-solution product" onClick={()=>solution(item.index)}><LineIcon kind={item.icon}/><span>{t.solutions.names[item.index]}</span></button>)}
      </div>
      <div className="v2-light-trail" aria-hidden="true"/>
    </section>
    <section id="security" className="v2-security">
      <img className="v2-background" src="/website/images/security-v2.webp" width="3840" height="2160" alt="" loading="lazy"/>
      <div className="v2-security-copy" data-reveal><h2>{copy.security}<span className="v2-slash" aria-hidden="true"> /</span></h2><p className="v2-tagline">{copy.safe}</p></div>
    </section>
    <section id="why-aits" className="v2-why">
      <h2 className="v2-section-label" data-reveal>{copy.why}</h2>
      <div className="v2-benefits" data-reveal>{['diamond','tools','headset','shield'].map((icon,index)=><div key={icon}><LineIcon kind={icon}/><span>{copy.benefits[index]}</span></div>)}</div>
    </section>
    <section id="projects" className="v2-projects" aria-roledescription="carousel" aria-label={copy.recent}>
      <div className="v2-project-visual" data-reveal>{images.map((image,index)=><img key={image} className={index===slide?`is-active${previous!==null?' is-decoding':''}`:index===previous?'is-previous':''} onAnimationEnd={event=>{if(event.animationName==='project-decode')setPrevious(null)}} src={`/website/images/${image}.webp?v=2`} alt={index===slide?t.projects.names[index]:''} aria-hidden={index!==slide} width="3840" height="2160" loading="lazy"/>)}{previous!==null&&<div className="v2-code-rain" aria-hidden="true">{Array.from({length:36},(_,index)=><span key={index} style={{'--stream-shift':`${(index*17)%55}px`,'--stream-opacity':.35+(index%5)*.13} as CSSProperties}>{Array.from({length:18},(_,row)=>'01AITS:/>{}[]'[(index*7+row*3)%12]).join('\n')}</span>)}</div>}</div>
      <h2 className="v2-section-label" data-reveal>{copy.recent}</h2>
      <div className="v2-carousel-controls"><button aria-label={copy.previous} onClick={()=>changeSlide((slide+2)%3)}>←</button><button aria-label={copy.next} onClick={()=>changeSlide((slide+1)%3)}>→</button></div>
      <button className="v2-project-detail" onClick={()=>project(slide)}><span aria-live="polite">{t.projects.names[slide]}</span><Arrow/></button>
      <div className="v2-carousel-dots">{images.map((image,index)=><button key={image} aria-label={t.projects.names[index]} aria-pressed={slide===index} onClick={()=>changeSlide(index)}/>)}</div>
    </section>
    <section id="contact" className="v2-contact">
      <div data-reveal><p className="v2-kicker">{copy.lead}</p><h2>{copy.cta}</h2><button className="btn" data-magnetic onClick={consult}>{t.contact}<Arrow/></button></div>
      <div className="v2-contact-trail" aria-hidden="true"/>
    </section>
  </main>;
}
