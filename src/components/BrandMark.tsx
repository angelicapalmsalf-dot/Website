interface BrandMarkProps {
  variant?: 'header' | 'footer';
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/image_f6e0ed94.png';

/**
 * Displays the official Angelica Palms ALF logo cleanly with original proportions and colors.
 * Uses subtle outer-whitespace framing only (zero cropping of artwork, zero circle, zero badge)
 * and blends seamlessly into pure white header and footer surfaces.
 */
export function BrandMark({ variant = 'header' }: BrandMarkProps) {
  const isFooter = variant === 'footer';

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${
        isFooter
          ? 'w-[128px] h-[72px]'
          : 'w-[116px] h-[66px] sm:w-[130px] sm:h-[74px]'
      }`}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Angelica Palms ALF"
        className={`${
          isFooter ? 'h-[100px]' : 'h-[90px] sm:h-[100px]'
        } max-w-none w-auto object-contain shrink-0 mix-blend-multiply`}
      />
    </span>
  );
}
