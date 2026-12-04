import Section from "../ui/Section";

const steps = [
  {
    title: "Book online",
    body: "Pick a treatment and a time that suits you. We confirm your appointment by email.",
  },
  {
    title: "Assessment",
    body: "We talk through your history and look at how you move, so treatment targets the cause and not only the symptom.",
  },
  {
    title: "Your plan",
    body: "You leave with a clear treatment plan and simple exercises to keep progressing at home.",
  },
];

export default function FirstVisit() {
  return (
    <Section
      id="first-visit"
      tone="tint"
      title="Your first visit"
      intro="What happens between booking and feeling better."
    >
      <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t border-mauve-300 pt-6">
            <span
              aria-hidden="true"
              className="block font-display text-6xl leading-none text-mauve-600"
            >
              {index + 1}
            </span>
            <h3 className="mt-6 font-ui text-lg font-medium text-mauve-900">
              {step.title}
            </h3>
            <p className="mt-2 font-ui text-base leading-relaxed text-mauve-700">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
