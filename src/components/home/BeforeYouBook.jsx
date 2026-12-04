import { Link } from "react-router-dom";
import { faqs } from "../../data/faqs";
import Section from "../ui/Section";

export default function BeforeYouBook() {
  return (
    <Section
      id="before-you-book"
      title="Before you book"
      intro="The questions people ask most before their first appointment."
    >
      <dl className="grid gap-10 md:grid-cols-3 md:gap-8">
        {faqs.map(({ question, answer }) => (
          <div key={question} className="border-t border-mauve-300 pt-6">
            <dt className="font-ui text-lg font-medium text-mauve-900">
              {question}
            </dt>
            <dd className="mt-3 font-ui text-base leading-relaxed text-mauve-700">
              {answer}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 font-ui text-base text-mauve-700">
        Something else on your mind?{" "}
        <Link
          to="/contact"
          className="font-medium text-mauve-800 underline decoration-mauve-300 underline-offset-[6px] transition-colors duration-300 hover:decoration-mauve-800"
        >
          Ask us when you book
        </Link>
      </p>
    </Section>
  );
}
