
import { describe, expect, it } from 'vitest';
import {
  additionalServices,
  packages,
  requestSchema,
  volumeTiers,
} from '@/lib/8pix';
import { packagesJsonLd } from '@/lib/page-head';

describe('8pix editing package rules', () => {
  it('Starter is $25 for up to 40 photos, one revision, and 24–48-hour delivery', () => {
    expect(packages[0]).toMatchObject({
      price: 25,
      photos: 40,
      revisions: 1,
      turnaround: '24–48 hours',
      delivery: '24–48-hour delivery',
    });
  });

  it('Professional is $60 for up to 100 photos, two revisions, and priority 24-hour processing', () => {
    expect(packages[1]).toMatchObject({
      price: 60,
      photos: 100,
      revisions: 2,
      turnaround: '24 hours',
      delivery: 'Priority processing · target 24-hour delivery',
    });
  });

  it('Premium remains $120 for up to 200 photos, two revisions, and an agreed delivery schedule', () => {
    expect(packages[2]).toMatchObject({
      price: 120,
      photos: 200,
      revisions: 2,
      turnaround: 'Priority',
      delivery: 'Priority production scheduling · agreed delivery schedule',
    });
  });

  it('does not bundle day-to-dusk or object-removal allowances in packages', () => {
    for (const pkg of packages) {
      expect(pkg).not.toHaveProperty('dusk');
      expect(pkg).not.toHaveProperty('removal');
    }
  });

  const request = {
    full_name: 'Test Client',
    company: 'Agency',
    email: 'client@example.com',
    phone: '+254700000000',
    photo_count: 201,
    editing_type: 'Interior editing',
    instructions: '',
    turnaround: '24 hours',
  };

  it('rejects requests exceeding a selected package on the shared server validation', () => {
    expect(
      requestSchema.safeParse({
        ...request,
        package: 'premium',
      }).success
    ).toBe(false);
  });

  it('allows a custom workflow exceeding 200 images', () => {
    expect(
      requestSchema.safeParse({
        ...request,
        package: 'custom',
      }).success
    ).toBe(true);
  });

  it('lists every requested additional service and price', () => {
    expect(additionalServices).toEqual([
      { name: 'Day-to-dusk editing', price: 'From $4.50/photo' },
      { name: 'Minor object removal', price: 'From $2' },
      { name: 'Complex object removal', price: 'Custom quotation' },
      { name: 'Virtual staging', price: 'From $18/room' },
      { name: 'Background replacement', price: 'From $5' },
      { name: '2D floor plans', price: 'From $15' },
      { name: 'Video editing', price: 'Custom quotation' },
    ]);
  });

  it('shows the five requested volume pricing bands', () => {
    expect(volumeTiers).toEqual([
      { range: '1–99 images', rate: 'Standard rate' },
      { range: '100–299 images', rate: '5% discount' },
      { range: '300–599 images', rate: '10% discount' },
      { range: '600–999 images', rate: '15% discount' },
      { range: '1,000+ images', rate: 'Custom quotation' },
    ]);
  });
});

describe('package structured data', () => {
  it('has one Product per package, each with an image and the production offer URL', () => {
    expect(packagesJsonLd).toHaveLength(3);

    for (const product of packagesJsonLd) {
      expect(product['image']).toMatch(/^https:\/\/.+\.jpg$/);

      const offers = product['offers'] as Record<string, unknown>;

      expect(offers['url']).toBe(
        'https://8pixcreatives.org/packages'
      );
    }
  });

  it('describes the revised package contents without retired bundled extras', () => {
    for (const product of packagesJsonLd) {
      expect(product['description']).not.toContain('object removals');
      expect(product['description']).not.toContain('day-to-dusk edits');
    }
  });
});
