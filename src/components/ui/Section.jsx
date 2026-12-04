export default function Section({
  id,
  title,
  intro,
  tone = "light",
  children,
}) {
  const headingId = `${id}-heading`;
  const tones = {
    light: "bg-mauve-50",
    tint: "bg-mauve-100",
  };

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${tones[tone]} scroll-mt-20 py-24 lg:py-32`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-4">
          <h2
            id={headingId}
            className="font-display text-4xl leading-none text-mauve-900 text-balance md:text-5xl"
          >
            {title}
          </h2>
          {intro ? (
            <p className="mt-5 max-w-[38ch] font-ui text-base leading-relaxed text-mauve-700">
              {intro}
            </p>
          ) : null}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
