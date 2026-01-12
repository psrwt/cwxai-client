import React from 'react';

/**
 * Replace inline bold markers (**text**) with <strong> tags.
 */
function parseInline(text) {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

/**
 * A simple Markdown parser that supports:
 * - Headings (lines starting with #)
 * - Sub-headings (lines starting with ** treated as <h3>)
 * - Unordered lists (lines starting with -)
 * - Paragraphs (all other lines)
 * - Inline bold text using **...**
 */
function parseCustomMarkdown(text) {
  const lines = text.split('\n');
  let html = '';
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();

    // If the line is empty, close any open list and add a newline.
    if (!line) {
      if (inList) {
        html += '</ul>\n';
        inList = false;
      }
      html += '\n';
      continue;
    }

    // Process headings starting with "#"
    if (line.startsWith('#')) {
      const match = line.match(/^(#+)\s*(.*)$/);
      if (match) {
        const level = match[1].length;
        const headingText = parseInline(match[2]);
        if (inList) {
          html += '</ul>\n';
          inList = false;
        }
        html += `<h${level}>${headingText}</h${level}>\n`;
        continue;
      }
    }

    // Process custom sub-headings starting with "**"
    if (line.startsWith('**')) {
      let subheading = line;
      // If the line ends with a colon, remove the starting "**" and the ending colon.
      if (subheading.endsWith(':')) {
        subheading = subheading.substring(2, subheading.length - 1).trim();
      } else {
        subheading = subheading.replace(/\*\*/g, '').trim();
      }
      // Convert subheading to uppercase.
      subheading = subheading.toUpperCase();
      if (inList) {
        html += '</ul>\n';
        inList = false;
      }
      html += `<h3>${subheading}</h3>\n`;
      continue;
    }

    // Process list items (lines starting with "-")
    if (line.startsWith('-')) {
      if (!inList) {
        html += '<ul>\n';
        inList = true;
      }
      let listItem = line.substring(1).trim();
      listItem = parseInline(listItem);
      html += `<li>${listItem}</li>\n`;
      continue;
    }

    // Otherwise, treat the line as a paragraph.
    if (inList) {
      html += '</ul>\n';
      inList = false;
    }
    const para = parseInline(line);
    html += `<p>${para}</p>\n`;
  }
  if (inList) {
    html += '</ul>\n';
  }
  return html;
}

/**
 * CustomMarkdown is a React component that receives Markdown text (in your custom format)
 * and renders it as HTML.
 */
const CustomMarkdown = ({ text }) => {
  const htmlContent = parseCustomMarkdown(text);
  return (
    <div
      className="custom-markdown" // Scope your markdown CSS here (you can define styles in your CSS)
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

export default CustomMarkdown;
