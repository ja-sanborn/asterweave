# Documentation Standards — Presentation and Readability

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Markdown Formatting and Readability](#markdown-formatting-and-readability)
  - [Document Titles and Headings](#document-titles-and-headings)
  - [Encoding, Whitespace and Source Formatting](#encoding-whitespace-and-source-formatting)
  - [Lists, Tables and Emphasis](#lists-tables-and-emphasis)
  - [Language and Editorial Style](#language-and-editorial-style)
- [Technical Examples and Code Presentation](#technical-examples-and-code-presentation)
- [Diagrams, Visual Resources and Accessibility](#diagrams-visual-resources-and-accessibility)
- [Formatting Conformity and Maintenance](#formatting-conformity-and-maintenance)

## Markdown Formatting and Readability

Use GitHub Flavored Markdown as the primary format for ordinary project Markdown documentation. Prefer standard CommonMark constructs where practical and use supported extensions when they improve communication or navigation.

Maintain documentation that is readable in both its source representation and its intended rendered presentation.

Use Markdown features according to their semantic purpose rather than solely for visual presentation. Avoid unnecessary raw HTML, renderer-specific formatting and presentation complexity.

Platform-specific features may be used when they provide meaningful benefit. Essential requirements, instructions and explanations must remain understandable without relying exclusively on those features.

Do not introduce documentation generators, formatters, renderers, dependencies or automated formatting infrastructure without applicable approval.

### Document Titles and Headings

Use a single primary first-level heading for ordinary Markdown documents.

Use ATX-style Markdown headings with the appropriate number of number signs and a separating space. Organize headings into a logical hierarchy without unnecessarily skipping heading levels.

Use concise, descriptive headings that accurately identify their contents. Prefer Title Case for document titles and section headings, preserving the approved capitalization of technical identifiers, proper names and other specialized terms.

Prefer unnumbered headings for ordinary documentation. Numbered headings may be used when meaningful section identification, sequential organization, stable references or specialized document responsibilities justify them.

Maintain established heading identifiers and references where practical. Assess and reconcile affected references when changing heading text, numbering or structure.

Include a manually maintained table of contents when it provides meaningful navigation for substantial or structurally complex documentation. Do not require one for every document. Verify affected contents entries and heading references when maintaining the document.

### Encoding, Whitespace and Source Formatting

Use UTF-8 encoding, LF line endings and a final newline for ordinary Markdown documentation. Omit a byte order mark unless an applicable format or platform requirement justifies it.

Separate paragraphs and Markdown block elements with appropriate blank lines. Prefer one blank line between ordinary block elements.

Use spaces for indentation according to Markdown syntax and nesting requirements. Preserve whitespace where it carries semantic meaning.

Avoid trailing whitespace except where intentionally required by Markdown syntax or meaningful literal content.

Prefer one source line per ordinary prose paragraph. Fixed-width wrapping and semantic line breaks are permitted when justified by document readability, reviewability or established coherent formatting.

Maintain a consistent wrapping approach within a document where practical. Do not impose a mandatory global line-length limit.

Preserve exact whitespace, encoding and formatting where required by licensing obligations, externally governed material, literal examples or applicable technical formats.

### Lists, Tables and Emphasis

Use unordered lists for related items without an inherent sequence. Prefer the hyphen as the unordered list marker.

Use ordered lists when sequence, enumeration or stable item identification is meaningful. Preserve applicable explicit item numbering where items are referenced independently.

Use task lists for meaningful actionable or verifiable checklists. Do not use completion markers to represent work that has not been verified under applicable requirements.

Use meaningful indentation for nested lists and avoid unnecessary nesting.

Use tables for genuinely tabular information, structured comparisons, field descriptions and other content that benefits from row-and-column relationships.

Provide meaningful table headers and concise, understandable cell contents. Prefer prose or subsections when information is too complex for a readable table. Exact source-column alignment is not required.

Use bold and italic emphasis selectively and consistently. Do not rely on emphasis alone to establish normative meaning.

Use blockquotes for quotations or clearly identified quoted material. Use horizontal rules only when they provide meaningful separation.

### Language and Editorial Style

Use clear, professional English for canonical project documentation. Prefer US English spelling while preserving established technical terminology, proper names, quoted material and other applicable language requirements.

Use precise, consistent terminology appropriate to the intended audience. Explain unfamiliar abbreviations and specialized terms where necessary for understanding.

Prefer direct wording and active voice where practical. Organize paragraphs and sections around coherent subjects.

Distinguish established facts, approved requirements, assumptions, recommendations, proposals, examples and future possibilities.

Avoid unnecessary jargon, ambiguous expressions, unexplained abbreviations, redundant prose and claims that exceed applicable evidence.

Preserve respectful, accessible and audience-appropriate communication in accordance with applicable contributor and community policies.

These conventions do not prohibit translated documentation or multilingual contributions. Establish additional translation and localization requirements when justified by approved project needs.

## Technical Examples and Code Presentation

Use inline code formatting for filenames, repository paths, identifiers, commands, literal values and short code expressions where appropriate.

Use fenced code blocks for multiline code, structured data, commands, output and other literal examples. Identify the applicable language or format where supported and appropriate.

Use language identifiers that accurately describe the example, including JavaScript, JSON, HTML, CSS, YAML, shell syntax and plain text where applicable.

Maintain technical examples consistent with approved requirements, applicable languages and runtimes, supported interfaces and actual capability status.

Distinguish executable examples from pseudocode, illustrative snippets, abbreviated representations and proposed interfaces where the distinction affects interpretation.

Do not present invalid or abbreviated data as valid executable or parseable input. Clearly identify omissions and illustrative placeholders.

Identify applicable prerequisites, execution environments and context for commands where necessary. Distinguish commands from their output.

Do not represent illustrative output as actual verification evidence.

Verify technical claims and executable examples according to applicable documentation, coding, testing and verification requirements.

Preserve applicable licensing, attribution and information-protection requirements. Do not include secrets, confidential information or unauthorized private material in documentation examples.

These presentation conventions do not establish source code formatting standards, new technical contracts, supported interfaces or implementation requirements.

## Diagrams, Visual Resources and Accessibility

Use diagrams, tables, images and other visual resources when they improve understanding of substantive information.

Prefer representations that are maintainable, appropriate to their purpose and accessible to the intended audiences.

Text diagrams, Markdown tables, supported diagram syntax and appropriate image assets may be used where justified.

Provide meaningful alternative text for informative images and sufficient textual explanation of complex diagrams or visual relationships.

Decorative resources should not introduce redundant alternative descriptions.

Do not rely exclusively on images, color, symbols, visual positioning or renderer-specific features to communicate governing requirements, status, warnings, relationships or other essential information.

Use descriptive headings, meaningful link text and logical document structure to support navigation and understanding.

Preserve essential technical information in a form that remains understandable to readers who cannot access or render visual content.

Verify applicable diagram syntax, resource references and rendered presentation where relevant to the deliverable. Report rendering or accessibility verification limitations accurately.

Do not introduce external rendering services, documentation asset hierarchies or additional rendering dependencies without applicable approval.

## Formatting Conformity and Maintenance

Apply these formatting and readability conventions when creating documentation and maintaining affected content within authorized work.

Preserve coherent existing formatting where permitted by these standards and where changes would provide no meaningful improvement.

Correct formatting that impairs interpretation, navigation, accessibility, rendering, technical correctness or maintainability.

Do not perform wholesale reformatting solely to normalize permitted stylistic differences.

Assess existing documentation for applicable conformity requirements and obtain authorization for material corrective work outside the current approved scope.

Preserve governing requirements, meaningful identifiers, references, historical evidence, licensing obligations and approved document responsibilities during formatting maintenance.

Follow applicable review, maintenance and validation requirements. Formatting conformity does not independently establish substantive correctness or verification of documented capabilities.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
