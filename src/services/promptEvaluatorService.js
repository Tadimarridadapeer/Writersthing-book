const keywords = {
  topic: ["science", "math", "electricity", "history", "biology", "geography", "physics", "chemistry", "english", "literature", "coding", "python", "algebra", "geometry", "photosynthesis", "gravity", "equation", "essay", "planet"],
  level: ["student", "9th", "10th", "11th", "12th", "college", "graduate", "beginner", "kid", "grade"],
  format: ["step-by-step", "bullet", "format", "table", "clearly", "explain clearly", "summary", "essay", "list", "paragraphs"],
  detail: ["example", "real-life", "analogy", "context", "detail", "explanation", "facts"]
};

export const evaluatePrompt = (text) => {
  const lower = text.toLowerCase();
  const elements = {
    topic: keywords.topic.some(k => lower.includes(k)),
    level: keywords.level.some(k => lower.includes(k)),
    format: keywords.format.some(k => lower.includes(k)),
    detail: keywords.detail.some(k => lower.includes(k))
  };

  const count = Object.values(elements).filter(v => v).length;
  
  let score = 0;
  if (count === 1) score = 2;
  else if (count === 2) score = 4;
  else if (count === 3) score = 6;
  else if (count === 4) score = 10;

  let feedback = "Weak Prompt";
  if (count >= 3) feedback = "Strong Prompt";
  else if (count >= 2) feedback = "Good Prompt";

  const suggestions = [];
  if (!elements.topic) suggestions.push("Add a specific subject or topic.");
  if (!elements.level) suggestions.push("Specify your level (e.g., 9th-grade student).");
  if (!elements.format) suggestions.push("Mention a preferred format (e.g., bullet points).");
  if (!elements.detail) suggestions.push("Ask for examples or real-life context.");

  return { elements, count, score, feedback, suggestions };
};
