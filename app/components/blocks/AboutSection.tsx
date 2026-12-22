import Image from 'next/image';

interface AboutSectionProps {
  logoPath: string;
  text: string;
  /** Optional bullets under the intro (e.g. intent-hub notes). */
  points?: readonly string[];
  /** Skip top white slash when the previous section already ends in brand-primary. */
  hideTopDivider?: boolean;
}

export default function AboutSection({
  logoPath,
  text,
  points,
  hideTopDivider = false,
}: AboutSectionProps) {
  return (
    <section className="relative py-20 bg-brand-primary text-white overflow-hidden z-10 border-0 outline-none m-0 p-0">
      {!hideTopDivider ? (
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10 border-0 outline-none m-0 p-0">
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="relative block w-full h-[60px] border-0 outline-none"
            style={{ display: 'block', margin: 0, padding: 0 }}
          >
            <path d="M0,0 L1200,0 L1200,120 Z" fill="#ffffff" stroke="none" />
          </svg>
        </div>
      ) : null}

      <div className="container mx-auto px-4 max-w-4xl relative z-20">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Logo on the left */}
          <div className="flex-shrink-0 flex justify-center md:justify-start">
            <Image
              src={logoPath}
              alt="Reformix Barcelona"
              width={200}
              height={300}
              className="object-contain max-h-[300px]"
              loading="lazy"
            />
          </div>
          
          {/* Text on the right */}
          <div className="flex-1 text-center md:text-left flex flex-col justify-center gap-4">
            <p className="text-lg md:text-xl leading-[1.8] text-white font-medium">
              {text}
            </p>
            {points && points.length > 0 ? (
              <ul className="space-y-2 text-left text-base leading-relaxed text-white/90 md:text-lg">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>

      {/* Bottom Divider - White Triangle filling Bottom-Left */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10 border-0 outline-none m-0 p-0" style={{ bottom: '-1px' }}>
        <svg 
          data-name="Layer 1" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-[60px] border-0 outline-none"
          style={{ display: 'block', margin: 0, padding: 0, border: 'none', outline: 'none', verticalAlign: 'bottom' }}
        >
          <path d="M0,0 L0,120 L1200,120 Z" fill="#ffffff" stroke="none" strokeWidth="0" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </section>
  );
}
