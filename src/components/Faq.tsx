const faqs = [
  {
    q: "Are the courses self-paced?",
    a: "Yes. You start and finish on your own schedule. There are no live class times.",
  },
  {
    q: "What do I receive after I finish?",
    a: "Each course includes a certificate of completion. It confirms that you finished that course.",
  },
  {
    q: "Does CargoDriver101 guarantee work or income?",
    a: "No. Results vary. The training does not guarantee work, loads, contracts, or income.",
  },
  {
    q: "Which course should I start with?",
    a: "The CargoDriver101 Full System is the complete path. It includes the $5 companies list, Quick Start, and Pricing and Profit. Those products are also sold on their own. Buying a lower-priced product does not create a credit toward a higher-priced product.",
  },
  {
    q: "Do I need a commercial license?",
    a: "Requirements depend on the vehicle, the work, and where you operate. The training covers basics to research. It does not replace official rules or advice from the agencies that set them.",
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
