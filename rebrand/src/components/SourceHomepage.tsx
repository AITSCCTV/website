import { useState } from 'react';
import source from '@/locales/source-homepage.json';
import SectionBlend from './SectionBlend';

type Props={lang:'th'|'en';consult:()=>void};
const compactFAQ={
 th:[{q:'เริ่มติดตั้งกล้องวงจรปิดอย่างไร?',a:'แจ้งพื้นที่และจุดที่ต้องการดูแล ทีมงานจะประเมินหน้างานและแนะนำระบบที่เหมาะสม'},{q:'ดูภาพผ่านมือถือได้ไหม?',a:'กล้องที่รองรับสามารถดูภาพและรับการแจ้งเตือนผ่านมือถือได้ ทีมงานช่วยตั้งค่าระบบให้'},{q:'ค่าติดตั้งคิดอย่างไร?',a:'ขึ้นอยู่กับจำนวนกล้อง อุปกรณ์ งานเดินสาย และพื้นที่ติดตั้ง ติดต่อทีมงานเพื่อประเมินราคา'},{q:'มีบริการดูแลหลังติดตั้งไหม?',a:'มีบริการหลังการขายและดูแลระบบต่อเนื่อง สอบถามเงื่อนไขที่เหมาะกับระบบของคุณได้'}],
 en:[{q:'How do I arrange an installation?',a:'Tell us about your property and the areas to monitor. Our team assesses the site and recommends a suitable system.'},{q:'Can I view cameras on my phone?',a:'Compatible cameras support phone viewing and alerts. Our team helps configure the system.'},{q:'How is installation priced?',a:'Pricing depends on camera count, equipment, wiring and site conditions. Contact our team for an assessment.'},{q:'Is after-sales support available?',a:'AITS provides after-sales support and ongoing maintenance. Ask our team about the terms for your system.'}]
};
export default function SourceHomepage({lang,consult}:Props){
 const [playing,setPlaying]=useState(false);
 const th=lang==='th',content=source[lang];
 const logos=content[5].images.map(logo=>({...logo,src:logo.src.replace('d244a9d3cc957d23.webp','seven-stars-transparent.png').replace('96c7e5018e5b533f.webp','oman-transparent.png')}));
 return <>
  <section id="solutions" className="image-chapter services-chapter">
   <img className="chapter-background" src="/website/images/security.webp" alt="" loading="lazy" data-reveal/>
   <div className="chapter-heading" data-reveal><h2>{th?'เทคโนโลยีสำหรับทุกพื้นที่':'Technology for every space'}</h2><p>{th?'กล้องวงจรปิด · เครือข่าย · บ้านอัจฉริยะ':'CCTV · Networks · Smart home'}</p></div>
   <div className="chapter-actions" data-reveal data-reveal-anchor="section"><button className="btn" data-magnetic onClick={consult}>{th?'ปรึกษาทีมงาน':'Contact AITS'}</button><details className="chapter-services"><summary>{th?'ดูบริการทั้งหมด':'View all services'}</summary><div>{content[3].cards.map((card,i)=><a href={card.href} key={i}>{card.title}<span aria-hidden="true">↗</span></a>)}</div></details></div>
  </section>
  <SectionBlend/>
  <div id="clients" className="client-strip" role="region" aria-label={th?'ลูกค้าที่ไว้วางใจ AITS':'Clients who trust AITS'}>
   <div className="client-strip-heading"><p>{th?'ลูกค้าที่ไว้วางใจ AITS':'Trusted by our clients'}</p></div>
   <div className="client-marquee"><div className="client-track">{[0,1].map(copy=><div className="client-group" key={copy} aria-hidden={copy===1?true:undefined}>{[...logos,...logos].map((logo,i)=><img key={i} src={logo.src} alt={copy===0&&i<logos.length?logo.alt:''} aria-hidden={i>=logos.length?true:undefined} width="104" height="48" loading="lazy"/>)}</div>)}</div></div>
  </div>
  <SectionBlend/>
  <section id="projects" className="installation-panel has-section-background">
   <img className="section-backdrop" src="/website/images/installation-background.webp" alt="" width="1706" height="960" loading="lazy"/>
   <div className="editorial-wrap"><div className="editorial-copy" data-reveal><h2>{th?'มาตรฐานการติดตั้ง':'Installation standards'}</h2><p>{th?'ตรวจสอบทุกงาน ก่อนส่งมอบ':'Checked before every handover'}</p></div>
   <div className="installation-media" data-reveal>{playing?<><iframe src="https://www.youtube-nocookie.com/embed/hw9GWGKO_yU?autoplay=1&rel=0&playsinline=1" title={th?'มาตรฐานการติดตั้ง AITS':'AITS installation standards'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/><button className="close-installation" onClick={()=>setPlaying(false)} aria-label={th?'ปิดวิดีโอ':'Close video'}>×</button></>:<button className="installation-trigger" onClick={()=>setPlaying(true)} aria-label={th?'เล่นวิดีโอมาตรฐานการติดตั้ง':'Play installation video'}><img src="/website/images/source/installation-video.webp" alt="" width="640" height="360" loading="lazy"/><span>{th?'เล่นวิดีโอ':'Play video'} ▷</span></button>}</div></div>
  </section>
  <SectionBlend/>
  <section id="company" className="about-panel has-section-background">
   <img className="section-backdrop" src="/website/images/about-background.webp" alt="" width="1706" height="960" loading="lazy"/>
   <div className="editorial-wrap"><div className="editorial-copy" data-reveal><h2>{th?'เกี่ยวกับ AITS':'About AITS'}</h2><p className="about-experience"><strong>20<span>+</span></strong><span>{th?'ปีแห่งประสบการณ์':'years of experience'}</span></p><p>{th?'ออกแบบ ติดตั้ง และดูแลระบบ โดยทีมงาน AITS':'System design, installation and support by the AITS team.'}</p><button className="btn" data-magnetic onClick={consult}>{th?'ปรึกษาโครงการของคุณ':'Discuss your project'}</button></div>
   <div className="about-portrait" data-reveal><div className="about-photo-crop"><img className="about-photograph" src={content[4].images[1]?.src||content[4].images[0].src} alt={th?'ทีมงาน AITS ตรวจสอบหน้างานติดตั้ง':'AITS team inspecting an installation site'} width="500" height="700" loading="lazy" data-source="client" data-subject="AITS installation team"/></div></div></div>
  </section>
  <SectionBlend/>
  <aside id="faq" className="compact-faq has-section-background" aria-labelledby="compact-faq-title"><img className="section-backdrop" src="/website/images/faq-background.webp" alt="" width="1672" height="941" loading="lazy"/><div className="compact-faq-wrap" data-reveal><h2 id="compact-faq-title">{th?'คำถามที่พบบ่อย':'A few questions'}</h2><div>{compactFAQ[lang].map((f,i)=><details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div></aside>
 </>;
}
