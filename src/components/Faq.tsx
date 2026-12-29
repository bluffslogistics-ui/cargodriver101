const faqs = [
  {
    q: "Are the courses self-paced?",
    a: "Yes. You start and finish on your own schedule. There are no live class times.",
  },
  {
    q: "What happens when I finish a course?",
    a: "The course ends with a completion message. You can review any lesson again at your own pace.",
  },
  {
    q: "Does CargoDriver101 guarantee work or income?",
    a: "No. Results vary. The training does not guarantee work, loads, contracts, or income.",
  },
  {
    q: "Which course should I start with?",
    a: "The CargoDriver101 Full System is the complete path. It includes the $5 companies list, Quick Start, Pricing and Profit, and HIPAA + OSHA Bloodborne Pathogens Training in English and Spanish. Those products are also sold on their own. Buying a lower-priced product does not create a credit toward a higher-priced product.",
  },
  {
    q: "Do I need a commercial license?",
    a: "Requirements depend on the vehicle, the work, and where you operate. The training covers basics to research. It does not replace official rules or advice from the agencies that set them.",
  },
  {
    q: "Can I take HIPAA + OSHA Bloodborne Pathogens Training in Spanish?",
    a: "Yes. The $39 product includes English and Spanish versions. Choose the language when you open the course. The Full System includes both versions. The finished lesson files are not posted yet.",
  },
  {
    q: "How do I open a course after I buy it?",
    a: "After payment, the thank-you page opens your course and shows a permanent access link. Bookmark that link. From another device, use Get back into my course and we email the link to the address used at checkout.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {faqs.map((item) => (
        <details key={item.q} className="group px-5 py-4">
          <summary className="cursor-pointer list-none font-semibold text-navy marker:content-none">
            <span className="flex items-center justify-between gap-4">
              {item.q}
              <span className="text-orange group-open:hidden">+</span>
              <span className="hidden text-orange group-open:inline">–</span>
            </span>
          </summary>
          <p className="mt-2 text-sm leading-6 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
