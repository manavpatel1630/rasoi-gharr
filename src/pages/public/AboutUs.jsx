import { Link } from 'react-router-dom';
import { Sparkles, Globe2, Leaf, HeartHandshake, ArrowRight } from 'lucide-react';
import { PageTransition, SectionHeader, ScrollReveal } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';

export default function AboutUs() {
  const pillars = [
    {
      icon: Globe2,
      title: 'Three Native Scripts',
      desc: 'Grandmothers’ notes deserve to live in their mother tongue. Every heirloom dish is authored cleanly in English, Hindi, and Gujarati.',
    },
    {
      icon: Leaf,
      title: 'Single-Origin Honesty',
      desc: 'From Pampore saffron to Lakadong turmeric, our pantry partners directly with growers who protect native seeds and soil health.',
    },
    {
      icon: Sparkles,
      title: 'Calm Smart Kitchen',
      desc: 'Thoughtful technology should never crowd the stove. Pantry matching and voice-ready guidance keep cooking joyful and uncluttered.',
    },
    {
      icon: HeartHandshake,
      title: 'Community Preserved',
      desc: 'Every contributor shares the region, memory, and technique behind a recipe — because every recipe truly tells a story.',
    },
  ];

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-20 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D2A34A] font-semibold mb-3">
              Our Story · Est. Ahmedabad
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.08]">
              Every Recipe Tells a Story.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#E8EEE5]/82 leading-relaxed">
              Rasoi Ghar began around a worn brass spice box in Ahmedabad — born from a simple wish to document regional Indian cooking with the reverence of a food journal and the effortless clarity of a modern digital kitchen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2A34A] text-[#172B25] text-sm font-semibold hover:bg-[#E5C17A] transition-colors"
              >
                Explore Recipes <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full border border-white/25 text-[#F5F0E6] text-sm font-medium hover:border-[#D2A34A] transition-colors"
              >
                Write to Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#D2A34A]/30 shadow-2xl">
              <ImageWithFallback
                src="/images/spices.jpg"
                alt="Whole Indian spices in brass bowls"
                aspect="aspect-[4/3]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Philosophy"
          title="Built for Quiet Craft & Living Heritage"
          subtitle="Four values guide every recipe we test, every language we translate, and every jar we pack."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <ScrollReveal key={p.title} delay={idx * 0.06}>
                <div className="p-6 rounded-3xl bg-white border border-[#172B25]/8 h-full">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8EEE5] text-[#172B25] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-[#172B25] mb-2">{p.title}</h3>
                  <p className="text-sm text-[#525A52] leading-relaxed">{p.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-[#E8EEE5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#172B25] italic leading-snug">
            “A kitchen holds more history than any archive — it remembers every harvest, every grandmother’s measure, and every evening we gathered warm.”
          </p>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#7F9676] font-semibold">
            — Meera Patel, Founder & Head Culinary Director
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
