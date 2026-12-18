export function EditorialLabel({ children, light = false, className = '' }) {
  return (
    <p
      className={`editorial-label mb-3 ${
        light ? 'text-[#E3AE5D]' : 'text-[#91452F]'
      } ${className}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  light = false,
  as = 'h2',
  className = '',
}) {
  const Tag = as;
  const alignClass = align === 'center' ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl';

  return (
    <div className={`${alignClass} ${className}`}>
      {label && <EditorialLabel light={light}>{label}</EditorialLabel>}
      <Tag
        className={`heading-section ${
          light ? 'text-[#FAF8F2]' : 'text-[#292B48]'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-[#E4D9C7]' : 'text-[#6C6973]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
