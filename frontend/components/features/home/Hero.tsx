const displayLines = ["Information", "Technology"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.95)),url('/smcc-2.jpg')] bg-cover bg-position-[center_20%] pt-[calc(var(--nav-h)+2vh)] sm:pt-[calc(var(--nav-h)+4vh)]"
    >
      <div className="relative mx-auto flex w-[95%] max-w-page flex-1 flex-col justify-end border-b border-line-section px-[var(--gutter)] pb-[clamp(1.5rem,4vh,3rem)] sm:pb-[clamp(2rem,5vh,4rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <h1 className="mt-[clamp(1rem,3vh,2rem)] min-w-0 font-heading text-[clamp(2.35rem,10vw,5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] lg:mt-[clamp(1.5rem,4vh,3rem)] lg:flex-1 lg:text-[clamp(3.25rem,6vw,7rem)]">
          {displayLines.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                className={`block animate-mask-up ${
                  index === 0 ? "[animation-delay:140ms]" : "[animation-delay:240ms]"
                }`}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <h3 className="w-full animate-mask-up py-[clamp(1rem,2vh,1.5rem)] lg:text-right font-heading text-[clamp(1.25rem,5vw,2.25rem)] font-light uppercase lg:w-auto lg:shrink-0 lg:py-4 lg:text-[clamp(1.5rem,2.4vw,2.25rem)] xl:text-4xl">
          Jadavpur University
        </h3>
      </div>
    </section>
  );
}
