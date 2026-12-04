const STEPS = [
  "フォームを送信",
  "折り返しご連絡し、人数・日程・場所を伺います",
  "オフィスで初回1回を無料で体験",
];

export default function AfterInquirySteps({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className={`text-center text-xs font-bold tracking-wide ${light ? "text-white/90" : "text-neutral-700"}`}>
        お申し込み後の流れ
      </p>
      <ol className="mt-3 grid gap-2 text-left text-sm leading-relaxed sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <li
            key={step}
            className={`flex gap-2 rounded-lg border px-3 py-2 ${
              light ? "border-white/30 text-white/90" : "border-neutral-200 text-neutral-800"
            }`}
          >
            <span className={`font-heading font-extrabold ${light ? "text-brand-yellow" : "text-brand-blue"}`}>
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
