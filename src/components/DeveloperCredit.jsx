import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="developer-credit-bar">
      <p className="developer-credit-line">
        <span className="developer-credit-prefix">{BRAND.developer.prefix}</span>{' '}
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
