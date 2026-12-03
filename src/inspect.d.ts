/**
 * Whether the input holds a picture, by the same parser the renderer normalizes with.
 * Placeholder text ("n/a", " ", an empty Markdown fence, a TeX comment) is not a picture;
 * a picture with malformed TeX still is, so its author gets the compiler diagnostic.
 */
export declare function hasTikzPicture(source: unknown): boolean;
