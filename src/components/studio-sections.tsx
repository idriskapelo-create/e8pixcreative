import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { packages, additionalServices, volumeTiers } from '@/lib/8pix';
import { CuratedPhotos } from '@/components/curated-work';
import { MediaViewer, type ViewerMedia } from '@/components/media-viewer';
import house from '@/assets/canva-00.jpg';
import interior from '@/assets/canva-03.jpg';
import exterior from '@/assets/canva-06.jpg';
import dusk from '@/assets/canva-27.jpg';
import stairs from '@/assets/canva-15.jpg';
import dining from '@/assets/canva-21.jpg';
import panoramaInterior from '@/assets/panorama/interior-panorama.jpg';
import panoramaResidential from '@/assets/panorama/residential-panorama.jpg';
import panoramaCommercial from '@/assets/panorama/commercial-panorama.jpg';
export function Hero(){return <><section className="hero site-width"><div className="hero-grid"><div><div className="eyebrow micro">Property visuals, sharpened</div><h1><span className="sr-only">Professional real estate photo and video editing: </span>We edit.<em>You impress.</em></h1><p className="hero-copy">From raw frames to finished photos and film — a listing buyers can already picture themselves in. Precise, atmospheric post-production for agents who know presentation moves property.</p><div className="hero-actions"><Button variant="studio" asChild><Link to="/contact" search={{package:'custom'}}>Make an impression <ArrowUpRight/></Link></Button><Button variant="studioGhost" asChild><Link to="/work">See the difference <ArrowDown/></Link></Button></div></div><div className="hero-art"><HeroArt/></div></div><div className="hero-footer micro"><span>Serving agents, teams & studios</span><span>Scroll to explore ↓</span><span>Based in the details</span></div></section><section className="stat-band"><div className="site-width stat-inner"><p>Great photography gets attention. Great post-production gets the showing.</p><div className="stats">{[['24h','Typical first delivery'],['11k+','Frames refined'],['4.9/5','Agent rating']].map(([n,l])=><div key={n}><div className="stat-number">{n}</div><div className="micro stat-label">{l}</div></div>)}</div></div></section></>}
// Live 3D hero art: pointer moves tilt the layered image, label and caption;
// an idle float and sheen keep it moving on its own. Off for touch and reduced motion.
function HeroArt() {
  const tiltRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const visible = r.bottom > 0 && r.top < window.innerHeight;
      ty = visible ? ((e.clientX - r.left) / r.width - 0.5) * 14 : 0;
      tx = visible ? ((e.clientY - r.top) / r.height - 0.5) * -10 : 0;
    };
    const tick = () => {
      rx += (tx - rx) * 0.06;
      ry += (ty - ry) * 0.06;
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);
  return <div className="hero-art-float"><div className="hero-art-3d" ref={tiltRef}><img src={house} alt="House exterior at dusk prepared for a property listing" fetchPriority="high"/><div className="hero-art-sheen" aria-hidden="true"/><div className="hero-art-label">A considered<br/>first impression.</div><span className="photo-caption micro">8PIX / CREATIVE</span></div></div>;
}
export function SectionHeading({number,label,title,description}:{number:string;label:string;title:React.ReactNode;description?:string}){return <div className="section-heading"><div><div className="section-kicker micro"><span>{number}</span><span>{label}</span></div><h2 className="display-title">{title}</h2></div>{description&&<p className="section-intro">{description}</p>}</div>}
export function ServicesSection(){const services=[{n:'01',name:'Interior edits',copy:'Clean, correct, and compose every room so buyers feel the space before they ever step inside.',tags:['Natural window pulls','Perspective correction','Styling & decluttering'],image:interior},{n:'02',name:'Exterior edits',copy:'Make the approach, facade, and setting work harder with precise color, sky, and landscape refinement.',tags:['Sky & weather replacement','Lawn and landscape polish','Architectural detail'],image:exterior},{n:'03',name:'Day-to-dusk',copy:'Turn one well-framed capture into the image that stops the scroll and anchors the entire listing.',tags:['Believable twilight light','Window illumination','Atmosphere with restraint'],image:dusk}];return <section className="section paper"><div className="site-width"><SectionHeading number="01" label="The service" title={<>More than <em>retouching.</em></>} description="Our job is not to make a property look different. It is to make the right things impossible to miss."/><div className="service-list">{services.map(s=><article className="service-item" key={s.n}><span className="service-number">{s.n}</span><h3>{s.name}</h3><p>{s.copy}</p><div className="service-tags">{s.tags.map(t=><div key={t}>{t}</div>)}</div><img src={s.image} alt={`${s.name} property editing example`} loading="lazy"/></article>)}</div><p className="package-note">8pix Creative provides professional real estate photo and video editing services. Photography is not included.</p></div></section>}
const panoramaExamples = [
  { title: 'Panoramic interior', context: 'Interior', src: panoramaInterior, alt: 'Wide panoramic view across a bright open-plan living room and kitchen' },
  { title: 'Residential panorama', context: 'Residential', src: panoramaResidential, alt: 'Panoramic view of a residential street and homes' },
  { title: 'Commercial panorama', context: 'Commercial', src: panoramaCommercial, alt: 'Wide-angle view of a modern glass commercial building' },
];
export function PanoramaSection(){
  const [viewer,setViewer]=useState<ViewerMedia|null>(null);
  return <section className="section panorama-section"><div className="site-width"><SectionHeading number="02" label="Panorama editing" title={<>The whole view,<br/><em>beautifully balanced.</em></>} description="Panorama editing keeps the complete interior or exterior in frame, with a consistent, listing-ready finish."/><div className="panorama-grid">{panoramaExamples.map(item=><article className="panorama-item" key={item.title}><button type="button" className="media-button" onClick={()=>setViewer({kind:'photo',src:item.src,title:item.title,category:'Panorama editing'})} aria-label={`View ${item.title} enlarged`}><img src={item.src} alt={item.alt} loading="lazy"/></button><div className="work-meta micro"><span>Panorama edit</span><span>{item.context}</span></div><h3>{item.title}</h3></article>)}</div><MediaViewer item={viewer} onClose={()=>setViewer(null)}/></div></section>
}
export function WorkSection(){return <section className="section"><div className="site-width"><SectionHeading number="02" label="Selected frames" title={<>The listing <em>starts here.</em></>} description="A few examples of how restraint, light, and a sharp eye change the read of a room. Click any photo to view it enlarged."/><CuratedPhotos/><div className="work-cta"><span>A sharper edit changes the story.</span><Button variant="studioGhost" asChild><Link to="/contact" search={{package:'custom'}}>See what we can do <ArrowUpRight/></Link></Button></div></div></section>}
export function StandardSection(){return <section className="section"><div className="site-width standard-grid"><div><div className="section-kicker micro"><span>03</span><span>The standard</span></div><h2 className="display-title">Polished,<br/><em>never plastic.</em></h2><p className="section-intro">The best edit is the one you do not notice — until you notice the image is the one everyone saves. We work with the existing light, material, and point of view. No presets. No shortcuts. No inflated promises.</p><ol className="standard-list">{['Human eye on every frame','Consistent across the set','Built for the listing deadline','Clear, responsive communication'].map((t,i)=><li key={t}><span>0{i+1}</span>{t}</li>)}</ol></div><div><img className="standard-image" src={dining} alt="Bright dining room with kitchen and garden views" loading="lazy"/><div className="field-note"><span className="micro">Field note / 001</span><p>“The edit gave the room its quiet confidence.”</p><span className="micro">Marin C. / Listing agent, SF</span></div></div></div></section>}
export function RhythmSection(){return <section className="section paper"><div className="site-width"><div className="section-kicker micro"><span>04</span><span>The rhythm</span></div><h2 className="display-title">From camera roll to <em>ready to list.</em></h2><div className="rhythm-grid">{[['Send the set','Choose your package and share your captures, or reach us directly on WhatsApp.'],['We refine','A dedicated editor works the full set for consistency, atmosphere, and the way the property actually feels.'],['You launch','Receive polished, listing-ready files on the agreed deadline — with revisions handled without the runaround.']].map(([t,p],i)=><article key={t}><span className="service-number">0{i+1}</span><h3>{t}</h3><p>{p}</p></article>)}</div></div></section>}
export function PackagesSection(){
  const included=['Standard real-estate photo editing','Interior & exterior editing','HDR blending & exposure correction','Colour correction & image balancing','Perspective correction'];
  return <section className="section pricing-section"><div className="site-width">
    <SectionHeading number="05" label="Editing packages" title={<>A sharper listing.<br/><em>A clear price.</em></>} description="From your first listing to your next hundred. Choose the editing package that fits your set."/>
    <div className="package-grid">{packages.map(p=><article key={p.id} className={`package-card ${p.id==='professional'?'featured':''}`}>
      {p.id==='professional'&&<span className="package-badge micro">For regular workflows</span>}
      <h3 className="package-name micro">{p.name}</h3><div className="package-price">${p.price}<small>/ package</small></div>
      <p className="package-photos">Up to {p.photos} photos</p><p className="package-best">{p.best}</p>
      <ul className="package-features">{[...included,`${p.revisions} revision ${p.revisions===1?'round':'rounds'}`,p.delivery].map(feature=><li key={feature}><Check aria-hidden="true"/>{feature}</li>)}</ul>
      <Button variant={p.id==='professional'?'studio':'studioOutline'} asChild><Link to="/contact" search={{package:p.id}}>Select {p.name} <ArrowUpRight/></Link></Button>
    </article>)}</div>
    <p className="package-note">Professional real-estate photo editing only. Photography is not included. Day-to-dusk and object removal are optional paid extras.</p>
    <section className="pricing-subsection" aria-labelledby="additional-services-title">
      <div className="pricing-subsection-heading"><div><div className="section-kicker micro"><span>01</span><span>Optional extras</span></div><h3 id="additional-services-title" className="pricing-subsection-title">Additional Services</h3></div><p className="section-intro">Add specialist editing when your project calls for it.</p></div>
      <dl className="pricing-services-list">{additionalServices.map(item=><div key={item.name}><dt>{item.name}</dt><dd>{item.price}</dd></div>)}</dl>
      <p className="pricing-note">Final prices depend on project complexity and requirements.</p>
    </section>
    <section className="pricing-subsection volume-section" aria-labelledby="volume-pricing-title">
      <div className="pricing-subsection-heading"><div><div className="section-kicker micro"><span>02</span><span>Eligible standard per-image orders</span></div><h3 id="volume-pricing-title" className="pricing-subsection-title">Volume &amp; Recurring Client Pricing</h3></div></div>
      <dl className="volume-tiers">{volumeTiers.map(tier=><div key={tier.range}><dt>{tier.range}</dt><dd>{tier.rate}</dd></div>)}</dl>
      <p className="pricing-note">Discounts apply to eligible standard per-image editing orders and are not automatically combined with fixed packages or specialised add-ons.</p>
    </section>
    <section className="partnership-section" aria-labelledby="partnership-title">
      <div className="partnership-copy"><div className="section-kicker micro"><span>03</span><span>Monthly partnerships</span></div><h3 id="partnership-title" className="pricing-subsection-title">Need a Reliable Editing Partner?</h3><p>Photographers, real-estate agencies and editing studios can arrange recurring monthly production agreements.</p></div>
      <div className="partnership-details"><ul>{['Consistent editing style','Agreed monthly production capacity','Priority workflow arrangements','Dedicated client communication','Custom volume-based pricing'].map(item=><li key={item}><Check aria-hidden="true"/>{item}</li>)}</ul><Button variant="studio" asChild><Link to="/contact" search={{package:'custom'}}>Request a Custom Quote <ArrowUpRight/></Link></Button></div>
    </section>
  </div></section>
}
