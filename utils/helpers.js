// src/utils/helpers.js
export const slugify = (text) => {
    if (!text) return "";
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[\s\W-]+/g, "-");
  };
  
  export const getVentureSlug = (venture) => {
    if (!venture) return "";
    return venture.title ? slugify(venture.title) : venture._id;
  };
  


export const getBgStyleForHeading = (headingText) => {
    // Try an exact match first.
    if (sectionBackgrounds[headingText]) {
      return sectionBackgrounds[headingText];
    }
    // If no exact match, iterate over keys to see if any key is a prefix of headingText.
    for (const key in sectionBackgrounds) {
      if (headingText.startsWith(key)) {
        return sectionBackgrounds[key];
      }
    }
    return {};
  };
  