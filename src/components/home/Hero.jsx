import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { heroImage, coverSizes } from "../../lib/images";
import Button from "../ui/Button";
import { EASE } from "../../lib/motion";
import { ADDRESS, PHONE, WEEKDAY_HOURS } from "../../data/clinic";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section aria-labelledby="hero-heading" className="w-full">
      <div className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-mauve-800">
        <motion.img
          src={heroImage.src}
          srcSet={heroImage.srcSet}
          sizes={coverSizes(heroImage, 1.6, [[null, "100vw"]])}
          alt={heroImage.alt}
          width="2000"
          height="1333"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_40%] lg:object-[50%_38%]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          {...(reduceMotion
            ? {}
            : {
                initial: { scale: 1.08 },
                animate: { scale: 1 },
                transition: { duration: 1.8, ease: EASE },
              })}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(57_43_64/0.92)_0%,rgb(57_43_64/0.55)_40%,rgb(57_43_64/0.05)_75%)] lg:bg-[linear-gradient(to_top,rgb(57_43_64/0.85)_0%,rgb(57_43_64/0.25)_45%,transparent_70%),linear-gradient(to_right,rgb(57_43_64/0.6)_0%,transparent_60%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(to_bottom,rgb(57_43_64/0.55),transparent)]"
        />

        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pt-40 pb-8 sm:px-8 sm:pb-12 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-12 lg:pb-16">
          <div className="lg:col-span-8">
            <motion.h1
              {...enter(0.35)}
              id="hero-heading"
              className="max-w-[11ch] font-display text-[3.25rem] font-light leading-[0.9] tracking-[-0.02em] text-white text-balance sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]"
            >
              Get back to doing what you love.
            </motion.h1>

            <motion.p
              {...enter(0.5)}
              className="mt-6 max-w-[36ch] font-ui text-base leading-relaxed text-mauve-100 sm:mt-8 sm:text-lg"
            >
              Physiotherapy and osteopathy in central Zurich, planned around
              your body, your goals and your pace of recovery.
            </motion.p>

            <motion.div
              {...enter(0.62)}
              className="mt-8 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:gap-8"
            >
              <Button
                as={Link}
                to="/contact"
                variant="inverse"
                className="max-sm:w-full"
              >
                Book an appointment
              </Button>
              <a
                href="#treatments"
                className="w-fit self-center rounded-sm font-ui text-sm font-medium text-white underline decoration-white/40 underline-offset-[6px] transition-colors duration-300 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-auto"
              >
                See treatments and prices
              </a>
            </motion.div>
          </div>

          <motion.dl
            {...enter(0.75)}
            className="hidden border border-white/15 bg-mauve-900/35 p-6 font-ui text-sm backdrop-blur-md lg:col-span-4 lg:block lg:justify-self-end xl:w-80"
          >
            <div>
              <dt className="text-mauve-200">Clinic</dt>
              <dd className="mt-1 text-white">
                {ADDRESS.short}
              </dd>
            </div>
            <div className="mt-4 border-t border-white/15 pt-4">
              <dt className="text-mauve-200">Open</dt>
              <dd className="mt-1 text-white">
                {WEEKDAY_HOURS.map((h) => `${h.short} ${h.time}`).join(", ")}
              </dd>
            </div>
            <div className="mt-4 border-t border-white/15 pt-4">
              <dt className="text-mauve-200">Call us</dt>
              <dd className="mt-1">
                <a
                  href={PHONE.href}
                  className="rounded-sm text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {PHONE.label}
                </a>
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
