import { useState } from 'react';
import source from '@/locales/source-homepage.json';

type Props={lang:'th'|'en';consult:()=>void};
const compactFAQ={
 th:[{q:'เริ่มติดตั้งกล้องวงจรปิดอย่างไร?',a:'แจ้งพื้นที่และจุดที่ต้องการดูแล ทีมงานจะประเมินหน้างานและแนะนำระบบที่เหมาะสม'},{q:'ดูภาพผ่านมือถือได้ไหม?',a:'กล้องที่รองรับสามารถดูภาพและรับการแจ้งเตือนผ่านมือถือได้ ทีมงานช่วยตั้งค่าระบบให้'},{q:'ค่าติดตั้งคิดอย่างไร?',a:'ขึ้นอยู่กับจำนวนกล้อง อุปกรณ์ งานเดินสาย และพื้นที่ติดตั้ง ติดต่อทีมงานเพื่อประเมินราคา'},{q:'มีบริการดูแลหลังติดตั้งไหม?',a:'มีบริการหลังการขายและดูแลระบบต่อเนื่อง สอบถามเงื่อนไขที่เหมาะกับระบบของคุณได้'}],
 en:[{q:'How do I arrange an installation?',a:'Tell us about your property and the areas to monitor. Our team assesses the site and recommends a suitable system.'},{q:'Can I view cameras on my phone?',a:'Compatible cameras support phone viewing and alerts. Our team helps configure the system.'},{q:'How is installation priced?',a:'Pricing depends on camera count, equipment, wiring and site conditions. Contact our team for an assessment.'},{q:'Is after-sales support available?',a:'AITS provides after-sales support and ongoing maintenance. Ask our team about the terms for your system.'}]
};
export default function SourceHomepage({lang,consult}:Props){
 const [logosPaused,setLogosPaused]=useState(false);
 const [playing,setPlaying]=useState(false);
 const th=lang==='th',content=source[lang];
 const logos=content[5].images;
 return <>
  <section id="solutions" className="image-chapter services-chapter">
   <img className="chapter-background" src={content[2].images[0].src} alt="" loading="lazy" data-reveal/>
   <div className="chapter-heading" data-reveal><h2>{th?'เทคโนโลยีสำหรับทุกพื้นที่':'Technology for every space'}</h2><p>{th?'กล้องวงจรปิด · เครือข่าย · บ้านอัจฉริยะ':'CCTV · Networks · Smart home'}</p></div>
   <div className="chapter-actions" data-reveal data-reveal-anchor="section"><button className="btn" data-magnetic onClick={consult}>{th?'ปรึกษาทีมงาน':'Contact AITS'}</button><details className="chapter-services"><summary>{th?'ดูบริการทั้งหมด':'View all services'}</summary><div>{content[3].cards.map((card,i)=><a href={card.href} key={i}>{card.title}<span aria-hidden="true">↗</span></a>)}</div></details></div>
  </section>
  <div id="clients" className={`client-strip${logosPaused?' is-paused':''}`} role="region" aria-label={th?'ลูกค้าที่ไว้วางใจ AITS':'Clients who trust AITS'}>
   <div className="client-strip-heading"><p>{th?'ลูกค้าที่ไว้วางใจ AITS':'Trusted by our clients'}</p><button onClick={()=>setLogosPaused(!logosPaused)} aria-pressed={logosPaused} aria-label={logosPaused?(th?'เล่นแอนิเมชันโลโก้':'Play logo animation'):(th?'พักแอนิเมชันโลโก้':'Pause logo animation')}>{logosPaused?'▷':'Ⅱ'}</button></div>
   <div className="client-marquee"><div className="client-track">{[0,1].map(copy=><div className="client-group" key={copy} aria-hidden={copy===1?true:undefined}>{logos.map((logo,i)=><img key={i} src={logo.src} alt={copy===0?logo.alt:''} width="104" height="48" loading="lazy"/>)}</div>)}</div></div>
  </div>
  <section id="projects" className={`image-chapter installation-chapter${playing?' is-playing':''}`}>
   {playing?<iframe className="installation-player" src="https://www.youtube-nocookie.com/embed/hw9GWGKO_yU?autoplay=1&rel=0&playsinline=1" title={th?'มาตรฐานการติดตั้ง AITS':'AITS installation standards'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<><img className="chapter-background" src="/website/images/source/installation-video.webp" alt="" loading="lazy" data-reveal/><div className="chapter-heading" data-reveal><h2>{th?'มาตรฐานการติดตั้ง':'Installation standards'}</h2><p>{th?'ตรวจสอบทุกงาน ก่อนส่งมอบ':'Checked before every handover'}</p></div><div className="chapter-actions" data-reveal data-reveal-anchor="section"><button className="btn" onClick={()=>setPlaying(true)}>{th?'เล่นวิดีโอ':'Play installation video'} <span aria-hidden="true">▷</span></button></div></>}
   {playing&&<button className="close-installation" onClick={()=>setPlaying(false)} aria-label={th?'ปิดวิดีโอ':'Close video'}>×</button>}
  </section>
  <section id="company" className="image-chapter about-chapter">
   <img className="chapter-background" src={content[4].images[1]?.src||content[4].images[0].src} alt="" loading="lazy" data-reveal/>
   <div className="chapter-heading" data-reveal><h2>{th?'เกี่ยวกับ AITS':'About AITS'}</h2><p>{th?'ออกแบบและติดตั้งระบบ ด้วยประสบการณ์กว่า 20 ปี':'System design and installation. Over 20 years of experience.'}</p></div>
   <div className="chapter-actions" data-reveal data-reveal-anchor="section"><button className="btn" data-magnetic onClick={consult}>{th?'ปรึกษาโครงการของคุณ':'Discuss your project'}</button></div>
  </section>
  <aside id="faq" className="compact-faq" aria-labelledby="compact-faq-title"><div className="compact-faq-wrap" data-reveal><h2 id="compact-faq-title">{th?'คำถามที่พบบ่อย':'A few questions'}</h2><div>{compactFAQ[lang].map((f,i)=><details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div></aside>
 </>;
}
