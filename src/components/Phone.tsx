/* eslint-disable @next/next/no-img-element */
/** A phone around a real FixNest screenshot. Width comes from the parent, the shape follows. */
export function Phone({ src, alt, className = '', priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <img src={src} alt={alt} width={600} height={1300} loading={priority ? 'eager' : 'lazy'} decoding="async" draggable={false} />
      </div>
      <span className="phone-shine" aria-hidden />
    </div>
  );
}
