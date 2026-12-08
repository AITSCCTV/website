import source from '@/locales/source-homepage.json';

type Props={lang:'th'|'en';consult:()=>void};
const ids:Record<number,string>={3:'solutions',4:'company',5:'clients',6:'projects',7:'why-aits',8:'cctv-benefits',9:'products',10:'reviews',11:'warranty',12:'faq'};
const labels={
 th:{headings:['บริการของเรา','เกี่ยวกับ AITS','ลูกค้าของเรา','มาตรฐานการติดตั้ง','ทำไมต้อง AITS','ประโยชน์ของกล้องวงจรปิด','สินค้าและโปรโมชั่น','เรื่องราวจากลูกค้า','การรับประกัน','คำถามที่พบบ่อย'],services:['กล้องวงจรปิด','ระบบเครือข่าย','ระบบรักษาความปลอดภัย','ระบบอินเทอร์เน็ต','ระบบโทรศัพท์','ควบคุมการเข้าออก','บ้านอัจฉริยะ','พลังงานแสงอาทิตย์'],why:['ทีมงานมากประสบการณ์','สินค้าให้เลือกหลากหลาย','ตรวจสอบระบบได้','อุปกรณ์มีคุณภาพ','ช่างทั่วประเทศ','ดูแลหลังการขาย','ประเมินราคาก่อนติดตั้ง','วางแผนจุดติดตั้ง'],reviews:['Smart Device สำหรับห้องเรียน','กล้องวงจรปิดสำหรับงานอีเวนต์','บ้านอัจฉริยะในชีวิตจริง'],about:'ออกแบบและติดตั้งระบบ ด้วยประสบการณ์กว่า 20 ปี',work:'ตรวจสอบและแก้ไขงานให้ได้มาตรฐานก่อนส่งมอบ',details:'รายละเอียด',watch:'ดูวิดีโอผลงาน',read:'อ่านบทความ',contact:'ปรึกษาทีมงาน',service:'ดูบริการ',more:'ข้อมูลเพิ่มเติม'},
 en:{headings:['Our services','About AITS','Our clients','Installation standards','Why AITS','CCTV benefits','Products & promotions','Customer stories','Warranty & support','Frequently asked questions'],services:['CCTV','Networks','Security systems','Internet','Telephone systems','Access control','Smart home','Solar energy'],why:['Experienced team','Product choice','System monitoring','Quality equipment','Nationwide technicians','After-sales support','Installation estimates','Site planning'],reviews:['Smart classroom devices','CCTV for events','Living with a smart home'],about:'System design and installation. Over 20 years of experience.',work:'Every installation is checked and corrected before handover.',details:'Details',watch:'Watch installation video',read:'Read article',contact:'Contact AITS',service:'View service',more:'More information'}
};
export default function SourceHomepage({lang,consult}:Props){
 const l=labels[lang];
 return <>{source[lang].filter(s=>s.index>=3).map(s=>{
 const picture=s.images[0];
 return <section id={ids[s.index]} key={s.index} className={`source-section source-section-${s.index}`}>
 <div className="source-wrap">
  <header data-reveal><h2>{l.headings[s.index-3]}</h2>{s.index===4&&<p>{l.about}</p>}{s.index===6&&<p>{l.work}</p>}</header>
  {s.index===4?<><div className="source-company-image" data-reveal>{picture&&<img src={picture.src} alt={picture.alt} loading="lazy"/>}</div><div className="source-company-actions"><button className="btn" data-magnetic onClick={consult}>{l.contact}</button><details className="source-more"><summary>{l.more}</summary><p>{s.intro.join(' ')}</p>{s.images.slice(1).map(im=><img key={im.src} src={im.src} alt={im.alt} loading="lazy"/>)}</details></div></>:
  s.index===6?<a className="source-film" href="https://www.youtube.com/watch?v=hw9GWGKO_yU" target="_blank" rel="noreferrer" data-reveal><img src="/website/images/source/installation-video.webp" alt="" loading="lazy"/><span>{l.watch} <span aria-hidden="true">↗</span></span></a>:
  s.index===5?<div className="source-logos" data-reveal>{s.images.map((im,i)=><img key={i} src={im.src} alt={im.alt} loading="lazy"/>)}</div>:
  s.index===9?<div className="source-offers">{s.images.map((im,i)=><details className="source-item" key={i} data-reveal><summary><span>{[lang==='th'?'ชุดกล้องวงจรปิด':'CCTV packages','VIGI','Tiandy'][i]}</span><span className="source-plus" aria-hidden="true">+</span></summary><a href={im.src} aria-label={im.alt}><img src={im.src} alt={im.alt} loading="lazy"/></a></details>)}</div>:
  s.index===10?<div className="source-review-grid">{s.reviews.map((r,i)=><a href={r.href} className="source-review" key={i} data-reveal><h3>{l.reviews[i]}</h3>{r.image&&<div className="source-review-image"><img src={r.image.src} alt="" loading="lazy"/></div>}<span>{l.read} ↗</span></a>)}</div>:
  s.index===12?<div className="source-faq-list">{s.faq.map((f,i)=><details key={i} className="source-faq" data-reveal><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>:
  <div className={`source-card-grid ${s.index===7?'source-reasons':''}`}>{s.cards.map((c,i)=><details className="source-item" key={i} data-reveal><summary>{c.image&&s.index!==7&&<img className="source-icon" src={c.image.src} alt="" loading="lazy"/>}<span>{s.index===3?l.services[i]:s.index===7?l.why[i]:c.title.replace(/^\d+\)\s*/,'')}</span><span className="source-plus" aria-hidden="true">+</span></summary><div className="source-item-body"><p>{c.text}</p>{c.href&&<a href={c.href}>{l.service} ↗</a>}</div></details>)}</div>}
 </div></section>;
 })}</>;
}
