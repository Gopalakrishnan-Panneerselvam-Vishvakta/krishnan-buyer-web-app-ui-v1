/** Stable DOM id on the `<section>` root — used for admin preview / in-page anchors (`#faq`). */
export function categorySectionAnchorId(sectionId: string): string {
  return sectionId;
}

/** Heading id referenced by `aria-labelledby` on the section. */
export function categorySectionHeadingId(sectionId: string): string {
  return `section-${sectionId}`;
}
