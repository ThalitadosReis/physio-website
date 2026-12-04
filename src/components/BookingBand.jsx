import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { PHONE } from "../data/clinic";

export default function BookingBand() {
  return (
    <section
      aria-labelledby="booking-band-heading"
      className="bg-mauve-900 py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <h2
            id="booking-band-heading"
            className="font-display text-5xl font-light leading-none text-white text-balance md:text-6xl"
          >
            Book your first appointment
          </h2>
          <p className="mt-5 max-w-[46ch] font-ui text-base leading-relaxed text-mauve-200 md:text-lg">
            Choose a treatment and a time online, or call us on{" "}
            <a
              href={PHONE.href}
              className="whitespace-nowrap text-white underline decoration-mauve-500 underline-offset-4 transition-colors hover:decoration-white"
            >
              {PHONE.label}
            </a>
            .
          </p>
        </div>

        <Button
          as={Link}
          to="/contact"
          variant="inverse"
          className="shrink-0 max-sm:w-full"
        >
          Book an appointment
        </Button>
      </div>
    </section>
  );
}
