export default function ProgramFaq({ items }) {
  return (
    <div className="pp-faq">
      {items.map((item) => (
        <details key={item.question} className="pp-faq__item">
          <summary className="pp-faq__q">{item.question}</summary>
          <p className="pp-faq__a">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
