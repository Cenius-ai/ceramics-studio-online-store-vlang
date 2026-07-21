import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Terra & Kiln Ceramics Studio',
  description: 'Meet the hands behind the wheel. Learn about our process, values, and the mountain studio where every piece is born.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero block */}
      <section className="bg-card px-6 lg:px-12 py-16 lg:py-24 border-b border-border">
        <div className="max-w-2xl">
          <p className="font-body text-sm font-medium text-accent uppercase tracking-widest mb-4">
            Our Story
          </p>
          <h1 className="font-heading text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
            Clay, fire,<br />
            <span className="text-accent">and patience</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-lg leading-relaxed">
            Terra &amp; Kiln was born in a converted barn at the foot of the Blue Ridge Mountains.
            Since 2018, we have been shaping stoneware that feels as good in your hands as it looks on your table.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="px-6 lg:px-12 py-14 lg:py-20 bg-background border-b border-border">
        <div className="max-w-2xl space-y-6">
          <h2 className="font-heading text-2xl font-bold text-foreground">From earth to table</h2>
          <div className="font-body text-base text-muted-foreground leading-relaxed space-y-4">
            <p>
              Every Terra &amp; Kiln piece begins as a lump of stoneware clay sourced from the
              Carolinas. It is thrown on a wheel, trimmed by hand, and left to dry slowly — sometimes
              for a week or more — before its first firing.
            </p>
            <p>
              After the bisque firing, each piece is dipped, poured, or brushed with glazes we mix in
              small batches from raw minerals. The second firing reaches over 2,200°F, and the kiln
              cools for two full days before we open the door.
            </p>
            <p>
              What emerges is never exactly what we expected — and that is the point. The kiln
              atmosphere, the clay body, and the glaze chemistry combine in ways no computer can
              predict. Every piece is a collaboration between maker and material.
            </p>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="px-6 lg:px-12 py-14 lg:py-20 bg-muted border-b border-border">
        <div className="max-w-2xl space-y-8">
          <h2 className="font-heading text-2xl font-bold text-foreground">What we believe</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Slow craft</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                We make fewer pieces, with more attention. No production line, no quotas — just
                focused work that honors the material.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Lasting objects</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Stoneware fired to maturity lasts generations. We design forms that outlive trends
                and glazes that deepen with use.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Local materials</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Our clay comes from within 200 miles of the studio. We know the people who mine,
                process, and deliver it.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Zero waste kiln</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Every firing is packed full. Reclaimed clay is wedged back into the cycle. Broken
                pieces are crushed into grog for texture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Studio visit */}
      <section className="px-6 lg:px-12 py-14 lg:py-20 bg-card border-b border-border">
        <div className="max-w-2xl space-y-6">
          <h2 className="font-heading text-2xl font-bold text-foreground">Visit the studio</h2>
          <p className="font-body text-base text-muted-foreground leading-relaxed">
            Our studio is open to visitors on Saturdays from 10am to 4pm. Stop by to watch
            throwing demonstrations, browse the full collection, and pick up pieces that never
            make it to the website.
          </p>
          <address className="font-body text-sm text-muted-foreground not-italic leading-relaxed">
            472 Blue Ridge Hollow Road<br />
            Asheville, North Carolina 28804<br />
            <a href="mailto:hello@terraandkiln.com" className="text-accent hover:underline">
              hello@terraandkiln.com
            </a>
          </address>
        </div>
      </section>
    </div>
  );
}
