```tsx
import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/about')({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      'About 8pix Creative',
      'Discover 8pix Creative, our mission, our vision and our commitment to real estate media post-production.',
      '/about'
    ),
  component: About,
});

function About() {
  return (
    <main
      className="site-width"
      style={{ paddingTop: 80, paddingBottom: 100 }}
    >
      <section style={{ maxWidth: 850, marginBottom: 90 }}>
        <p className="eyebrow">WHO WE ARE</p>

        <h1
          style={{
            fontSize: 'clamp(48px, 8vw, 88px)',
            lineHeight: 1,
            marginTop: 24,
          }}
        >
          Behind every great property presentation.
        </h1>

        <p
          style={{
            fontSize: 18,
            lineHeight: 1.8,
            marginTop: 30,
            color: 'var(--muted-foreground)',
          }}
        >
          8pix Creative is a real estate media post-production studio focused
          on transforming property photographs and videos into polished,
          presentation-ready visuals.
        </p>

        <p
          style={{
            fontSize: 16,
            lineHeight: 1.8,
            marginTop: 18,
            color: 'var(--muted-foreground)',
          }}
        >
          We work with real estate photographers, agencies and property
          professionals, providing dependable editing support that helps
          them maintain consistent visual standards, manage their workload
          and meet their clients' deadlines.
        </p>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
        }}
      >
        <article
          style={{
            padding: 32,
            border: '1px solid var(--border)',
          }}
        >
          <p className="eyebrow">01 / OUR MISSION</p>

          <h2 style={{ fontSize: 36, marginTop: 20 }}>
            What drives us.
          </h2>

          <p
            style={{
              lineHeight: 1.8,
              marginTop: 18,
              color: 'var(--muted-foreground)',
            }}
          >
            To make quality real estate media editing accessible through
            dependable service, attention to detail, affordable pricing
            and efficient turnaround times.
          </p>
        </article>

        <article
          style={{
            padding: 32,
            border: '1px solid var(--border)',
          }}
        >
          <p className="eyebrow">02 / OUR VISION</p>

          <h2 style={{ fontSize: 36, marginTop: 20 }}>
            Where we're going.
          </h2>

          <p
            style={{
              lineHeight: 1.8,
              marginTop: 18,
              color: 'var(--muted-foreground)',
            }}
          >
            To become a trusted global real estate post-production partner,
            empowering photographers, agencies and property professionals
            to present properties with confidence.
          </p>
        </article>
      </section>
    </main>
  );
}
```
