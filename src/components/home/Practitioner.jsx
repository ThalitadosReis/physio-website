import { Link } from "react-router-dom";
import { practitionerPortraitImage, coverSizes } from "../../lib/images";
import Button from "../ui/Button";

// TODO(content): replace the name and bio with the practitioner's real
// details, and add qualifications and registrations once confirmed.
export default function Practitioner({ full = false }) {
  return (
    <section
      aria-labelledby="practitioner-heading"
      className="grid bg-mauve-100 lg:min-h-[min(52rem,100svh)] lg:grid-cols-2"
    >
      <div className="relative aspect-[4/5] bg-mauve-200 sm:aspect-[16/11] lg:aspect-auto">
        <img
          src={practitionerPortraitImage.src}
          srcSet={practitionerPortraitImage.srcSet}
          sizes={coverSizes(practitionerPortraitImage, 1.25, [
            ["(min-width: 1024px)", "50vw"],
            [null, "100vw"],
          ])}
          alt={practitionerPortraitImage.alt}
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24 xl:px-24">
        <h2
          id="practitioner-heading"
          className="font-display text-6xl font-light leading-[0.9] tracking-[-0.01em] text-mauve-900 md:text-7xl xl:text-8xl"
        >
          Jane Doe
        </h2>
        <p className="mt-4 font-ui text-base text-mauve-700">
          Physiotherapist and osteopath in central Zurich
        </p>

        <blockquote className="mt-10 max-w-[30ch] border-l border-mauve-400 pl-6">
          <p className="font-display text-2xl leading-snug text-mauve-800 italic md:text-[1.75rem]">
            I start with what your pain is stopping you from doing, then plan
            treatment around getting that back.
          </p>
        </blockquote>

        <dl className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10">
          <div className="border-t border-mauve-300 pt-5">
            <dt className="font-ui text-sm font-medium text-mauve-900">
              Works with people
            </dt>
            <dd className="mt-3">
              <ul className="space-y-2 font-ui text-base text-mauve-700">
                {[
                  "Recovering from injury or surgery",
                  "Living with long-term pain",
                  "Wanting to move more freely",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-px w-3 shrink-0 bg-mauve-500"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="border-t border-mauve-300 pt-5">
            <dt className="font-ui text-sm font-medium text-mauve-900">
              Every session
            </dt>
            <dd className="mt-3 space-y-3 font-ui text-base leading-relaxed text-mauve-700">
              <p>
                Hands-on treatment, plus exercises you can keep doing at home.
              </p>
              {full ? (
                <p>
                  Your plan is reviewed as you progress, so treatment changes
                  when your body does. The aim is to give you the tools to
                  manage on your own, not to keep you coming back.
                </p>
              ) : null}
            </dd>
          </div>
        </dl>

        {full ? null : (
          <Button
            as={Link}
            to="/about"
            variant="outline"
            className="mt-12 max-sm:w-full"
          >
            More about Jane
          </Button>
        )}
      </div>
    </section>
  );
}
