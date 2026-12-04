import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { XIcon } from "@phosphor-icons/react";
import { servicesData, bookingPath } from "../data/servicelist";
import { coverSizes } from "../lib/images";
import Button from "./ui/Button";

const EASE = [0.22, 1, 0.36, 1];

export default function TreatmentDialog({ name, onClose }) {
  const dialogRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (name && !dialog.open) dialog.showModal();
    if (!name && dialog.open) dialog.close();
    document.body.style.overflow = name ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [name]);

  const data = name ? servicesData[name] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="treatment-dialog-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
      className="m-auto max-h-[100dvh] w-full max-w-none bg-transparent p-0 backdrop:bg-mauve-900/60 md:max-h-[90dvh] md:w-[min(64rem,calc(100%-3rem))]"
    >
      {data ? (
        <motion.div
          key={name}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative grid min-h-[100dvh] content-start bg-mauve-50 md:min-h-0 md:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            aria-label="Close"
            className="absolute top-4 right-4 z-10 flex size-11 items-center justify-center rounded-full bg-mauve-50 text-mauve-800 transition-colors hover:bg-mauve-100 hover:text-mauve-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800"
          >
            <XIcon size={20} aria-hidden="true" />
          </button>

          <div className="relative aspect-[4/3] overflow-hidden bg-mauve-200 md:aspect-auto md:min-h-[36rem]">
            <img
              src={data.photo.src}
              srcSet={data.photo.srcSet}
              sizes={coverSizes(data.photo, 1.4, [
                ["(min-width: 768px)", "32rem"],
                [null, "100vw"],
              ])}
              alt={data.imageAlt || `${name} treatment`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="self-center p-6 pb-10 md:p-12">
            <h2
              id="treatment-dialog-heading"
              className="font-display text-5xl leading-none text-mauve-900"
            >
              {name}
            </h2>

            <dl className="mt-6 grid grid-cols-2 gap-6 border-b border-mauve-300 pb-6">
              <div>
                <dt className="font-ui text-sm text-mauve-700">Session</dt>
                <dd className="mt-1 font-display text-3xl leading-none text-mauve-900">
                  {data.duration}
                </dd>
              </div>
              <div>
                <dt className="font-ui text-sm text-mauve-700">Price</dt>
                <dd className="mt-1 font-display text-3xl leading-none text-mauve-900">
                  {data.price}
                </dd>
              </div>
            </dl>

            <p className="mt-6 font-ui text-base leading-relaxed text-mauve-800">
              {data.description}
            </p>

            <h3 className="mt-7 font-ui text-base font-medium text-mauve-900">
              Can help with
            </h3>
            <ul className="mt-3 space-y-2 font-ui text-base text-mauve-700">
              {data.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-px w-3 shrink-0 bg-mauve-500"
                  />
                  {benefit}
                </li>
              ))}
            </ul>

            <Button
              as={Link}
              to={bookingPath(name)}
              variant="primary"
              className="mt-9 max-sm:w-full"
            >
              Book {name.toLowerCase()}
            </Button>
          </div>
        </motion.div>
      ) : null}
    </dialog>
  );
}
