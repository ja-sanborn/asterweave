# Coding Standards — Supporting Format Conventions

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Supporting Format Conventions](#supporting-format-conventions)
  - [Common Supporting Resource Conventions](#common-supporting-resource-conventions)
  - [HTML Conventions](#html-conventions)
  - [HTML and CSS Identifier Conventions](#html-and-css-identifier-conventions)
  - [CSS Conventions](#css-conventions)
  - [JSON Conventions](#json-conventions)
  - [YAML Conventions](#yaml-conventions)
  - [SVG Conventions](#svg-conventions)
  - [Markdown and Documentation Resources](#markdown-and-documentation-resources)
  - [Supporting Resource Comments and Documentation](#supporting-resource-comments-and-documentation)
  - [Supporting Resource Licensing](#supporting-resource-licensing)
  - [Embedded Content and Representation Boundaries](#embedded-content-and-representation-boundaries)
  - [Supporting Resource Verification and Maintenance](#supporting-resource-verification-and-maintenance)

## Supporting Format Conventions

Maintain valid, readable, cohesive and maintainable supporting implementation resources.

Use approved markup, styling, data, configuration and other supporting formats according to their actual responsibilities and applicable requirements.

Follow the approved Programming Language and Runtime Standards, Documentation Standards, source organization, formatting, licensing, defensive coding and technical contract requirements.

Apply format-specific conventions according to the actual syntax, semantics and intended consuming environment of the resource.

Do not apply JavaScript-specific syntax or formatting conventions indiscriminately to other formats.

Do not introduce additional implementation languages, preprocessors, proprietary syntax extensions, format-processing dependencies or mandatory transformation mechanisms without applicable approval.

Supporting-format conventions do not independently establish product architecture, presentation technologies, data schemas, configuration contracts, distribution formats or implemented capabilities.

### Common Supporting Resource Conventions

Use UTF-8 encoding without a byte order mark, LF line endings and a final newline for ordinary nonempty first-party supporting text resources.

Use spaces rather than tab characters for ordinary indentation.

Apply the following ordinary indentation conventions:

| Resource format | Spaces per indentation level |
|---|---:|
| HTML | 4 |
| CSS | 4 |
| JSON | 2 |
| YAML | 2 |
| SVG | 4 |

Apply the approved JavaScript and Markdown conventions to their respective resources.

Use consistent indentation and logical separation according to the resource's grammatical structure.

Prefer ordinary supporting-resource lines of no more than 100 columns where practical.

Do not impose a universal maximum line length on supporting formats where their syntax, literal content or responsibilities make longer lines appropriate.

Wrap long declarations and structures at meaningful boundaries where doing so preserves their interpretation and improves readability.

Remove unnecessary trailing whitespace where it does not form meaningful content.

Preserve meaningful whitespace, text, escaping, Unicode characters, ordering, precision and other representation requirements.

Do not mechanically normalize formatting where doing so could alter parsed data, rendered content, resource identity or execution behavior.

Use descriptive resource names consistent with the approved source organization conventions.

Preserve exact externally governed filenames, extensions, identifiers, names and representations.

Follow applicable approved configuration requirements where editor-independent formatting properties can appropriately express these conventions.

### HTML Conventions

Use standard HTML syntax appropriate to the applicable approved presentation environment and resource responsibilities.

Prefer meaningful semantic HTML elements over unnecessary generic containers.

Organize related content and controls into understandable document structures.

Use lowercase ordinary HTML element and attribute names.

Preserve names and capitalization required by embedded foreign-content formats, external contracts and applicable specifications.

Use double quotation marks for ordinary HTML attribute values.

Use explicit closing tags for ordinary non-void HTML elements.

Do not introduce closing tags for void elements.

Prefer the ordinary HTML representation of void elements without an unnecessary trailing self-closing slash.

Preserve the actual syntax requirements of XHTML, XML and embedded SVG where applicable.

Use ordinary Boolean attribute syntax according to the intended presence or absence semantics.

Do not represent an HTML Boolean attribute as false solely by assigning the string value `false` to a present attribute.

Include applicable document declarations, language information, encoding declarations and other document metadata where required by the resource's responsibilities.

Do not require complete document-level declarations in ordinary fragments where they are not applicable.

Use four spaces for ordinary HTML nesting and continuation indentation.

Keep short, readable elements and their associated text together where appropriate.

Prefer multiline attribute formatting where element complexity or line length makes compact formatting less readable.

Preserve meaningful inline whitespace, text-node contents and preformatted content.

Do not introduce or remove whitespace around inline elements solely for formatting where doing so changes meaningful presentation.

Use descriptive identifiers, classes and custom data attributes according to the applicable interface and naming conventions.

Preserve unique element identifiers within their applicable document scope.

Use semantic elements, associated labels and appropriate accessibility information according to actual content and approved presentation requirements.

Do not add unnecessary accessibility attributes that duplicate or misrepresent native element semantics.

Maintain understandable relationships between markup, associated styles and implementation behavior.

Prefer keeping substantive JavaScript behavior and styles in their appropriate associated implementation resources.

Do not introduce inline executable event-handler attributes as an ordinary first-party implementation convention.

Inline styles, embedded styles and embedded scripts may be used where an applicable approved resource, presentation or distribution responsibility justifies them.

Follow the approved JavaScript, CSS, licensing and defensive coding requirements for embedded content.

Do not treat HTML comments, hidden elements or presentation restrictions as mechanisms for protecting sensitive information or enforcing authorization.

Use appropriate context-sensitive handling of externally supplied text, attributes, URLs and markup.

HTML conventions do not establish an approved browser host, Creator interface, accessibility certification, component framework or presentation architecture.

### HTML and CSS Identifier Conventions

Use descriptive lowercase hyphen-separated names for ordinary first-party CSS classes and HTML identifiers where their identities are controlled by the associated implementation.

Use descriptive lowercase hyphen-separated name components for ordinary custom HTML data attributes.

Preserve the required `data-` prefix and applicable HTML naming semantics.

Use consistent names for related markup, style selectors and associated JavaScript references.

Account for applicable JavaScript representations of HTML attributes and CSS properties.

Do not require JavaScript source identifiers to reproduce the punctuation of markup and stylesheet identifiers.

Preserve externally governed identifiers, established interfaces, case-sensitive names and applicable format requirements.

Do not rename established identifiers solely to impose stylistic uniformity where doing so would violate compatibility or external contracts.

Do not introduce mandatory CSS naming methodologies, component naming frameworks or architectural conventions through these identifier requirements.

### CSS Conventions

Use standard CSS syntax and features appropriate to the applicable approved execution environments.

Organize stylesheet rules according to meaningful presentation responsibilities and understandable relationships.

Use four spaces for ordinary declaration-block indentation and applicable nested constructs.

Place opening braces on the same line as their associated selector or rule header.

Place closing braces on their own line for ordinary multiline rule blocks.

Prefer one declaration per source line.

Separate ordinary property names from their values using a colon followed by a space.

Terminate ordinary declarations with semicolons, including the final declaration in a block.

Use blank lines to separate meaningful rule groups.

Prefer single quotation marks for ordinary CSS string values where that representation is valid and appropriate.

Quote resource URLs where doing so improves clarity or is required by their representation.

Preserve meaningful string escaping, URL values, selector whitespace and other syntactically significant content.

Use lowercase ordinary CSS property names and descriptive lowercase hyphen-separated first-party custom property names.

Preserve the required double-hyphen prefix for custom property names.

Preserve case-sensitive identifiers, externally governed values and applicable format-specific capitalization.

Prefer selectors whose responsibilities and matching behavior are understandable.

Avoid unnecessarily broad, fragile or deeply coupled selectors where a clearer appropriate alternative exists.

Use meaningful custom properties where they improve consistency or maintainability.

Do not introduce unnecessary custom properties or abstractions solely to replace every literal style value.

Use appropriate units and value representations according to actual presentation requirements.

Do not remove units, change precision or normalize values where doing so could alter interpretation.

Maintain understandable cascade, specificity, inheritance and declaration-order behavior.

Preserve meaningful fallback declarations and ordering relationships.

Do not reorder declarations, selectors or rule groups solely for stylistic conformity where doing so could change behavior.

Do not require alphabetical property ordering or a universal property-grouping taxonomy.

Avoid unnecessary use of `!important` and other mechanisms that complicate ordinary cascade management.

Use such mechanisms only where their actual responsibilities and constraints justify them.

Use comments to explain meaningful presentation decisions, compatibility considerations or non-obvious cascade behavior.

Preserve applicable security, portability, licensing and external resource requirements.

Do not introduce CSS preprocessors, utility-class frameworks, mandatory design tokens, stylesheet generation mechanisms or other unapproved dependencies through these conventions.

CSS conventions do not establish a particular visual design system, layout architecture, theme model or browser compatibility commitment.

### JSON Conventions

Use valid standard JSON syntax for resources designated as JSON.

Follow applicable JSON specifications, consuming-environment requirements and approved data contracts.

Use UTF-8 encoding without a byte order mark for ordinary first-party JSON resources.

Use two spaces for ordinary JSON indentation.

Use double quotation marks for object member names and string values.

Use standard JSON representations for objects, arrays, numbers, strings, Boolean values and null.

Do not use JavaScript-specific object-literal syntax, single-quoted strings, unquoted member names, comments, trailing commas or executable expressions in JSON resources.

Do not represent undefined, functions, symbols, BigInt values or specialized JavaScript objects as native JSON values.

Preserve applicable explicit serialization contracts where specialized values are intentionally represented through supported JSON data.

Do not use duplicate object member names in ordinary first-party JSON resources.

Maintain descriptive member names consistent with applicable approved data contracts.

Preserve exact externally governed and contract-defined member names.

Prefer readable multiline formatting for nonempty objects and arrays containing substantive data.

Compact representations may be used for short and clearly understandable structures where they do not conflict with applicable requirements.

Use a colon followed by a space between an ordinary object member name and its value.

Use consistent comma separation and delimiter placement.

Preserve meaningful array ordering and applicable object member ordering requirements.

Prefer logical member organization where it improves understanding and maintenance.

Do not require alphabetical member ordering or a universal canonical serialization order.

Preserve intended numeric values, supported precision and meaningful string representations.

Do not assume that every number expressible in JSON syntax satisfies applicable JavaScript numeric or domain constraints.

Do not silently convert unsupported values into apparently valid JSON representations contrary to applicable contracts.

Do not treat successful JSON parsing or serialization as sufficient proof of schema validity, value validity, reference integrity or authorization.

Account for parser behavior that may discard information, including duplicate object member names, where preserving or detecting that information is required by the applicable contract.

Do not infer that checking an already parsed object can establish the absence of duplicate names in its original serialized representation.

Use appropriate accompanying documentation or licensing notices instead of introducing invalid comments or unapproved data properties.

Follow the approved licensing, defensive coding, validation and technical contract requirements.

These conventions do not establish game definition schemas, save formats, canonical JSON representations, duplicate-name rejection mechanisms or serialized compatibility contracts.

### YAML Conventions

Use valid YAML syntax according to the applicable consuming environment, supported specification and approved configuration or data requirements.

Use YAML 1.2.2 as a general format reference while preserving applicable platform-specific parser, schema and configuration requirements.

Use two spaces for ordinary YAML indentation.

Do not use tabs for YAML indentation.

Prefer block-style mappings and sequences for ordinary structured YAML resources.

Indent nested sequence entries and mapping contents consistently according to their actual structure.

Use compact flow-style collections where they provide a clear representation of simple values and remain appropriate to the consuming environment.

Use consistent separation between mapping keys and values.

Prefer unquoted plain scalars where their intended type, value and interpretation are unambiguous.

Quote strings where necessary to preserve their intended type, value or syntactic representation.

Prefer single-quoted strings where quoting is appropriate and escape-sequence interpretation is unnecessary.

Use double-quoted strings where their escape semantics or representation provide a meaningful benefit.

Account for parser-specific implicit type resolution, including Boolean-like, numeric-like, date-like and null-like scalar representations.

Preserve identifiers, leading zeros, exact text and other meaningful scalar content.

Use lowercase `true` and `false` for ordinary Boolean values.

Use explicit `null` where an intentional null value requires an unambiguous representation.

Preserve distinctions among absent values, empty strings, null values and other supported representations.

Do not use duplicate mapping keys in ordinary first-party YAML resources.

Preserve externally governed keys, values and configuration structures.

Use literal and folded block scalars according to their actual line-break and whitespace semantics.

Select block scalar chomping and indentation indicators according to the intended resulting value.

Do not change scalar style, indentation, folding or chomping solely for formatting where doing so could alter the represented content.

Use document markers, directives and explicit tags where required or meaningfully justified by applicable resource semantics.

Avoid unnecessary YAML anchors, aliases, custom tags and merge mechanisms.

Use such mechanisms only where their semantics, parser support, readability and security implications justify them.

Do not use YAML mechanisms that construct or execute arbitrary objects or executable instructions from untrusted data.

Account for alias expansion, cyclic representations and other resource-consumption risks where applicable.

Preserve meaningful sequence ordering and applicable configuration ordering requirements.

Prefer logical mapping organization rather than arbitrary alphabetical ordering.

Use comments to explain meaningful configuration decisions, constraints or externally governed requirements.

Preserve applicable licensing notices and meaningful embedded content.

Do not assume that all YAML parsers, schemas and consuming services interpret the same representation identically.

Verify applicable configuration behavior using the intended consuming environment where required.

YAML conventions do not establish YAML as an approved game definition or save format, a mandatory parser dependency, a workflow configuration or a particular infrastructure implementation.

### SVG Conventions

Use valid standard SVG markup appropriate to the resource's intended representation and applicable consuming environment.

Distinguish standalone SVG documents from SVG fragments embedded within HTML or other supported resources.

Preserve applicable XML syntax, namespace and foreign-content parsing requirements.

Include the applicable SVG namespace where required by the resource representation.

Preserve XML declarations and other document-level declarations where required.

Do not introduce unnecessary document declarations solely for visual conformity.

Use four spaces for ordinary SVG nesting and continuation indentation.

Use double quotation marks for ordinary SVG attribute values.

Preserve case-sensitive element names, attribute names, identifiers and namespace semantics.

Do not apply ordinary lowercase HTML naming conventions to case-sensitive SVG names.

Use explicit closing tags or valid self-closing syntax according to the associated element and applicable markup representation.

Prefer readable grouping and meaningful logical organization of related graphical elements.

Use descriptive identifiers where they provide meaningful reference or maintenance responsibilities.

Preserve unique identifiers and applicable internal references.

Maintain appropriate relationships among geometry, coordinate systems, transforms, styles, definitions and referenced resources.

Preserve meaningful path data, numeric precision, coordinate values, text content and whitespace.

Do not reduce numeric precision, simplify paths or reorganize graphical structures solely for formatting where doing so could alter intended appearance or behavior.

Do not require arbitrary line wrapping of indivisible path data or other meaningful attribute values.

Include appropriate accessible descriptions where required by the resource's actual presentation responsibilities.

Do not require descriptive text for purely decorative resources where such text would misrepresent their intended accessibility behavior.

Preserve applicable licensing notices and externally governed graphical content.

Treat imported SVG as potentially active content rather than assuming that it is inherently passive image data.

Do not introduce scripts, executable event handlers or unrestricted external resource references into ordinary first-party SVG assets.

Use specialized active SVG capabilities only where applicable requirements and separate approval justify them.

Apply appropriate validation and context-specific security protections to externally supplied SVG resources.

Preserve applicable offline operation, portability and resource-loading requirements.

Do not introduce mandatory SVG optimization tools, vector graphics frameworks, asset-processing dependencies or graphical presentation architecture through these conventions.

### Markdown and Documentation Resources

Follow the authoritative Documentation Standards for ordinary Markdown documentation and other applicable documentation resources.

Preserve the approved documentation encoding, line-ending, final-newline, indentation, naming and source presentation requirements.

Do not impose JavaScript or supporting-format indentation and line-length conventions on ordinary Markdown prose.

Preserve intentional Markdown hard line breaks, nested structures, literal examples and other meaningful whitespace.

Apply relevant coding and supporting-format conventions to code examples where appropriate to their illustrative purpose.

Preserve exact externally governed examples and intentionally nonconforming verification illustrations.

Clearly distinguish illustrative fragments, complete examples and deliberately invalid representations where necessary.

Do not present a documentation example as implemented behavior or successful verification without applicable evidence.

Preserve applicable documentation licensing, attribution, authoritative references and verification requirements.

These conventions do not supersede or duplicate the authoritative Documentation Standards.

### Supporting Resource Comments and Documentation

Use comments appropriate to the actual resource format.

Use meaningful comments to communicate non-obvious constraints, configuration decisions, presentation behavior, compatibility considerations and other relevant implementation responsibilities.

Avoid comments that merely repeat obvious syntax or retain obsolete implementation alternatives.

Do not introduce invalid comment syntax into formats that do not support it.

Use appropriate accompanying documentation where inline comments are unsuitable.

Reference applicable authoritative requirements rather than unnecessarily duplicating detailed technical contracts.

Preserve externally required comments, approved directives, licensing notices and meaningful verification content.

Do not impose JavaScript-specific JSDoc declaration coverage on non-JavaScript resources.

Apply the approved JavaScript source documentation requirements to associated JavaScript implementations and applicable embedded JavaScript declarations.

Follow the approved source documentation, licensing and supporting resource conventions.

### Supporting Resource Licensing

Apply the approved source licensing and attribution requirements according to the actual resource license and format.

Use the approved exact format-appropriate notices for ordinary MPL-covered HTML, CSS, YAML and SVG implementation resources.

Preserve applicable declarations, directives and required leading content.

Use appropriate accompanying notices for JSON and other resources without suitable inline comment support.

Do not introduce synthetic licensing properties or invalid syntax solely to communicate licensing information.

Preserve applicable third-party notices, externally governed resources, creator attribution and contributor rights.

Do not infer that a resource is governed by MPL-2.0 solely because it uses an approved supporting format.

Follow the authoritative Documentation Standards for applicable documentation licensing conventions.

### Embedded Content and Representation Boundaries

Account for the syntax and interpretation of embedded content according to both its own format and the enclosing resource.

Apply appropriate conventions to embedded JavaScript, stylesheets, structured data, markup and literal text.

Preserve required escaping, delimiter handling, whitespace and interpretation boundaries.

Do not assume that content valid in one standalone format can be embedded unchanged in another format.

Do not introduce external data into executable or interpreted content without applicable validation and context-sensitive safeguards.

Preserve applicable platform-independence, offline operation, security and distribution requirements.

Do not introduce proprietary templates, embedded languages, executable data formats or transformation frameworks without applicable approval.

These conventions do not establish an approved templating mechanism, component architecture or distribution format.

### Supporting Resource Verification and Maintenance

Maintain supporting resources consistently with their applicable responsibilities, format specifications and approved requirements.

Verify applicable syntax, formatting, representation, references and meaningful content preservation.

Verify applicable parsed values, rendered behavior, configuration interpretation or other consuming-environment behavior where required.

Distinguish source inspection, format parsing, schema validation, rendered inspection and actual application or configuration execution.

Do not treat successful parsing as sufficient evidence of semantic validity, security, compatibility or correct consuming-environment behavior.

Do not claim actual parser, browser, application or configuration verification when the applicable activity has not been performed.

Preserve existing approved configurations, external resource requirements and applicable technical contracts when modifying supporting resources.

Correct material supporting-resource conformity problems within authorized scope.

Avoid unrelated retrospective formatting, serialization and resource reorganization changes during otherwise focused development work.

Preserve specialized resources and intentionally constructed verification data whose exact representations are necessary.

Obtain applicable approval for material changes to established formats, technical contracts, consuming-environment requirements and mandatory convention deviations.

Do not introduce mandatory formatters, markup validators, schema-processing dependencies, preprocessors or automated format-enforcement infrastructure without applicable separate approval.

Follow applicable coding standards maintenance, review, exception and development verification requirements.

## Related Documentation

- [Authoritative entry point](../CODE_STYLE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../CODE_STYLE.md#illustrative-examples)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
