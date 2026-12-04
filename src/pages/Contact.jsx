import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CaretDownIcon } from "@phosphor-icons/react";
import BookingForm from "../components/booking/BookingForm";
import Section from "../components/ui/Section";
import { faqs } from "../data/faqs";
import { serviceImages, coverSizes } from "../lib/images";
import { ADDRESS, PHONE, WEEKDAY_HOURS } from "../data/clinic";

const bookingImage = serviceImages.physiotherapy;

export default function Contact() {
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(0);
  const prefilledService =
    new URLSearchParams(location.search).get("service") || "";

  return (
    <>
      <div className="bg-mauve-50 pt-[4.5rem] lg:grid lg:grid-cols-2">
        <header className="relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-mauve-800 sm:min-h-[30rem] lg:sticky lg:top-[4.5rem] lg:h-[calc(100svh-4.5rem)]">
          <img
            src={bookingImage.src}
            srcSet={bookingImage.srcSet}
            sizes={coverSizes(bookingImage, 1.2, [
              ["(min-width: 1024px)", "50vw"],
              [null, "100vw"],
            ])}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(57_43_64/0.92)_0%,rgb(57_43_64/0.5)_45%,rgb(57_43_64/0.1)_80%)]"
          />

          <div className="px-6 pt-24 pb-10 sm:px-10 lg:px-12 lg:pb-12 xl:px-16">
            <h1 className="max-w-[10ch] font-display text-5xl font-light leading-[0.92] tracking-[-0.01em] text-white text-balance md:text-6xl xl:text-7xl">
              Book an appointment
            </h1>
            <p className="mt-5 max-w-[38ch] font-ui text-base leading-relaxed text-mauve-100 md:text-lg">
              Choose a treatment, a date and a time. We&apos;ll email you to
              confirm.
            </p>

            <dl className="mt-10 hidden gap-x-8 gap-y-5 border-t border-white/25 pt-6 font-ui text-sm sm:grid sm:grid-cols-3">
              <div>
                <dt className="text-mauve-200">Clinic</dt>
                <dd className="mt-1 text-white">{ADDRESS.short}</dd>
              </div>
              <div>
                <dt className="text-mauve-200">Open</dt>
                <dd className="mt-1 text-white">
                  {WEEKDAY_HOURS.map((h) => (
                    <span key={h.short} className="block">
                      {h.short} {h.time}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-mauve-200">Rather call?</dt>
                <dd className="mt-1">
                  <a
                    href={PHONE.href}
                    className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {PHONE.label}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <section
          aria-label="Booking form"
          className="px-6 py-14 sm:px-10 lg:px-12 lg:py-20 xl:px-20"
        >
          <div className="mx-auto max-w-2xl lg:mx-0">
            <BookingForm prefilledService={prefilledService} />
          </div>
        </section>
      </div>

      <Section
        id="questions"
        tone="tint"
        title="Common questions"
        intro="Practical details about insurance, sessions and referrals."
      >
        <div className="border-b border-mauve-300">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={faq.question} className="border-t border-mauve-300">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800"
                  >
                    <span className="font-display text-2xl leading-tight text-mauve-900 md:text-3xl">
                      {faq.question}
                    </span>
                    <CaretDownIcon
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-mauve-700 transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[62ch] pb-6 font-ui text-base leading-relaxed text-mauve-700">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
