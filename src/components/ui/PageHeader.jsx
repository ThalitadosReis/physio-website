export default function PageHeader({ title, intro }) {
  return (
    <header className="bg-mauve-50 pt-32 pb-14 lg:pt-44 lg:pb-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-12">
        <h1 className="font-display text-5xl font-light leading-[0.95] tracking-[-0.01em] text-mauve-900 text-balance md:text-7xl lg:col-span-7">
          {title}
        </h1>
        {intro ? (
          <p className="max-w-[44ch] font-ui text-base leading-relaxed text-mauve-700 md:text-lg lg:col-span-5 lg:pb-2">
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
