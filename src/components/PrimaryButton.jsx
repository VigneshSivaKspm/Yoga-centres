import { ArrowUpRight } from 'lucide-react';

export default function PrimaryButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  ...rest
}) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 rounded-[40px] min-h-[54px] px-7 py-3.5 text-[15px] font-semibold transition-all duration-300 cursor-pointer';

  const variants = {
    primary:
      'bg-[#292B48] text-[#FAF8F2] hover:bg-[#1C2037] shadow-sm',
    terracotta:
      'bg-[#91452F] text-[#FAF8F2] hover:bg-[#7A3825] shadow-sm',
    secondary:
      'bg-transparent text-[#292B48] border border-[#292B48] hover:bg-[#292B48] hover:text-[#FAF8F2]',
    lightOutline:
      'bg-transparent text-[#FAF8F2] border border-[#E4D9C7]/60 hover:bg-[#FAF8F2] hover:text-[#1C2037]',
  };

  const cls = `${base} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} {...rest}>
      {content}
    </button>
  );
}
