// Host-side source checks, without the renderer. Shipped bundled as dist/inspect.js
// (the LaTeX parser is not a runtime dependency of the package).
import { prepareTikzDocument, TikzSourceError } from './source.js';

/**
 * Whether the input holds a picture, by the same parser the renderer normalizes with.
 * Placeholder text ("n/a", " ", an empty Markdown fence, a TeX comment) is not a picture;
 * a picture with malformed TeX still is, so its author gets the compiler diagnostic.
 */
export function hasTikzPicture(source) {
  if (typeof source !== 'string') return false;
  try {
    prepareTikzDocument(source);
    return true;
  } catch (error) {
    if (error instanceof TikzSourceError) return error.reason === 'syntax';
    throw error;
  }
}
