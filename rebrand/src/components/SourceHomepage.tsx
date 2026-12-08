import source from '@/locales/source-homepage.json';

type Props={lang:'th'|'en';consult:()=>void};
const ids:Record<number,string>={3:'solutions',4:'company',5:'clients',6:'projects',7:'why-aits',8:'cctv-benefits',9:'products',10:'reviews',11:'warranty',12:'faq'};
export default function SourceHomepage({lang,consult}:Props){
 const sections=source[lang];
 return <>{sections.filter(s=>s.index>=3).map(s=><section id={ids[s.index]} key={s.index} className={`source-section source-section-${s.index}`}>
  <header data-reveal><h2>{s.title}</h2>{s.intro.slice(0,s.index===10?1:s.intro.length).map((text,i)=><p key={i}>{text}</p>)}</header>
  {s.cards.length>0&&<div className="source-card-grid">{s.cards.map((c,i)=><article className="source-card product" key={i} data-reveal>
   {c.image&&<img className="source-icon" src={c.image.src} alt="" loading="lazy"/>}<h3>{c.href?<a href={c.href}>{c.title}</a>:c.title}</h3><p>{c.text}</p>
  </article>)}</div>}
  {s.faq.map((f,i)=><details key={i} className="source-faq" data-reveal><summary>{f.q}</summary><p>{f.a}</p></details>)}
  {s.reviews.length>0?<div className="source-review-grid">{s.reviews.map((r,i)=><a href={r.href} className="source-review project-card" key={i} data-reveal>{r.image&&<img src={r.image.src} alt="" loading="lazy"/>}<h3>{r.title}</h3><span>{lang==='th'?'อ่านเพิ่มเติม':'Read more'} →</span></a>)}</div>:(!s.cards.length||s.index===7)&&s.images.length>0&&<div className={`source-gallery ${s.index===5?'source-logos':''}`}>{s.images.map((im,i)=><img key={i} src={im.src} alt={im.alt==='0'?'':im.alt} loading="lazy" data-reveal/>)}</div>}
  {s.index===6&&<a className="text-link" href="https://www.aitscctv.com/video/">{lang==='th'?'ดูวิดีโอผลงานเพิ่มเติม':'Watch more project videos'} →</a>}
  {s.index===4&&<button className="btn" data-magnetic onClick={consult}>{lang==='th'?'ปรึกษาทีมงาน':'Talk to our team'} →</button>}
 </section>)}</>;
}
