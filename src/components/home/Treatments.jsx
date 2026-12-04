import { useState } from "react";
import { Link } from "react-router-dom";
import { servicesList, servicesData } from "../../data/servicelist";
import { coverSizes } from "../../lib/images";
import TreatmentDialog from "../TreatmentDialog";

const tileLayout = [
  "col-span-2 aspect-[4/3] lg:col-span-1 lg:row-span-2 lg:aspect-auto",
  "aspect-[3/4] lg:aspect-auto",
  "col-span-2 aspect-[4/3] lg:aspect-auto",
  "aspect-[3/4] lg:aspect-auto",
  "aspect-[3/4] lg:aspect-auto",
  "aspect-[3/4] lg:aspect-auto",
];

const tileWidth = ["25vw", "25vw", "50vw", "25vw", "25vw", "25vw"];

export default function Treatments() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="scroll-mt-20 bg-mauve-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="treatments-heading"
            className="font-display text-5xl font-light leading-[0.95] text-mauve-900 text-balance md:text-6xl lg:col-span-7 lg:text-7xl"
          >
            Treatments and prices
          </h2>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[44ch] font-ui text-base leading-relaxed text-mauve-700">
              Prices are per session. Your first appointment includes an
              assessment.
            </p>
            <Link
              to="/services"
              className="mt-4 inline-block rounded-sm font-ui text-sm font-medium text-mauve-800 underline decoration-mauve-300 underline-offset-[6px] transition-colors duration-300 hover:decoration-mauve-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800"
            >
              Compare all treatments
            </Link>
          </div>
        </header>

        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-2 sm:gap-3 lg:mt-16 lg:h-[min(44rem,85svh)] lg:grid-cols-4 lg:grid-rows-2">
          {servicesList.map((name, index) => {
            const { benefits, duration, price, photo } = servicesData[name];
            const wide = tileLayout[index].startsWith("col-span-2");
            return (
              <li key={name} className={`relative ${tileLayout[index]}`}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelected(name)}
                  className="group absolute inset-0 isolate flex w-full flex-col justify-end overflow-hidden bg-mauve-800 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800 sm:p-5 lg:p-6"
                >
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes={coverSizes(photo, wide ? 0.75 : 1.33, [
                      ["(min-width: 1024px)", tileWidth[index]],
                      [null, wide ? "100vw" : "50vw"],
                    ])}
                    alt=""
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    loading="lazy"
                    decoding="async"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(57_43_64/0.88)_0%,rgb(57_43_64/0.35)_45%,transparent_75%)]"
                  />

                  <span className="font-display text-[1.375rem] leading-none text-white sm:text-3xl lg:text-[2rem]">
                    {name}
                  </span>
                  {wide ? (
                    <span className="mt-2 block max-w-[34ch] font-ui text-sm leading-snug text-mauve-100">
                      {benefits[0]}
                    </span>
                  ) : null}
                  <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-white/25 pt-3 font-ui">
                    <span className="text-xs text-mauve-100 sm:text-sm">
                      {duration}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {price}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <TreatmentDialog name={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
