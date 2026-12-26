import { Leaf, Compass, Users, CarFront } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { useReveal } from '../hooks/useReveal';

const ICONS = [Compass, Leaf, Users, CarFront];

export function AboutSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#FAF6EE]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial layered photography */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden rounded-[6px] bg-[#E8DFCE] shadow-[0_18px_45px_rgba(43,33,26,0.12)]">
                <img
                  src="/images/exterior-entrance.webp"
                  alt="Bel-ami red doorway entrance framed by bougainvillea and potted palms on La Bourdonnais Street, White Town"
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="col-span-5 -mb-6 sm:-mb-10 overflow-hidden rounded-[6px] bg-[#E8DFCE] border-4 border-[#FAF6EE] shadow-[0_18px_40px_rgba(43,33,26,0.14)]">
                <img
                  src="/images/hero-interior.webp"
                  alt="Vintage green leather armchairs and ochre cushions beside Bel-ami's lotus mural"
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <p className="mt-10 sm:mt-14 text-[12px] tracking-[0.06em] text-[#5C4E42] flex items-center gap-2">
              <span className="inline-block w-8 h-px bg-[#A8543F]" aria-hidden="true" />
              2, La Bourdonnais Street · White Town, Puducherry
            </p>
          </div>

          {/* Editorial copy */}
          <div className="lg:col-span-6 lg:pl-4">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A8543F] font-medium mb-4">
              Our Table in White Town
            </span>

            <h2 className="text-[2.25rem] sm:text-[2.85rem] leading-[1.12] text-[#2B211A] mb-6">
              Where Pondicherry’s <em className="italic text-[#465B3A]">French, Creole</em> &amp;{' '}
              Vietnamese kitchens meet.
            </h2>

            <div className="space-y-4 text-[15px] leading-[1.76] text-[#4C3F35]">
              <p>
                Step through the vermilion doorway on La Bourdonnais Street and climb to the first
                floor. Bel-ami opens into a calm, sunlit bistro shaped by Pondicherry’s layered
                heritage — white-washed walls, perforated jali screens, deep olive armchairs, and a
                hand-painted lotus mural.
              </p>
              <p>
                Our menu moves gently across three traditions that belong naturally together in
                Pondicherry: crisp Vietnamese <em>chayo</em> and herb-forward <em>bo bun</em> bowls,
                comforting Creole coconut curries such as <em>Bouillabaisse Pondichérienne</em> and{' '}
                <em>Assiette Pondichérienne</em>, and classic French plates from{' '}
                <em>Mousse au chocolat</em> to salted-caramel <em>Pain perdu</em>.
              </p>
              <p>
                Regulars speak warmly of the unhurried pace, generous vegetarian choices, and
                attentive hospitality — whether you stop by for a quiet lunch for two, a family
                gathering, or an easy evening meal in the French Quarter.
              </p>
            </div>

            {/* Verified highlights grid */}
            <div className="mt-10 pt-8 border-t border-[#DDD3C2] grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {CAFE_INFO.verifiedHighlights.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#E6ECE1] text-[#465B3A] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans text-[13.5px] font-semibold text-[#2B211A] tracking-[0.01em]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-[1.5] text-[#5C4E42]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
