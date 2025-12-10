const faqItems = [
  {
    question: "Where can I find Jam's AI features?",
    answer: (
      <p className="leading-[26px] text-[18px]">
        Jam&apos;s AI features are available whenever you create a Jam. For
        details on how to use them, visit our{" "}
        <a
          className="underline"
          href="https://jam.dev/docs/record-a-jam/jam-ai"
          target="_blank"
          rel="noreferrer"
        >
          docs
        </a>
      </p>
    ),
  },
  {
    question: "Are Jam's AI features free?",
    answer: (
      <p className="leading-[26px] text-[18px]">
        You can try our Team plan for free for 14 days which includes Jam AI.
        <br />
        <br />
        Users on the free plan get 5 trial uses of Jam AI. Team plans have 200
        uses per month per user. Our enterprise plans include unlimited AI
        usage.
        <br />
        <br />
        Working on an open-source project? Jam will always remain free for
        open-source projects.{" "}
        <a
          className="underline"
          href="https://jam.dev/oss"
          target="_blank"
          rel="noreferrer"
        >
          Apply here
        </a>{" "}
        for Team plan access.
      </p>
    ),
  },
  {
    question: "What features are currently powered by AI?",
    answer: (
      <p className="leading-[26px] text-[18px]">
        Jam AI powers auto-titles, the writing of repro steps and auto creation
        of tickets. For details on how to use them, visit our{" "}
        <a
          className="underline"
          href="https://jam.dev/docs/record-a-jam/jam-ai"
          target="_blank"
          rel="noreferrer"
        >
          docs
        </a>
      </p>
    ),
  },
  {
    question: "How is my data used?",
    answer: (
      <p className="leading-[26px] text-[18px]">
        The data is shared with Google&apos;s Gemini AI model for the purpose of
        providing you with Jam AI functionality. We explicitly opt out of LLMs
        using Jam customer data for any training. We take steps to de-identify
        data and protect your privacy. For more details, visit our{" "}
        <a
          className="underline"
          href="https://jam.dev/docs/company/ai-policy"
          target="_blank"
          rel="noreferrer"
        >
          AI policies
        </a>{" "}
        page.
      </p>
    ),
  },
  {
    question: "Where can I learn more about Jam's AI policies?",
    answer: (
      <p className="leading-[26px] text-[18px]">
        To learn more about Jam&apos;s AI approach, including data usage and
        privacy, visit our{" "}
        <a
          className="underline"
          href="https://jam.dev/docs/company/ai-policy"
          target="_blank"
          rel="noreferrer"
        >
          AI policies
        </a>{" "}
        page.
      </p>
    ),
  },
];

export default function FaqSection() {
  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-[712px] px-4 py-16">
        <h2 className="text-center text-[35px] font-medium mb-12">FAQs</h2>

        <div className="mb-8 flex items-center gap-4 px-3">
          <span className="flex font-sfpro text-[12px] font-bold text-darkGrape">
            QUESTIONS
          </span>
          <div className="flex h-px w-full bg-grey" />
        </div>

        <div className="flex flex-col gap-6">
          {faqItems.map((item) => (
            <div key={item.question} className="px-3">
              <button className="flex w-full items-center justify-between py-2 text-left">
                <h4 className="font-sfpro text-[18px] font-medium">
                  {item.question}
                </h4>
                <div>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="#A3A3A3"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>
              <div className="hidden pt-1 pb-6">{item.answer}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 w-full max-w-[680px] font-[family:'Oldschool_Grotesk',system-ui,sans-serif] leading-6 text-[#130F18] flex flex-col gap-6">
          We don’t support BYOK for now but contact support if you need it.
        </div>
      </div>
    </section>
  );
}
