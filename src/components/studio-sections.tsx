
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
            <div className="eyebrow micro">
              Real estate photo & video post-production
            </div>

            <h1>
              <span className="sr-only">
                Professional real estate photo and video editing:
              </span>
              We edit.
              <em>You impress.</em>
            </h1>

            <p className="hero-copy">
              The property is already worth seeing. Our job is to make sure
              every image and video presents it at its best. Thoughtful
              real-estate editing, consistent results, and a workflow built
              around your deadlines.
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
          </div>

          <div className="hero-art">
            <HeroArt />
          </div>
        </div>

        <div className="hero-footer micro">
          <span>For photographers, agents & agencies</span>
          <span>Scroll to explore ↓</span>
          <span>Editing with intention</span>
        </div>
      </section>

      <section className="stat-band">
        <div className="site-width stat-inner">
          <p>
            Your photographs create the first impression.
            The editing helps make it count.
          </p>

          <div className="stats">
            {[
              ['PHOTO', 'Real estate photo editing'],
              ['VIDEO', 'Real estate video editing'],
              ['POST', 'Professional post-production'],
            ].map(([name, label]) => (
              <div key={name}>
                <div className="stat-number">{name}</div>
                <div className="micro stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// Interactive hero artwork. Pointer movement is disabled on touch
// devices and for visitors who prefer reduced motion.
function HeroArt() {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tiltRef.current;

    if (!el) return;

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce), (hover: none)'
      ).matches
    ) {
      return;
    }

    let rx = 0;
    let ry = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();

      const visible =
        rect.bottom > 0 && rect.top < window.innerHeight;

      ty = visible
        ? ((e.clientX - rect.left) / rect.width - 0.5) * 14
        : 0;

      tx = visible
        ? ((e.clientY - rect.top) / rect.height - 0.5) * -10
        : 0;
    };

    const tick = () => {
      rx += (tx - rx) * 0.06;
      ry += (ty - ry) * 0.06;

      el.style.transform =
        `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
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
          A better presentation.
          <br />
          A stronger first impression.
        </div>

        <span className="photo-caption micro">
          8PIX / CREATIVE
        </span>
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

      {description && (
        <p className="section-intro">{description}</p>
      )}
    </div>
  );
}

export function ServicesSection() {
  const services = [
    {
      n: '01',
      name: 'Interior editing',
      copy:
        'Present every room with balanced exposure, natural colour, and careful detail. The aim is to help viewers appreciate the space without making it look artificial.',
      tags: [
        'HDR blending',
        'Window pulls',
        'Perspective correction',
      ],
      image: interior,
    },
    {
      n: '02',
      name: 'Exterior editing',
      copy:
        'Bring attention to the property, its architecture, and its surroundings through controlled colour, sky, and landscape refinement.',
      tags: [
        'Sky enhancement',
        'Landscape refinement',
        'Architectural detail',
      ],
      image: exterior,
    },
    {
      n: '03',
      name: 'Day-to-dusk editing',
      copy:
        'Give selected exterior photographs a twilight presentation with believable lighting, balanced tones, and a carefully finished atmosphere.',
      tags: [
        'Twilight conversion',
        'Window illumination',
        'Natural-looking results',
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
          title={
            <>
              Every detail has
              <em> a purpose.</em>
            </>
          }
          description="Good editing does not change the identity of a property. It improves how the existing photographs communicate its space, light, and character."
        />

        <div className="service-list">
          {services.map((service) => (
            <article className="service-item" key={service.n}>
              <span className="service-number">
                {service.n}
              </span>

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
          8pix Creative provides real-estate photo and video
          editing and post-production. Property photography
          and on-site shoots are not included.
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
    alt:
      'Wide panoramic view across an open-plan living room and kitchen',
  },
  {
    title: 'Residential panorama',
    context: 'Residential',
    src: panoramaResidential,
    alt:
      'Panoramic view of a residential street and homes',
  },
  {
    title: 'Commercial panorama',
    context: 'Commercial',
    src: panoramaCommercial,
    alt:
      'Wide-angle view of a modern commercial building',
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
          title={
            <>
              The whole view,
              <br />
              <em>beautifully balanced.</em>
            </>
          }
          description="Panorama editing brings the complete interior or exterior into view, with a consistent finish that is ready for property marketing."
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
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                />
              </button>

              <div className="work-meta micro">
                <span>Panorama edit</span>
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
          number="02"
          label="Selected work"
          title={
            <>
              The difference is
              <em> in the details.</em>
            </>
          }
          description="Explore selected examples of real-estate editing. Each image demonstrates how exposure, colour, perspective, and detail contribute to the final presentation."
        />

        <CuratedPhotos />

        <div className="work-cta">
          <span>Thoughtful editing. Consistent presentation.</span>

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
  return (
    <section className="section">
      <div className="site-width standard-grid">
        <div>
          <div className="section-kicker micro">
            <span>03</span>
            <span>Our standard</span>
          </div>

          <h2 className="display-title">
            Polished,
            <br />
            <em>never plastic.</em>
          </h2>

          <p className="section-intro">
            A property photograph should still feel like the
            property itself. We focus on natural-looking
            results, consistent editing, and details that
            support the original capture.
          </p>

          <ol className="standard-list">
            {[
              'Careful attention to every frame',
              'Consistent colour across the set',
              'Editing aligned with the agreed deadline',
              'Clear and responsive communication',
            ].map((item, index) => (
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
            alt="Bright dining room with kitchen and garden views"
            loading="lazy"
          />

          <div className="field-note">
            <span className="micro">
              The 8pix approach
            </span>

            <p>
              Preserve the character of the property.
              Refine the way it is presented.
            </p>

            <span className="micro">
              REAL ESTATE POST-PRODUCTION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RhythmSection() {
  const steps = [
    {
      title: 'Send your photographs',
      description:
        'Choose a package, share your images and instructions, and tell us what the project requires.',
    },
    {
      title: 'We edit your set',
      description:
        'Your photographs go through the agreed editing workflow, with attention to consistency, colour, exposure, and presentation.',
    },
    {
      title: 'Receive your finished files',
      description:
        'Your edited files are delivered according to the agreed package or project schedule. Revisions are handled within the package terms.',
    },
  ];

  return (
    <section className="section paper">
      <div className="site-width">
        <div className="section-kicker micro">
          <span>04</span>
          <span>How it works</span>
        </div>

        <h2 className="display-title">
          From raw files to
          <em> ready to list.</em>
        </h2>

        <div className="rhythm-grid">
          {steps.map((step, index) => (
            <article key={step.title}>
              <span className="service-number">
                0{index + 1}
              </span>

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
          number="05"
          label="Editing packages"
          title={
            <>
              A sharper listing.
              <br />
              <em>A clear price.</em>
            </>
          }
          description="Choose an editing package that matches your project. For larger sets, specialised work, or recurring production, request a custom quotation."
        />

        <div className="package-grid">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              className={`package-card ${
                pkg.id === 'professional' ? 'featured' : ''
              }`}
            >
              {pkg.id === 'professional' && (
                <span className="package-badge micro">
                  For regular workflows
                </span>
              )}

              <h3 className="package-name micro">
                {pkg.name}
              </h3>

              <div className="package-price">
                ${pkg.price}
                <small>/ package</small>
              </div>

              <p className="package-photos">
                Up to {pkg.photos} photos
              </p>

              <p className="package-best">
                {pkg.best}
              </p>

              <ul className="package-features">
                {[
                  ...included,
                  `${pkg.revisions} revision ${
                    pkg.revisions === 1 ? 'round' : 'rounds'
                  }`,
                  pkg.delivery,
                ].map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={
                  pkg.id === 'professional'
                    ? 'studio'
                    : 'studioOutline'
                }
                asChild
              >
                <Link
                  to="/contact"
                  search={{ package: pkg.id }}
                >
                  Select {pkg.name} <ArrowUpRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>

        <p className="package-note">
          These packages cover real-estate photo editing.
          Photography is not included. Day-to-dusk,
          object removal, virtual staging, and other
          specialist services are priced separately.
        </p>

        <section
          className="pricing-subsection"
          aria-labelledby="additional-services-title"
        >
          <div className="pricing-subsection-heading">
            <div>
              <div className="section-kicker micro">
                <span>01</span>
                <span>Optional extras</span>
              </div>

              <h3
                id="additional-services-title"
                className="pricing-subsection-title"
              >
                Additional Services
              </h3>
            </div>

            <p className="section-intro">
              Add specialist editing when your project calls for it.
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
                <span>Eligible standard per-image orders</span>
              </div>

              <h3
                id="volume-pricing-title"
                className="pricing-subsection-title"
              >
                Volume &amp; Recurring Client Pricing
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
            Discounts apply to eligible standard per-image
            editing orders and are not automatically combined
            with fixed packages or specialised add-ons.
          </p>
        </section>

        <section
          className="partnership-section"
          aria-labelledby="partnership-title"
        >
          <div className="partnership-copy">
            <div className="section-kicker micro">
              <span>03</span>
              <span>Monthly partnerships</span>
            </div>

            <h3
              id="partnership-title"
              className="pricing-subsection-title"
            >
              Need a Reliable Editing Partner?
            </h3>

            <p>
              Photographers, real-estate agencies, and
              editing studios can arrange recurring monthly
              production agreements.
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
              <Link
                to="/contact"
                search={{ package: 'custom' }}
              >
                Request a Custom Quote <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </section>
  );
}
