import { footer, nav } from '@/shared/content';
import { Link } from '@/shared/router';

export function Footer() {
  return (
    <footer className="border-t border-on-ink/15 bg-ink text-on-ink">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1.6fr] md:px-10 lg:px-16">
        <div>
          <p className="font-display text-[1.75rem] font-bold">{nav.brand}</p>
          <p className="mt-2 text-body-s text-on-ink/80">{footer.family}</p>
        </div>
        <ul className="space-y-2 text-body-s">
          {footer.legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="underline-offset-4 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-body-s text-on-ink/80">
          <p>{footer.contact}</p>
          <p>{footer.trademark}</p>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
