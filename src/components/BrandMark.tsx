interface BrandMarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

/**
 * Refined typographic recreation of Bel-ami's real script wordmark
 * with the signature terracotta-crimson dot over the "i".
 */
export function BrandMark({
  tone = 'dark',
  size = 'md',
  showSubtitle = true,
}: BrandMarkProps) {
  const colorClass = tone === 'light' ? 'text-[#FAF6EE]' : 'text-[#3F5530]';
  const subtitleColor = tone === 'light' ? 'text-[#E7DFD2]/85' : 'text-[#4F4338]';

  const scriptSize =
    size === 'sm'
      ? 'text-[2.05rem] leading-[0.82]'
      : size === 'lg'
        ? 'text-[4.2rem] sm:text-[5.25rem] md:text-[6.25rem] leading-[0.8]'
        : 'text-[2.5rem] leading-[0.82]';

  const dotClasses =
    size === 'sm'
      ? 'w-[4.5px] h-[4.5px] -top-[2px] -right-[1px]'
      : size === 'lg'
        ? 'w-[9px] h-[9px] sm:w-[11px] sm:h-[11px] top-[3px] right-[2px]'
        : 'w-[5.5px] h-[5.5px] -top-[1px] right-[0px]';

  const subtitleSize =
    size === 'sm'
      ? 'text-[8.5px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[11px] sm:text-[12px] tracking-[0.28em]'
        : 'text-[9.5px] tracking-[0.24em]';

  return (
    <span className="inline-flex flex-col items-start select-none">
      <span
        className={`relative inline-block pr-1.5 font-normal ${colorClass} ${scriptSize}`}
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Bel-am
        <span className="relative inline-block">
          <span aria-hidden="true">ı</span>
          <span
            aria-hidden="true"
            className={`absolute rounded-full bg-[#A83E35] ${dotClasses}`}
          />
        </span>
        <span className="sr-only">Bel-ami</span>
      </span>
      {showSubtitle && (
        <span
          className={`mt-1 uppercase font-medium ${subtitleColor} ${subtitleSize}`}
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          Franco-Pondicherrian Café
        </span>
      )}
    </span>
  );
}
