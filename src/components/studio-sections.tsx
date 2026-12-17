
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
import dining from '@/assets/canva-21.jpg';
import panoramaInterior from '@/assets/panorama/interior-panorama.jpg';
import panoramaResidential from '@/assets/panorama/residential-panorama.jpg';
import panoramaCommercial from '@/assets/panorama/commercial-panorama.jpg';

export function Hero() {
  return (
    <>
      <section className="hero site-width">
        <div className="hero-grid">
          <div>
            <div className="eyebrow micro">Real estate post-production studio</div>

            <h1>
              Better property visuals.
              <em> Better first impressions.</em>
            </h1>

            <p className="hero-copy">
              Your photographs deserve a finishing touch that makes every
              property stand out. We transform raw real estate images and
              footage into polished, listing-ready visuals for photographers,
              agents and property marketing teams.
            </p>

            <div className="hero-actions">
              <Button variant="studio" asChild>
                <Link to="/contact" search={{ package: 'custom' }}>
                  Start a project <ArrowUpRight />
                </Link>
              </Button>

              <Button variant="studioGhost" asChild>
                <Link to="/work">
                  Explore our work <ArrowDown />
                </Link>
              </Button>
            </div>

            <p className="micro hero-support">
              Professional editing. Clear communication. Reliable delivery.
            </p>
          </div>

          <div className="hero-art">
            <HeroArt />
          </div>
        </div>

        <div className="hero-footer micro">
          <span>For photographers & agencies</span>
          <span>Photo & video editing</span>
          <span>Built around your workflow</span>
        </div>
      </section>

      <section className="stat-band">
        <div className="site-width stat-inner">
          <p>
            You capture the property. We refine the presentation.
          </p>

          <div className="stats">
            {[
              ['01', 'Interior & exterior editing'],
              ['02', 'Photo enhancement'],
              ['03', 'Video post-production'],
            ].map(([number, label]) => (
              <div key={number}>
                <div className="stat-number">{number}</div>
                <div className="micro stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function HeroArt() {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = tiltRef.current;
    if (!element) return;

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce), (hover: none)'
      ).matches
    ) {
      return;
    }

    let rotateX = 0;
    let rotateY = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;

    const handlePointer = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();

      const visible =
        bounds.bottom > 0 && bounds.top < window.innerHeight;

      targetY = visible
        ? ((event.clientX - bounds.left) / bounds.width - 0.5) * 12
        : 0;

      targetX = visible
        ? ((event.clientY - bounds.top) / bounds.height - 0.5) * -8
        : 0;
    };

    const animate = () => {
      rotateX += (targetX - rotateX) * 0.06;
      rotateY += (targetY - rotateY) * 0.06;

      element.style.transform =
        `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointer);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-art-float">
      <div className="hero-art-3d" ref={tiltRef}>
        <img
          src={house}
          alt="Edited residential property exterior"
          fetchPriority="high"
        />

        <div className="hero-art-sheen" aria-hidden="true" />

        <div className="hero-art-label">
          Every detail.
          <br />
          Considered.
        </div>

        <span className="photo-caption micro">8PIX / CREATIVE</span>
      </div>
    </div>
  );
}

export function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-kicker micro">
          <span>{number}</span>
          <span>{label}</span>
        </div>

        <h2 className="display-title">{title}</h2>
      </div>

      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}

export function ServicesSection() {
  const services = [
    {
      n: '01',
      name: 'Interior photo editing',
      copy:
        'Carefully balanced interiors with natural-looking light, accurate colours and clean architectural lines.',
      tags: [
        'HDR blending',
        'Window pulls',
        'Perspective correction',
        'Colour balancing',
      ],
      image: interior,
    },
    {
      n: '02',
      name: 'Exterior photo editing',
      copy:
        'Refined exterior images that present the property, surroundings and architectural details clearly.',
      tags: [
        'Sky replacement',
        'Landscape enhancement',
        'Colour correction',
        'Detail refinement',
      ],
      image: exterior,
    },
    {
      n: '03',
      name: 'Day-to-dusk editing',
      copy:
        'Create an inviting twilight atmosphere while maintaining believable lighting and architectural detail.',
      tags: [
        'Twilight conversion',
        'Window illumination',
        'Sky enhancement',
        'Natural atmosphere',
      ],
      image: dusk,
    },
  ];

  return (
    <section className="section paper">
      <div className="site-width">
        <SectionHeading
          number="01"
          label="What we do"
          title={<>Editing that makes <em>the difference.</em></>}
          description="We help property professionals present their listings with polished, consistent and carefully finished visual content."
        />

        <div className="service-list">
          {services.map((service) => (
            <article className="service-item" key={service.n}>
              <span className="service-number">{service.n}</span>

              <h3>{service.name}</h3>

              <p>{service.copy}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <div key={tag}>{tag}</div>
                ))}
              </div>

              <img
                src={service.image}
                alt={`${service.name} example`}
                loading="lazy"
              />
            </article>
          ))}
        </div>

        <p className="package-note">
          8pix Creative provides real estate photo and video editing.
          We work with images and footage supplied by clients. Property
          photography and on-site shoots are not included.
        </p>
      </div>
    </section>
  );
}

const panoramaExamples = [
  {
    title: 'Panoramic interior',
    context: 'Interior',
    src: panoramaInterior,
    alt: 'Wide panoramic interior view',
  },
  {
    title: 'Residential panorama',
    context: 'Residential',
    src: panoramaResidential,
    alt: 'Panoramic residential property view',
  },
  {
    title: 'Commercial panorama',
    context: 'Commercial',
    src: panoramaCommercial,
    alt: 'Panoramic commercial property view',
  },
];

export function PanoramaSection() {
  const [viewer, setViewer] = useState<ViewerMedia | null>(null);

  return (
    <section className="section panorama-section">
      <div className="site-width">
        <SectionHeading
          number="02"
          label="Panorama editing"
          title={<>The complete view, <em>beautifully balanced.</em></>}
          description="Panorama editing brings wide property views together with a consistent, listing-ready finish."
        />

        <div className="panorama-grid">
          {panoramaExamples.map((item) => (
            <article className="panorama-item" key={item.title}>
              <button
                type="button"
                className="media-button"
                onClick={() =>
                  setViewer({
                    kind: 'photo',
                    src: item.src,
                    title: item.title,
                    category: 'Panorama editing',
                  })
                }
                aria-label={`View ${item.title} enlarged`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </button>

              <div className="work-meta micro">
                <span>Panorama editing</span>
                <span>{item.context}</span>
              </div>

              <h3>{item.title}</h3>
            </article>
          ))}
        </div>

        <MediaViewer
          item={viewer}
          onClose={() => setViewer(null)}
        />
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="section">
      <div className="site-width">
        <SectionHeading
          number="03"
          label="Selected work"
          title={<>A closer look at <em>the details.</em></>}
          description="Explore examples of property image editing, from interior and exterior refinement to carefully balanced lighting."
        />

        <CuratedPhotos />

        <div className="work-cta">
          <span>Have a project in mind?</span>

          <Button variant="studioGhost" asChild>
            <Link to="/contact" search={{ package: 'custom' }}>
              Discuss your project <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function StandardSection() {
  const standards = [
    'A human eye on every frame',
    'Consistent editing across the set',
    'Attention to light, colour and detail',
    'Clear and responsive communication',
  ];

  return (
    <section className="section">
      <div className="site-width standard-grid">
        <div>
          <div className="section-kicker micro">
            <span>04</span>
            <span>Our approach</span>
          </div>

          <h2 className="display-title">
            Natural results.
            <br />
            <em>Thoughtful editing.</em>
          </h2>

          <p className="section-intro">
            Good editing should improve the image without taking away
            what makes the property real. We pay attention to the
            original space, its materials, lighting and architectural
            character.
          </p>

          <ol className="standard-list">
            {standards.map((item, index) => (
              <li key={item}>
                <span>0{index + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <img
            className="standard-image"
            src={dining}
            alt="Bright dining room with natural light"
            loading="lazy"
          />

          <div className="field-note">
            <span className="micro">The 8pix approach</span>
            <p>
              Every property has its own character. Our job is to bring
              that character forward.
            </p>
            <span className="micro">DETAIL / BALANCE / CONSISTENCY</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RhythmSection() {
  const steps = [
    {
      title: 'Share your project',
      description:
        'Choose a package or request a custom quote. Send your photographs, footage and editing instructions.',
    },
    {
      title: 'We edit your content',
      description:
        'Your images are refined according to the agreed editing requirements, style and delivery schedule.',
    },
    {
      title: 'Receive your finished files',
      description:
        'Your completed files are delivered digitally. Any agreed revisions are handled through clear communication.',
    },
  ];

  return (
    <section className="section paper">
      <div className="site-width">
        <div className="section-kicker micro">
          <span>05</span>
          <span>How it works</span>
        </div>

        <h2 className="display-title">
          A straightforward process.
          <br />
          <em>From start to finish.</em>
        </h2>

        <div className="rhythm-grid">
          {steps.map((step, index) => (
            <article key={step.title}>
              <span className="service-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PackagesSection() {
  const included = [
    'Standard real-estate photo editing',
    'Interior & exterior editing',
    'HDR blending & exposure correction',
    'Colour correction & image balancing',
    'Perspective correction',
  ];

  return (
    <section className="section pricing-section">
      <div className="site-width">
        <SectionHeading
          number="06"
          label="Packages & pricing"
          title={<>Straightforward packages. <em>Clear pricing.</em></>}
          description="Choose a package that fits your current editing requirements. For larger projects and recurring workflows, request a custom quotation."
        />

        <div className="package-grid">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              className={`package-card ${pkg.id === 'professional' ? 'featured' : ''}`}
            >
              {pkg.id === 'professional' && (
                <span className="package-badge micro">
                  For regular workflows
                </span>
              )}

              <h3 className="package-name micro">{pkg.name}</h3>

              <div className="package-price">
                ${pkg.price}
                <small>/ package</small>
              </div>

              <p className="package-photos">
                Up to {pkg.photos} photos
              </p>

              <p className="package-best">{pkg.best}</p>

              <ul className="package-features">
                {[
                  ...included,
                  `${pkg.revisions} revision ${pkg.revisions === 1 ? 'round' : 'rounds'}`,
                  pkg.delivery,
                ].map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={pkg.id === 'professional' ? 'studio' : 'studioOutline'}
                asChild
              >
                <Link to="/contact" search={{ package: pkg.id }}>
                  Select {pkg.name} <ArrowUpRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>

        <p className="package-note">
          These packages cover real-estate photo editing. Photography
          and on-site property shoots are not included. Specialist
          services are priced separately.
        </p>

        <section
          className="pricing-subsection"
          aria-labelledby="additional-services-title"
        >
          <div className="pricing-subsection-heading">
            <div>
              <div className="section-kicker micro">
                <span>01</span>
                <span>Specialist editing</span>
              </div>

              <h3
                id="additional-services-title"
                className="pricing-subsection-title"
              >
                Additional services
              </h3>
            </div>

            <p className="section-intro">
              Add specialist editing when your project requires it.
            </p>
          </div>

          <dl className="pricing-services-list">
            {additionalServices.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.price}</dd>
              </div>
            ))}
          </dl>

          <p className="pricing-note">
            Final prices depend on project complexity and requirements.
          </p>
        </section>

        <section
          className="pricing-subsection volume-section"
          aria-labelledby="volume-pricing-title"
        >
          <div className="pricing-subsection-heading">
            <div>
              <div className="section-kicker micro">
                <span>02</span>
                <span>For larger editing orders</span>
              </div>

              <h3
                id="volume-pricing-title"
                className="pricing-subsection-title"
              >
                Volume & recurring client pricing
              </h3>
            </div>
          </div>

          <dl className="volume-tiers">
            {volumeTiers.map((tier) => (
              <div key={tier.range}>
                <dt>{tier.range}</dt>
                <dd>{tier.rate}</dd>
              </div>
            ))}
          </dl>

          <p className="pricing-note">
            Discounts apply to eligible standard per-image editing
            orders and are not automatically combined with fixed
            packages or specialised add-ons.
          </p>
        </section>

        <section
          className="partnership-section"
          aria-labelledby="partnership-title"
        >
          <div className="partnership-copy">
            <div className="section-kicker micro">
              <span>03</span>
              <span>Ongoing collaboration</span>
            </div>

            <h3
              id="partnership-title"
              className="pricing-subsection-title"
            >
              An editing partner for your workflow.
            </h3>

            <p>
              Photographers, real-estate agencies and editing studios
              can discuss recurring production arrangements with
              8pix Creative.
            </p>
          </div>

          <div className="partnership-details">
            <ul>
              {[
                'Consistent editing style',
                'Agreed monthly production capacity',
                'Priority workflow arrangements',
                'Dedicated client communication',
                'Custom volume-based pricing',
              ].map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <Button variant="studio" asChild>
              <Link to="/contact" search={{ package: 'custom' }}>
                Request a custom quote <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </section>
  );
}
