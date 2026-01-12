// reportUtils.js
import { marked, parse } from 'marked';

export const preprocessReportContent = (input) => {
  if (!input) return { content: "", sources: [] };

  // Ensure input is a string
  let text = typeof input === 'string' ? input : String(input);

  // Remove starting and ending code fences (e.g., ```markdown or ```)
  // Remove any line that starts with triple backticks at the beginning
  text = text.replace(/^```[a-zA-Z]*\s*\n/, '');
  // Remove trailing code fence
  text = text.replace(/\n```$/, '').trim();

  const lines = text.split('\n');

  let contentLines = [];
  let sourceLines = [];
  let isSourceSection = false;

  lines.forEach(line => {
    // Check for the start of the sources section
    if (line.trim().match(/^(\*\*Sources:\*\*|Sources:)/)) {
      isSourceSection = true;
      return;
    }
    if (isSourceSection) {
      sourceLines.push(line);
    } else {
      contentLines.push(line);
    }
  });

  const contentPart = contentLines.join('\n').trim();
  const formattedContentPart = contentPart.replace(/([^\n])\n([^\n])/g, '$1\n\n$2');
  const sourcesPart = sourceLines.join('\n').trim();

  // Convert the main content markdown to HTML using marked
  const parsedContent = marked(formattedContentPart);
  // console.log(parsedContent)

  // Process sources: remove list markers (-, *) and trim each source
  const sources = sourcesPart
    ? sourcesPart.split("\n")
        .map(line => line.replace(/^[-*]\s+/, "").trim())
        .filter(line => line.length > 0)
    : [];

  return { content: parsedContent, sources };
};
