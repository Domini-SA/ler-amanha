import { cn } from '../cn';

/** Nota em 5 linhas: cartão branco com linhas azuis "nonphoto" (só decorativas). */
export function Note({ lines, className, title = 'Nota · 5 linhas' }: { lines: string[]; className?: string; title?: string }) {
  return (
    <div className={cn('border border-rule bg-card px-3 py-3 shadow-clip', className)}>
      <p className="eyebrow mb-1.5 text-ink">{title}</p>
      <ul className="font-mono text-meta text-ink">
        {lines.map((l) => (
          <li key={l} className="border-b border-nonphoto py-1.5">
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}
