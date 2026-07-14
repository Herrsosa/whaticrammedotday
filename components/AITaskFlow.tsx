const steps = [
  ["User request", "A person gives the system a goal, question or task."],
  ["Model inference", "An accelerator runs the model and produces the next part of its answer or plan."],
  ["Memory retrieval", "The system loads context, model state and relevant information close to the processor."],
  ["CPU tool call", "Ordinary processors run code, open software or manage an external tool."],
  ["Database or web access", "The agent fetches information it cannot answer from the model alone."],
  ["Network communication", "Data moves between chips, servers, storage and external services."],
  ["Storage", "Files, logs and intermediate results are read or written."],
  ["Cooling and electricity", "Every step consumes power and creates heat inside a physical facility."],
];

export function AITaskFlow() {
  return (
    <figure className="interactive-figure task-flow" aria-labelledby="task-flow-title">
      <figcaption>
        <p className="component-label">System walkthrough</p>
        <h3 id="task-flow-title">What one AI request may actually require</h3>
        <p>A useful AI agent does more than generate text. It may search, run code, call databases, inspect files and repeat its work. That spreads demand across the infrastructure stack.</p>
      </figcaption>
      <ol>
        {steps.map(([title, description], index) => (
          <li key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><strong>{title}</strong><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
