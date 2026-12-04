import PageHeader from "../components/ui/PageHeader";
import Section from "../components/ui/Section";
import Practitioner from "../components/home/Practitioner";
import BookingBand from "../components/home/BookingBand";

const principles = [
  {
    title: "Personalised care",
    description:
      "Every treatment plan is shaped around your goals, your history and your pace of recovery.",
  },
  {
    title: "Evidence-based",
    description:
      "Treatment combines clinical expertise with methods that are shown to support lasting progress.",
  },
  {
    title: "Whole-body focus",
    description:
      "Care aims to reduce pain, restore movement and improve how you feel day to day, not only to treat one spot.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="About Physio+"
        intro="A small physiotherapy and osteopathy practice in central Zurich, where one practitioner sees you from first assessment to your last session."
      />

      <Practitioner full />

      <Section
        id="how-we-work"
        title="How we work"
        intro="The principles behind every treatment plan."
      >
        <dl className="grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map(({ title, description }) => (
            <div key={title} className="border-t border-mauve-300 pt-6">
              <dt className="font-ui text-lg font-medium text-mauve-900">
                {title}
              </dt>
              <dd className="mt-3 font-ui text-base leading-relaxed text-mauve-700">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <BookingBand />
    </>
  );
}
