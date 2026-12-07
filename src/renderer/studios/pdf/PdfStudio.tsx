const tools = [
  {
    name: 'Merge PDFs',
    description: 'Combine multiple PDF documents into one file.',
  },
  {
    name: 'Split PDF',
    description: 'Separate pages or page ranges into new documents.',
  },
];

export default function PdfStudio() {
  return (
    <section className="content" aria-labelledby="studio-title">
      <p className="eyebrow">Your workspace</p>
      <h1 className="page-title" id="studio-title">
        PDF Studio
      </h1>
      <p className="page-description">
        A focused home for everyday PDF tasks. Tools are being built as
        independent features within this Studio.
      </p>

      <div className="section-heading">
        <h2>PDF tools</h2>
        <span>Getting started</span>
      </div>

      <div className="tool-grid">
        {tools.map((tool) => (
          <article className="tool-card" key={tool.name}>
            <div className="tool-card-header">
              <h3>{tool.name}</h3>
              <span className="tool-status">Coming soon</span>
            </div>
            <p>{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
