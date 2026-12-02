import { cn } from '../cn';
import { Tape } from './Tape';

export type PhotoClipProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Proporção do recorte (classe Tailwind `aspect-*`). */
  aspect?: string;
  /** Ponto focal do `object-cover` (classe Tailwind `object-*`). */
  position?: string;
  caption?: string;
  /** Ângulo do recorte, em graus. */
  rotate?: number;
  /** Só o hero carrega a foto com prioridade. */
  priority?: boolean;
  className?: string;
};

/** Foto "recortada e colada": moldura de papel clip, fita no topo e legenda em mono — mesma família do Clipping. */
export function PhotoClip({
  src,
  alt,
  width,
  height,
  aspect = 'aspect-[4/3]',
  position = 'object-center',
  caption,
  rotate = 0,
  priority,
  className,
}: PhotoClipProps) {
  return (
    <figure
      className={cn('relative border border-rule/70 bg-clip p-2.5 pb-3 shadow-clip', className)}
      style={{ rotate: `${rotate}deg` }}
    >
      <Tape className="-top-2 left-1/2 -translate-x-1/2" rotate={-rotate - 2} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn('block h-auto w-full object-cover', aspect, position)}
      />
      {caption && <figcaption className="mt-2.5 font-mono text-meta text-meta-text">{caption}</figcaption>}
    </figure>
  );
}
