import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  servicesList,
  servicesData,
  treatmentSlug,
  bookingPath,
  NOT_SURE_SERVICE,
} from "../data/servicelist";
import { coverSizes } from "../lib/images";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import TreatmentDialog from "../components/TreatmentDialog";

export default function Service() {
  const location = useLocation();
  const fromHash = servicesList.find(
    (name) => treatmentSlug(name) === location.hash.slice(1),
  );
  const [selected, setSelected] = useState(fromHash ?? null);

  useEffect(() => {
    if (fromHash) setSelected(fromHash);
  }, [fromHash]);

  return (
    <>
      <PageHeader
        title="Treatments"
        intro="Six ways we help you move and feel better. Choose a treatment to see what it involves, how long it takes and what it costs."
      />

      <section
        aria-label="All treatments"
        className="bg-mauve-50 pb-24 lg:pb-40"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
            {servicesList.map((name) => {
              const { photo, imageAlt, price, duration, benefits } =
                servicesData[name];
              return (
                <li
                  key={name}
                  id={treatmentSlug(name)}
                  className="scroll-mt-28 lg:[&:nth-child(3n+2)]:translate-y-24"
                >
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelected(name)}
                    className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mauve-800"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-mauve-200">
                      <img
                        src={photo.src}
                        srcSet={photo.srcSet}
                        sizes={coverSizes(photo, 4 / 3, [
                          ["(min-width: 1280px)", "24rem"],
                          ["(min-width: 1024px)", "30vw"],
                          ["(min-width: 640px)", "45vw"],
                          [null, "100vw"],
                        ])}
                        alt={imageAlt || `${name} treatment`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="mt-6 flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-3xl leading-none text-mauve-900 underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-300 group-hover:decoration-mauve-800 md:text-4xl lg:text-[2rem] xl:text-[2.25rem]">
                        {name}
                      </h2>
                      <span className="shrink-0 font-ui text-sm font-medium text-mauve-900">
                        {price}
                      </span>
                    </div>
                    <p className="mt-3 font-ui text-base text-mauve-700">
                      {benefits[0]}
                    </p>
                    <p className="mt-1 font-ui text-sm text-mauve-700">
                      {duration}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="not-sure-heading"
        className="bg-mauve-100 py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-12">
          <h2
            id="not-sure-heading"
            className="font-display text-4xl leading-none text-mauve-900 text-balance md:text-5xl lg:col-span-6 lg:text-6xl"
          >
            Not sure which treatment you need?
          </h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[52ch] font-ui text-base leading-relaxed text-mauve-700 md:text-lg">
              Book an assessment. Jane looks at how you move and what's causing
              the problem, then recommends the treatment that fits.
            </p>
            <Button
              as={Link}
              to={bookingPath(NOT_SURE_SERVICE)}
              variant="primary"
              className="mt-8 max-sm:w-full"
            >
              Book an assessment
            </Button>
          </div>
        </div>
      </section>

      <TreatmentDialog
        name={selected}
        onClose={() => {
          setSelected(null);
          if (window.location.hash) {
            window.history.replaceState(
              window.history.state,
              "",
              window.location.pathname,
            );
          }
        }}
      />
    </>
  );
}
