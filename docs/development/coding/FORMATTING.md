# Coding Standards — Formatting and Readability

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Source Formatting and Readability](#source-formatting-and-readability)
  - [Encoding and Line Endings](#encoding-and-line-endings)
  - [Indentation and Whitespace](#indentation-and-whitespace)
  - [Line Length and Wrapping](#line-length-and-wrapping)
  - [Blocks and Brace Placement](#blocks-and-brace-placement)
  - [Statements and Semicolons](#statements-and-semicolons)
  - [String Formatting and Quotation Marks](#string-formatting-and-quotation-marks)
  - [Collection and List Formatting](#collection-and-list-formatting)
  - [Operator, Expression and Declaration Spacing](#operator-expression-and-declaration-spacing)
  - [Logical Separation and Readability](#logical-separation-and-readability)
  - [Formatting Exceptions and Preservation](#formatting-exceptions-and-preservation)
  - [Formatting Configuration and Verification](#formatting-configuration-and-verification)
- [Editor-Independent Formatting Configuration](#editor-independent-formatting-configuration)
  - [Configuration Scope and Organization](#configuration-scope-and-organization)
  - [Ordinary Formatting Properties](#ordinary-formatting-properties)
  - [Whitespace and Content Preservation](#whitespace-and-content-preservation)
  - [Configuration Authority and Precedence](#configuration-authority-and-precedence)
  - [Editor Compatibility and Limitations](#editor-compatibility-and-limitations)
  - [Specialized Resources and Configuration Exceptions](#specialized-resources-and-configuration-exceptions)
  - [Configuration Maintenance and Verification](#configuration-maintenance-and-verification)

## Source Formatting and Readability

Maintain consistently formatted source code that supports comprehension, review, maintenance and collaboration across applicable development environments.

Apply formatting conventions according to the resource's language, format, approved responsibilities and applicable execution requirements.

Preserve syntactic validity, program behavior, meaningful literal content and applicable technical requirements when formatting source code.

Do not introduce unnecessary formatting complexity, unrelated formatting changes or presentation choices that materially reduce readability.

Use approved editor-independent formatting configuration where supported.

Formatting configuration and editor behavior do not independently establish conformity with these Coding Standards.

### Encoding and Line Endings

Use UTF-8 encoding without a byte order mark for ordinary first-party JavaScript source files.

Use LF line endings.

End nonempty ordinary source files with a final newline.

Do not introduce unnecessary blank lines at the beginning or end of source files.

Preserve applicable encoding, line-ending and content requirements for externally governed resources, licensing material, specialized formats and intentionally constructed verification data.

Do not modify meaningful literal content solely to achieve formatting conformity.

Follow the applicable supporting-format and Documentation Standards requirements for other repository resources.

### Indentation and Whitespace

Use four spaces for each ordinary JavaScript indentation level.

Do not use tab characters for source code indentation.

Indent nested blocks, multiline declarations, collection elements, parameters, arguments and continuation expressions consistently according to their logical structure.

Use one additional indentation level for ordinary continuation lines unless a different layout is necessary to preserve meaning or materially improve readability.

Do not introduce unnecessary alignment padding.

Use whitespace consistently to communicate grammatical structure and logical relationships.

Remove unnecessary trailing whitespace from ordinary JavaScript source lines.

Preserve whitespace where it forms meaningful literal content, externally governed material or intentionally constructed verification data.

Do not indiscriminately normalize whitespace inside strings, template literals, regular expressions, embedded content or other representations where the resulting value or interpretation could change.

### Line Length and Wrapping

Prefer source lines of no more than 100 columns.

Do not exceed 120 columns in ordinary JavaScript source lines unless a defined exception applies.

Include indentation and continuation indentation when assessing line length.

Break long expressions, argument lists, parameter lists, declarations and collection literals at natural grammatical and logical boundaries.

Prefer wrapping that clearly communicates relationships between related expressions and declarations.

Do not introduce excessive nesting, unnecessary intermediate declarations or artificial expression changes solely to satisfy a line-length target.

Do not break tokens, identifiers, string values or other syntactic elements in a manner that changes their interpretation or behavior.

The following circumstances may justify exceeding the ordinary maximum:

- Required licensing notices or externally governed text.
- URLs, paths, identifiers or other indivisible values.
- Meaningful strings, regular expressions and literal data.
- Intentionally constructed verification data or format-specific requirements.
- Source lines whose necessary wrapping would materially reduce readability without providing a corresponding maintenance benefit.

Use these exceptions only where applicable.

A readability-based exception must not be used to routinely avoid appropriate wrapping or logical decomposition.

Document material or recurring deviations where required by the applicable review and exception requirements.

Apply the Documentation Standards to Markdown prose and documentation presentation. The JavaScript line-length convention does not establish a global Markdown line-length limit.

### Blocks and Brace Placement

Use braces for the bodies of conditional statements and loops, including single-statement bodies.

Place opening braces on the same line as their associated declaration or control-flow header for ordinary class, function and statement blocks.

Place the closing brace of a multiline block on its own line, aligned with the indentation level of its associated block header.

Place continuation keywords such as `else`, `catch` and `finally` on the same line as the preceding closing brace.

Place the terminating `while` clause of a `do...while` statement on the same line as the preceding closing brace where practical.

Indent statements within blocks by one additional indentation level.

Prefer multiline formatting for nonempty executable statement blocks.

Empty blocks may use a compact representation where their purpose and behavior are legitimate and evident.

Do not use compact block formatting to obscure control flow or conceal meaningful behavior.

Apply the applicable JavaScript language and defensive coding conventions when evaluating control-flow structures and empty blocks.

### Statements and Semicolons

Write explicit semicolons wherever the applicable JavaScript statement, declaration or class-field syntax uses a terminating semicolon.

Do not rely on automatic semicolon insertion as the ordinary statement-termination convention.

Do not append unnecessary semicolons to ordinary class declarations, function declarations or control-flow blocks whose grammar does not require a terminating semicolon.

Use terminating semicolons where required by an enclosing declaration or expression, including declarations initialized with function, class or object expressions.

Prefer one statement per source line.

Ordinary syntactic structures that contain multiple related expressions or clauses, including conventional `for` loop headers, are not treated as multiple source statements for this convention.

Do not combine unrelated statements on a single line.

Preserve JavaScript grammar restrictions and expression relationships when inserting or removing line breaks.

Do not place a line break between a control-flow keyword and its associated expression or label where doing so could alter interpretation or produce invalid syntax.

### String Formatting and Quotation Marks

Use single quotation marks for ordinary JavaScript string literals.

Double quotation marks may be used when they materially reduce unnecessary escaping or preserve clearer representation of the string's contents.

Use template literals where interpolation or intentional multiline content provides a meaningful benefit.

Prefer ordinary string literals for simple fixed strings that do not require interpolation or multiline representation.

Do not introduce template literals solely as an alternative quotation style without a meaningful readability or representation benefit.

Preserve the intended contents, escaping, Unicode characters, whitespace and line breaks of string values.

Do not alter identifiers, authored content, serialized values or externally defined text merely to achieve quotation or formatting conformity.

Use unquoted object property names where they are valid and appropriate JavaScript property identifiers.

Quote property names where required by JavaScript syntax, applicable external data contracts or meaningful representation needs.

Preserve externally defined property names exactly where their identity is governed by an applicable contract or format.

Apply the quotation requirements of JSON, HTML, CSS, YAML and other supporting formats independently of JavaScript string-literal conventions.

### Collection and List Formatting

Use compact single-line formatting for short array literals, object literals, argument lists, parameter lists and import or export lists where their contents remain clearly readable.

Use multiline formatting when collection size, expression complexity, line length or logical organization makes compact formatting less readable.

For ordinary multiline collection literals and comma-separated lists, place individual elements, properties, parameters, arguments or imported or exported names on separate lines where practical.

Indent multiline contents consistently.

Align closing delimiters with the applicable opening construct or its logical indentation level.

Include a trailing comma after the final element of an ordinary multiline comma-separated list where the applicable JavaScript grammar permits it.

Apply this convention to applicable multiline array and object literals, named import and export lists, parameter lists, argument lists and other permitted JavaScript constructs.

Do not introduce trailing commas into ordinary single-line lists solely for formatting purposes.

Do not add a trailing comma after a rest parameter, a rest binding or another construct where the applicable grammar prohibits it.

Do not introduce array elisions or change collection contents through additional commas.

Do not apply JavaScript trailing-comma conventions to JSON or another format that prohibits them.

Preserve approved language-feature compatibility requirements when using applicable syntax.

### Operator, Expression and Declaration Spacing

Use a single space on either side of ordinary binary, assignment and conditional operators.

Do not insert whitespace within compound operators or other indivisible syntactic tokens.

Do not insert unnecessary spaces between a prefix or postfix unary operator and its associated operand.

Preserve whitespace required by keyword-based operators and other applicable grammar.

Use a single space after commas in ordinary single-line comma-separated lists.

Do not insert a space before a comma or an ordinary statement-terminating semicolon.

Use a single space after the colon separating an ordinary object property name from its value.

Do not insert unnecessary spaces before ordinary object property colons.

Use a space between control-flow keywords and their associated parenthesized conditions.

Do not insert unnecessary spaces between a function or method name and its opening parameter or argument delimiter.

Do not insert unnecessary spaces immediately inside parentheses or array brackets.

Use spaces inside nonempty single-line object literal braces and named import or export braces.

Do not insert unnecessary spaces inside empty delimiter pairs.

Use spaces around arrow-function arrows.

Do not insert unnecessary spaces around property-access punctuation, optional-chaining punctuation or other operators whose grammatical form does not ordinarily require such spacing.

Apply spacing according to actual grammatical context rather than treating all occurrences of a punctuation character as equivalent.

Do not modify string values, regular expressions, template contents or meaningful literal data through expression-spacing conventions.

### Logical Separation and Readability

Use blank lines to separate logically distinct declarations, methods, groups of statements and other coherent source sections.

Prefer one blank line between ordinary logical sections.

Keep closely related statements and declarations together where their relationship improves understanding.

Separate functions, class declarations and other principal declarations sufficiently to make their responsibilities readily distinguishable.

Avoid excessive consecutive blank lines.

Avoid unnecessary horizontal alignment of unrelated declarations, assignment operators, comments or collection values.

Prefer readable source structure over decorative alignment and formatting complexity.

Use consistent continuation formatting for multiline expressions.

Wrap long conditional expressions, Boolean expressions and chained operations at meaningful boundaries.

Prefer a consistent operator-placement approach within a multiline expression.

Introduce intermediate declarations when they provide meaningful clarification, communicate important intermediate values or reduce expression complexity.

Do not introduce intermediate declarations solely to satisfy an arbitrary formatting preference where they would make the code less understandable.

Evaluate expression complexity and decomposition according to the applicable JavaScript language and maintainability requirements.

### Formatting Exceptions and Preservation

Apply ordinary formatting conventions unless an applicable defined exception, approved specialized convention or authorized amendment establishes otherwise.

Preserve required syntax, meaningful data, licensing notices, external resource requirements, compatibility constraints and intentionally constructed verification cases.

Distinguish permitted formatting variations from deviations requiring explicit approval.

A variation expressly permitted by these standards does not require an individual exception approval.

Material departures from recommended practices require appropriate justification.

Departures from mandatory requirements that are not covered by an applicable defined exception require an authorized exception or amendment.

Do not use formatting exceptions to introduce unapproved language features, dependencies, tools, architectural requirements or implementation behavior.

Maintain consistent formatting when creating and modifying applicable source code.

Avoid unrelated formatting-only changes during focused development work unless an applicable maintenance requirement or separate authorization justifies them.

Assess and resolve material formatting inconsistencies according to the approved maintenance, review and exception requirements.

### Formatting Configuration and Verification

Maintain editor-independent formatting configuration consistent with applicable approved Coding Standards and Documentation Standards.

Use supported configuration properties for requirements that can be represented reliably through the approved configuration mechanism.

Do not represent editor settings as comprehensive enforcement of coding conventions.

Contributors remain responsible for applying and reviewing formatting requirements that are not represented by supported configuration properties.

Verify applicable formatting conformity, meaningful content preservation and consistency between authoritative requirements and configuration.

Distinguish configuration syntax verification, expected configuration behavior and actual editor behavior.

Do not claim that all editors enforce identical formatting solely because a shared formatting configuration exists.

Do not introduce editor-specific configuration, automated formatters, linting dependencies or automated enforcement infrastructure without applicable separate approval.

Follow [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md) for the approved quality-tooling disposition and applicable native verification procedures.

## Editor-Independent Formatting Configuration

Maintain a repository-level EditorConfig configuration to communicate applicable approved formatting conventions across development environments.

Use the root-level `.editorconfig` file as the established shared editor-independent formatting configuration.

Follow the approved Coding Standards, Documentation Standards and applicable resource-specific requirements when defining and maintaining formatting properties.

Use standardized EditorConfig syntax and applicable supported properties.

Treat EditorConfig as a representation of applicable formatting requirements rather than an independent source of coding standards authority.

Do not infer new formatting, language, runtime, architecture or tooling requirements solely from configuration properties or editor behavior.

Contributors remain responsible for conformity with applicable approved standards regardless of their chosen development environment or its EditorConfig support.

### Configuration Scope and Organization

Maintain the ordinary EditorConfig configuration at the repository root using the exact filename `.editorconfig`.

Use `root = true` in the configuration preamble to prevent unintended inheritance from EditorConfig files in higher parent directories.

Organize applicable settings into clearly understandable matching sections.

Use explicit patterns for approved ordinary source and documentation formats.

Prefer shared properties for resource formats with genuinely common formatting requirements.

Use more specific matching sections to communicate applicable format-specific differences.

Maintain understandable section ordering and property precedence.

Do not indiscriminately apply ordinary text-formatting properties to every repository resource.

Preserve applicable requirements for unrecognized formats, binary resources, externally governed material, licensing resources and intentionally constructed verification data.

Do not infer that a resource is exempt from applicable Coding Standards or Documentation Standards solely because no EditorConfig section matches it.

Use ordinary lowercase configuration property names and supported property values.

Use meaningful full-line comments where they clarify configuration responsibilities.

Do not use inline comments that could become part of an applicable property value.

### Ordinary Formatting Properties

Configure UTF-8 encoding without a byte order mark, LF line endings, final-newline insertion and space indentation for the approved ordinary JavaScript, HTML, CSS, JSON, YAML, SVG and Markdown resource formats.

Configure four-space indentation for ordinary JavaScript, HTML, CSS and SVG resources.

Configure two-space indentation for ordinary JSON and YAML resources.

Do not configure a fixed indentation width for ordinary Markdown documentation.

Preserve Markdown indentation according to applicable Markdown syntax, nesting and Documentation Standards requirements.

Apply the appropriate ordinary encoding, line-ending, final-newline and whitespace-preservation properties to EditorConfig configuration files.

Do not establish an independent tab-display width without an applicable requirement.

Use the approved configuration patterns and property values as established by the applicable configuration decision.

Do not introduce unsupported or editor-specific properties as substitutes for approved portable formatting conventions.

### Whitespace and Content Preservation

Configure automatic trailing-whitespace removal as disabled for the established matching resource formats.

Preserve meaningful whitespace in source literals, embedded content, markup text, stylesheet values, structured data, configuration scalars, documentation and other applicable representations.

Do not infer that disabling automatic trailing-whitespace removal permits unnecessary trailing whitespace contrary to approved formatting requirements.

Remove unnecessary trailing whitespace through appropriate editing and review where doing so preserves meaningful content.

Do not indiscriminately apply whitespace normalization to resources whose actual contents or semantics could be altered.

Account for encoding conversion, indentation changes, line-ending normalization, final-newline insertion and other editor behavior that could affect meaningful resource representations.

Preserve exact resource representations where required by applicable licensing obligations, externally governed formats, technical contracts or intentionally constructed verification data.

Use appropriate editing approaches that preserve required representations when ordinary formatting settings are unsuitable.

Do not treat compliance with EditorConfig properties as sufficient evidence that meaningful content has been preserved.

### Configuration Authority and Precedence

Interpret EditorConfig matching sections and property precedence according to the applicable EditorConfig specification.

Account for overlapping matching sections and applicable more-specific configuration files.

Do not introduce nested EditorConfig configurations, additional matching scopes or overriding properties without an applicable justified requirement and appropriate authorization.

Preserve consistency between the effective configuration and the authoritative Coding Standards and Documentation Standards.

Resolve configuration conflicts according to the governing documentation authority and applicable approval requirements.

Do not treat a conflicting editor setting or more-specific configuration property as independent authorization to violate an approved standard.

Obtain applicable approval for material amendments to the established shared formatting configuration.

### Editor Compatibility and Limitations

Use development editors and environments capable of preserving applicable source formatting and content requirements.

Prefer applying the established EditorConfig settings where the development environment supports them.

Contributors using environments without applicable EditorConfig support must maintain equivalent conformity through appropriate editing and verification practices.

Do not require a particular editor, integrated development environment, editor extension or local installation solely to satisfy these formatting conventions.

Account for differences in editor integration, supported properties and actual property application.

Do not assume that all editors apply the established configuration identically.

Do not use EditorConfig as a substitute for language-aware formatting, source review, syntax validation, runtime verification or applicable documentation verification.

Do not infer compliance with identifier, quotation, statement, line-length, documentation, licensing, architectural, security or other requirements solely from EditorConfig conformity.

Do not introduce mandatory editor-specific configuration, automated formatters, formatting dependencies or enforcement tooling through the shared configuration.

### Specialized Resources and Configuration Exceptions

Preserve applicable resource-specific requirements where ordinary formatting properties are unsuitable.

Recognize permitted formatting variations and specialized-resource requirements established by the authoritative Coding Standards and Documentation Standards.

Do not modify meaningful content, externally governed material or intentionally constructed verification data solely to achieve ordinary configuration conformity.

Use an appropriate editing method or authorized configuration variation to preserve the applicable resource representation.

Do not introduce broad configuration exclusions or overrides solely to avoid correcting ordinary formatting problems.

Obtain applicable approval for permanent configuration exceptions and material departures from mandatory project requirements that are not covered by an established variation.

Document material configuration exceptions according to applicable coding standards maintenance, review and development requirements.

Do not treat an approved formatting variation as an exception to applicable licensing, security or technical contract obligations.

### Configuration Maintenance and Verification

Maintain the shared formatting configuration consistently with approved coding and documentation conventions.

Review the configuration when applicable formatting requirements, resource formats or development-environment requirements change.

Verify configuration syntax, supported property names, property values, section organization and expected matching behavior.

Verify the applicable effective properties for representative recognized and unrecognized resource paths.

Assess overlapping section precedence and applicable configuration discovery behavior.

Verify consistency between the configuration and the authoritative requirements for encoding, line endings, final newlines, indentation and meaningful whitespace preservation.

Verify the configuration file's own applicable encoding, line endings, final newline and formatting.

Verify that introducing or modifying shared formatting settings has not unintentionally changed existing resources or unrelated repository configuration.

Distinguish configuration source inspection, specification-based property resolution, actual EditorConfig core processing and actual editor behavior.

Use available authorized verification mechanisms appropriate to the claimed verification results.

Do not claim successful EditorConfig core execution, editor integration or automatic formatting behavior when those activities have not been performed.

Do not introduce new permanent verification dependencies or development tooling solely to validate the shared configuration without applicable approval.

Record applicable verification results, limitations, discrepancies and approved exceptions according to established development requirements.

Correct material configuration inconsistencies within authorized scope.

Follow the approved coding standards maintenance, review, exception and development verification requirements.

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
