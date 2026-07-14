const items = [
  ["Jevons paradox", "jevons-paradox-cheaper-ai-could-mean-much-more-ai"],
  ["Why the best model can still be the cheapest", "why-the-best-model-can-still-be-the-cheapest"],
  ["The physical stack behind AI", "the-physical-stack-behind-ai"],
  ["What one AI request may require", "what-one-ai-request-may-actually-require"],
  ["Memory and CPUs", "memory-longer-reasoning-changes-the-workload"],
  ["Networking", "networking-expensive-chips-are-useless-if-they-cannot-communicate"],
  ["The power problem", "the-power-problem-has-three-parts"],
  ["Three expectations", "three-expectations-worth-comparing"],
  ["Where the argument becomes interesting", "where-the-argument-becomes-interesting"],
  ["What could make the thesis wrong", "what-could-make-the-thesis-wrong"],
  ["What I take from the conversation", "what-i-take-from-the-conversation"],
  ["Sources", "sources"],
];

export function ArticleToc() {
  return (
    <>
      <nav className="article-toc" aria-label="Article contents">
        <p>In this analysis</p>
        <ol>
          {items.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
        </ol>
      </nav>
      <details className="mobile-article-toc">
        <summary>Jump to a section</summary>
        <nav aria-label="Article contents on mobile">
          <ol>
            {items.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ol>
        </nav>
      </details>
    </>
  );
}
