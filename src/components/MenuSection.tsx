import { useMemo, useState } from 'react';
import { Eye, Sparkles, Phone } from 'lucide-react';
import {
  CAFE_INFO,
  GUEST_MENTIONED_DISHES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from '../data/cafeData';
import { useReveal } from '../hooks/useReveal';

interface MenuSectionProps {
  onOpenPrintedMenu: () => void;
}

function DietaryBadge({ tag }: { tag: DietaryTag }) {
  if (tag === 'veg') {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-medium tracking-[0.06em] uppercase bg-[#E6ECE1] text-[#34462A]"
        title="Vegetarian"
      >
        <span className="w-2 h-2 rounded-[2px] border border-[#34462A] flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-[#34462A]" />
        </span>
        Veg
      </span>
    );
  }
  if (tag === 'veg-option') {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-medium tracking-[0.06em] uppercase bg-[#E6ECE1] text-[#34462A]"
        title="Vegetarian or vegan option available"
      >
        <span className="w-2 h-2 rounded-[2px] border border-[#34462A] flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-[#34462A]" />
        </span>
        Veg / Vegan Opt.
      </span>
    );
  }
  if (tag === 'contains-eggs') {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-medium tracking-[0.06em] uppercase bg-[#F3E9D8] text-[#6B4A23]"
        title="Contains eggs"
      >
        Contains Eggs
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-medium tracking-[0.06em] uppercase bg-[#F3E4DE] text-[#8C4130]"
      title="Non-vegetarian"
    >
      <span className="w-2 h-2 rounded-[2px] border border-[#8C4130] flex items-center justify-center">
        <span className="w-1 h-1 rounded-full bg-[#8C4130]" />
      </span>
      Non-Veg
    </span>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group h-full flex flex-col bg-[#FAF6EE] border border-[#DDD3C2]/90 rounded-[8px] overflow-hidden transition-all duration-300 hover:border-[#465B3A]/50 hover:shadow-[0_14px_32px_rgba(43,33,26,0.07)]">
      {item.image && (
        <div className="relative overflow-hidden bg-[#E8DFCE] aspect-[16/10]">
          <img
            src={item.image}
            alt={item.imageAlt ?? item.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#1E1712]/72 backdrop-blur-xs text-[#FAF6EE] text-[10px] tracking-[0.08em] uppercase">
            Verified Photo
          </span>
        </div>
      )}

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <DietaryBadge tag={item.dietary} />
          {item.price !== undefined && (
            <span className="font-serif text-[1.3rem] font-semibold text-[#2B211A] tabular-nums shrink-0 leading-none">
              ₹{item.price}
            </span>
          )}
        </div>

        <h3 className="font-serif text-[1.38rem] leading-[1.22] text-[#2B211A] group-hover:text-[#34462A] transition-colors mt-1">
          {item.name}
        </h3>

        {item.description && (
          <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5C4E42] flex-1">
            {item.description}
          </p>
        )}

        {item.variants && item.variants.length > 0 && (
          <div className="mt-4 pt-3 border-t border-dashed border-[#DDD3C2] flex flex-wrap gap-x-4 gap-y-1.5">
            {item.variants.map((variant) => (
              <div key={variant.label} className="inline-flex items-baseline gap-1.5 text-[13px]">
                <span className="text-[#5C4E42]">{variant.label}</span>
                <span className="font-serif font-semibold text-[1.08rem] text-[#2B211A] tabular-nums">
                  ₹{variant.price}
                </span>
              </div>
            ))}
          </div>
        )}

        {item.addOn && (
          <p className="mt-3 text-[12px] italic text-[#A8543F]">Add on: {item.addOn}</p>
        )}
      </div>
    </article>
  );
}

export function MenuSection({ onOpenPrintedMenu }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const { ref, isVisible } = useReveal();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchVeg = !vegOnly || item.dietary === 'veg' || item.dietary === 'veg-option';
      return matchCat && matchVeg;
    });
  }, [activeCategory, vegOnly]);

  const sectionsToRender = useMemo(() => {
    const order: Array<Exclude<MenuCategory, 'all'>> = ['entrees', 'mains', 'desserts'];
    const labels: Record<Exclude<MenuCategory, 'all'>, { en: string; fr: string }> = {
      entrees: { en: 'Starters', fr: 'Entrées' },
      mains: { en: 'Mains', fr: 'Plats' },
      desserts: { en: 'Sweet Bites', fr: 'Plaisirs Sucrées' },
    };

    return order
      .map((cat) => ({
        id: cat,
        ...labels[cat],
        items: filteredItems.filter((i) => i.category === cat),
      }))
      .filter((s) => s.items.length > 0);
  }, [filteredItems]);

  return (
    <section id="menu" className="relative py-20 sm:py-28 bg-[#F2ECE0] border-y border-[#DDD3C2]/70">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A8543F] font-medium mb-3">
              La Carte · Verified Menu (Jan 2025)
            </span>
            <h2 className="text-[2.3rem] sm:text-[3rem] leading-[1.08] text-[#2B211A]">
              Explore the <em className="italic text-[#465B3A]">Digital Menu</em>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.68] text-[#5C4E42]">
              Every dish and INR price below is transcribed directly from Bel-ami’s printed menu
              card. Prices and seasonal availability may occasionally change in-store.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenPrintedMenu}
            className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#465B3A]/40 bg-[#FAF6EE] text-[#34462A] text-[13px] font-medium hover:bg-[#465B3A] hover:text-[#FAF6EE] transition-colors shadow-xs"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            View Original Printed Menu
          </button>
        </div>

        {/* Category Filter Tabs & Veg Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-10 border-b border-[#DDD3C2]">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#465B3A] text-[#FAF6EE] shadow-sm'
                      : 'bg-[#FAF6EE] text-[#4C3F35] border border-[#DDD3C2] hover:border-[#465B3A]/50 hover:text-[#2B211A]'
                  }`}
                >
                  {cat.french ? (
                    <>
                      <span className="font-serif italic text-[14.5px] mr-1">{cat.french}</span>
                      <span className="opacity-80 text-[12px]">· {cat.label}</span>
                    </>
                  ) : (
                    cat.label
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((prev) => !prev)}
            aria-pressed={vegOnly}
            className={`self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12.5px] font-medium border transition-colors ${
              vegOnly
                ? 'bg-[#E6ECE1] border-[#465B3A] text-[#34462A]'
                : 'bg-[#FAF6EE] border-[#DDD3C2] text-[#4C3F35] hover:border-[#465B3A]/60'
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-[2px] border flex items-center justify-center ${
                vegOnly ? 'border-[#34462A]' : 'border-[#5C4E42]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${vegOnly ? 'bg-[#34462A]' : 'bg-transparent'}`}
              />
            </span>
            Veg / Vegan Options
          </button>
        </div>

        {/* Grouped Menu Grids */}
        {sectionsToRender.length === 0 ? (
          <div className="py-12 text-center bg-[#FAF6EE] rounded-[8px] border border-[#DDD3C2]">
            <p className="font-serif text-[1.4rem] text-[#2B211A]">
              No strictly vegetarian items in this category.
            </p>
            <p className="mt-1 text-[13.5px] text-[#5C4E42]">
              Switch off the vegetarian filter to view our French sweet bites (which contain eggs)
              or explore another category.
            </p>
            <button
              type="button"
              onClick={() => setVegOnly(false)}
              className="mt-4 px-5 py-2 rounded-full bg-[#465B3A] text-[#FAF6EE] text-[13px] font-medium hover:bg-[#34462A] transition-colors"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {sectionsToRender.map((group) => (
              <div key={group.id}>
                <div className="flex items-baseline gap-3 mb-6">
                  <h3 className="font-serif text-[1.75rem] sm:text-[2rem] text-[#2B211A]">
                    <span className="italic text-[#465B3A]">{group.fr}</span>
                    <span className="mx-2 text-[#A8543F] text-[1.25rem]">—</span>
                    <span>{group.en}</span>
                  </h3>
                  <span className="flex-1 h-px bg-[#DDD3C2]" aria-hidden="true" />
                  <span className="text-[11.5px] uppercase tracking-[0.14em] text-[#5C4E42] tabular-nums">
                    {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {group.items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Guest-mentioned specials & note */}
        <div className="mt-12 p-6 sm:p-7 rounded-[8px] bg-[#FAF6EE] border border-[#DDD3C2] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#465B3A] font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Also Mentioned by Guests &amp; Chalkboard
            </div>
            <p className="text-[13.5px] text-[#5C4E42] mb-3">
              Rotating specials, beverages, and soups noted on Google Maps reviews and Bel-ami’s
              in-store chalkboard (pricing &amp; daily availability vary):
            </p>
            <div className="flex flex-wrap gap-2">
              {GUEST_MENTIONED_DISHES.map((dish) => (
                <span
                  key={dish}
                  className="px-3 py-1 rounded-full text-[12px] bg-[#F2ECE0] border border-[#DDD3C2] text-[#3F342C]"
                >
                  {dish}
                </span>
              ))}
            </div>
          </div>

          <a
            href={`tel:${CAFE_INFO.contact.phoneRaw}`}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2B211A] text-[#FAF6EE] text-[13px] font-medium hover:bg-[#465B3A] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Ask Today’s Specials
          </a>
        </div>
      </div>
    </section>
  );
}
