# Coding Standards — JavaScript Language Conventions

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [JavaScript Language Conventions](#javascript-language-conventions)
  - [Variable Declarations and Scope](#variable-declarations-and-scope)
  - [Data Types and Value Semantics](#data-types-and-value-semantics)
  - [Equality and Comparison](#equality-and-comparison)
  - [Type Conversion and Coercion](#type-conversion-and-coercion)
  - [Absence, Null and Default Values](#absence-null-and-default-values)
  - [Numeric Language Conventions](#numeric-language-conventions)
  - [Objects, Collections and Data Representation](#objects-collections-and-data-representation)
  - [Copying, Mutation and Reference Semantics](#copying-mutation-and-reference-semantics)
  - [Functions and Methods](#functions-and-methods)
  - [Conditional Expressions and Control Flow](#conditional-expressions-and-control-flow)
  - [Iteration](#iteration)
  - [Switch Statements](#switch-statements)
  - [Operators and Modern Language Features](#operators-and-modern-language-features)
  - [Strings and Text Operations](#strings-and-text-operations)
  - [Asynchronous Programming and Promise Management](#asynchronous-programming-and-promise-management)
  - [Language Convention Maintenance](#language-convention-maintenance)

## JavaScript Language Conventions

Use approved standard ECMAScript features intentionally and consistently to produce correct, understandable, predictable and maintainable source code.

Follow the approved Programming Language and Runtime Standards, including applicable finalized language-feature, execution compatibility, native module, platform independence, validation and dependency requirements.

Prefer native language facilities where they appropriately satisfy approved requirements.

Select language constructs according to their actual semantics, readability, responsibilities and applicable execution requirements.

Do not introduce unnecessary complexity, speculative abstractions, unapproved language extensions or dependencies merely to avoid appropriate use of standard JavaScript.

Language conventions do not independently establish product requirements, domain representations, architectural structures, public interfaces or technical contracts.

### Variable Declarations and Scope

Use `const` by default for bindings that do not require reassignment.

Use `let` when reassignment is necessary for the associated implementation.

Do not use `var` in ordinary first-party JavaScript source.

Do not introduce undeclared variable assignments, accidental global state or dependencies on implicit global bindings.

Declare variables within the narrowest appropriate scope consistent with their responsibilities and usage.

Initialize bindings before relying on their values.

Prefer one independently meaningful variable declaration per declaration statement.

Related destructuring bindings and other cohesive declaration patterns may be used where they improve clarity.

Avoid unnecessary declaration scope, confusing shadowing and misleading reuse of existing identifiers.

Use descriptive identifiers and meaningful fixed constants according to the approved naming conventions.

Distinguish binding reassignment from mutation of referenced objects and collections.

Do not treat a `const` declaration as evidence of deep immutability or protection against mutation.

Follow applicable module, state ownership, encapsulation and maintainability requirements when establishing longer-lived bindings or shared state.

### Data Types and Value Semantics

Select JavaScript data types according to the meaning, required operations, constraints and applicable contracts of the represented values.

Prefer ordinary primitive values for primitive data.

Do not construct boxed Boolean, Number or String objects as ordinary substitutes for primitive values.

Distinguish primitive values, object references, callable values and other applicable JavaScript representations.

Do not assume that JavaScript's dynamic typing eliminates the need for explicit type constraints or runtime validation.

Use appropriate native type predicates and inspection mechanisms according to the required semantics.

Use `Array.isArray()` when determining whether a value is an array.

Account for the behavior of `typeof`, including its treatment of null and object values.

Do not treat a broad object-type check as proof that a value is a valid record, collection or instance of an expected type.

Use `instanceof` where actual instance or prototype relationships are relevant and its execution-environment semantics are appropriate.

Do not rely on `instanceof` as a universal validation mechanism for externally supplied data.

Use `BigInt`, `Symbol` and other specialized standard ECMAScript values where their semantics, benefits and applicable compatibility requirements justify their use.

Do not introduce specialized value representations into externally governed formats or interfaces without applicable contract support.

Follow the approved runtime validation, defensive coding and technical contract requirements.

### Equality and Comparison

Use strict equality and strict inequality operators, `===` and `!==`, for ordinary explicit equality comparisons.

Do not use loose equality or loose inequality operators in ordinary first-party JavaScript source.

Do not rely on unintended implicit type coercion to establish equality, ordering or other comparison results.

Select comparison operations according to the required value semantics.

Distinguish primitive equality, reference identity, structural equality, ordering, membership and other applicable comparison requirements.

Do not use object reference equality as a substitute for required structural equality.

Do not assume that serializing values produces a reliable general-purpose structural equality mechanism.

Use appropriate native comparison facilities where specialized semantics are required, including `Object.is()` where its treatment of values such as `NaN` and signed zero is relevant.

Account for the comparison semantics of native collections and collection methods.

Validate applicable value types and constraints before performing comparisons where required.

Do not establish domain-specific equality, ordering, normalization or identity rules through general JavaScript conventions.

Follow the applicable approved technical contracts.

### Type Conversion and Coercion

Perform intentional type conversions where they are required by the applicable implementation or technical contract.

Prefer explicit conversion operations when implicit conversion would introduce ambiguity, conceal invalid input or reduce understanding.

Validate applicable input types, permitted representations and resulting values when conversion occurs at a boundary or where correctness depends on the converted representation.

Do not use successful conversion alone as proof that an externally supplied value satisfies its applicable contract.

Do not use truthiness, coercion or permissive parsing as substitutes for required type validation.

Use explicit numeric, Boolean and string conversions according to their actual JavaScript semantics.

Do not assume that converting a nonempty string to a Boolean interprets textual representations such as true or false.

Do not use partial numeric parsing as a general validation mechanism.

Do not silently coerce invalid data into an apparently valid representation unless an applicable approved requirement explicitly establishes that transformation.

Use ordinary JavaScript truthiness and other implicit language semantics only where their behavior matches the intended operation and is sufficiently clear.

Follow applicable defensive coding, runtime validation, format and technical contract requirements.

### Absence, Null and Default Values

Distinguish the absence of a property or value from an explicitly present value where that distinction is meaningful.

Distinguish `undefined`, `null`, `false`, numeric zero, empty strings and empty collections according to their actual semantics.

Do not automatically treat falsy values as missing, invalid or unavailable.

Use explicit comparisons or appropriate presence checks when absence and value semantics require them.

Use nullish coalescing only where both null and undefined are intended to select the fallback.

Use logical OR fallback expressions only where all applicable falsy values are intended to select the fallback.

Use default parameters and destructuring defaults according to their actual treatment of undefined values.

Do not introduce default values that conceal missing required information or violations of applicable contracts.

Use optional chaining where the absence of the associated value or relationship is legitimate.

Do not use optional chaining to suppress failures caused by missing required data, invalid internal assumptions or unfulfilled implementation contracts.

Preserve the distinctions established by applicable approved data formats and technical contracts.

These conventions do not establish a universal project-wide meaning for null, undefined or property absence.

### Numeric Language Conventions

Select numeric representations according to the applicable precision, range, arithmetic and compatibility requirements.

Account for JavaScript Number precision, special numeric values and safe-integer limitations.

Use `Number.isFinite()`, `Number.isInteger()` and `Number.isSafeInteger()` where their respective semantics match the applicable requirement.

Do not substitute coercing numeric predicates for required type-sensitive checks.

Distinguish integer requirements from safe-integer requirements.

Use meaningful named constants for applicable fixed limits, conversion factors and other significant numeric values.

Do not use arbitrary magic numbers where a descriptive constant would materially clarify the intended meaning.

Do not introduce named constants for every ordinary literal without meaningful benefit.

Use bitwise operators for intentional bitwise operations, not as general-purpose numeric validation, truncation or conversion mechanisms.

Preserve applicable precision and representation requirements when converting between numeric types.

Do not silently accept arithmetic results that violate applicable numeric constraints.

Follow the approved defensive coding requirements for arithmetic safety and boundary validation.

Domain-specific ranges, units, limits, numeric representations and arithmetic contracts are established separately.

### Objects, Collections and Data Representation

Select object and collection representations according to their actual semantics and applicable requirements.

Prefer ordinary object and array literals for straightforward object and array construction.

Use arrays where ordered collection semantics are appropriate.

Use `Map`, `Set` and other specialized standard collection facilities where their semantics provide a meaningful benefit.

Do not require a particular collection type solely because it was used in historical implementation.

Account for applicable key identity, uniqueness, iteration order, mutability and ownership semantics.

Distinguish own properties from inherited properties.

Use appropriate own-property checks and enumeration mechanisms where directly owned properties are required.

Prefer `Object.hasOwn()` or another applicable safe own-property inspection mechanism over invoking a potentially overridden property-inspection method on externally supplied objects.

Do not assume that a property is owned directly by an object merely because it can be accessed.

Follow applicable defensive coding requirements when processing externally supplied property names or dynamic keys.

Do not expose specialized JavaScript values through serialized or external data formats that do not support them.

Apply the actual requirements of approved serialization formats rather than assuming that all JavaScript objects and values are directly serializable.

Do not establish a universal object representation, dictionary implementation, collection architecture or data ownership model through these conventions.

### Copying, Mutation and Reference Semantics

Distinguish primitive value assignment from the assignment and sharing of object references.

Do not assume that assigning an object to another binding produces an independent copy.

Use destructuring and spread syntax where they improve clarity and preserve the intended semantics.

Account for the shallow-copy behavior of ordinary object and array copying operations.

Do not represent shallow copies as independent deep copies.

Account for the limitations of `Object.freeze()` and other applicable object-integrity mechanisms.

Do not assume that freezing an object recursively freezes referenced values or prevents all mutation of specialized collection contents.

Select copying, detachment and mutation approaches according to actual ownership, isolation and interface requirements.

Prefer avoiding unintended mutation of arguments, externally owned values and shared references.

Intentional mutation is permitted where it is consistent with approved responsibilities and documented expectations.

Do not rely on naming conventions, JSDoc annotations or binding declarations as substitutes for required runtime state protection.

Follow applicable encapsulation, maintainability, defensive coding and technical contract requirements.

### Functions and Methods

Prefer named function declarations for ordinary named top-level functions.

Use native method syntax for ordinary class and object methods where appropriate.

Prefer arrow functions for short callbacks and other function expressions where their semantics improve clarity.

Select function forms according to applicable binding, invocation, construction, closure and receiver semantics.

Do not use arrow functions as interchangeable replacements for ordinary functions where their lexical binding behavior would change the intended operation.

Prefer focused functions with clear responsibilities and understandable parameters.

Use descriptive names and follow approved source documentation requirements.

Prefer pure functions for calculations, transformations and validation where purity appropriately supports the required behavior.

Do not require every function to be pure when approved responsibilities require mutation, state management, interaction or other side effects.

Document intentional side effects, relevant argument mutation and other material behavioral expectations.

Prefer options objects where several optional settings would otherwise produce unclear positional arguments.

Use rest parameters where they provide a clearer representation of variable argument lists.

Avoid unnecessary reliance on the legacy `arguments` object.

Use default parameters only where the default semantics are appropriate.

Do not impose arbitrary universal limits on function length or parameter count.

Evaluate function structure according to cohesion, complexity, readability and maintainability.

### Conditional Expressions and Control Flow

Use explicit and understandable control-flow structures.

Prefer guard clauses and early returns where they clarify invalid conditions, special cases or completed operations.

Avoid unnecessary nesting and unnecessarily complex Boolean expressions.

Use conditional expressions where they provide concise and understandable value selection.

Avoid nested conditional expressions where they materially impair readability.

Prefer explicit conditional statements when multiple branches involve meaningful behavior, side effects or complex conditions.

Do not conceal unrelated side effects within Boolean expressions or conditional expressions.

Avoid assignments within conditional expressions where they obscure control flow or could be mistaken for comparisons.

Intentional assignment within a condition may be used where a well-established iteration or processing pattern materially improves clarity and the assignment is unambiguous.

Use explicit grouping where operator precedence or evaluation order would otherwise be unclear.

Preserve applicable short-circuit behavior when evaluating expressions.

Use braces and formatting consistent with the approved source formatting requirements.

Do not introduce arbitrary restrictions on the number of returns, branches or conditional statements within a function.

Evaluate control-flow complexity according to applicable maintainability requirements.

### Iteration

Select iteration constructs according to the collection semantics, intended operations and applicable control-flow requirements.

Prefer `for...of` when iterating iterable values where explicit loop control or a sequence of statements is appropriate.

Use conventional indexed `for` loops where index access, index manipulation or specific traversal behavior is required.

Use `while` and `do...while` loops where condition-driven iteration appropriately represents the required behavior.

Use native collection methods where they clearly express mapping, filtering, searching, membership, reduction or other applicable collection operations.

Do not use collection methods solely to avoid ordinary loops.

Avoid unnecessarily complex collection-method chains and reductions where explicit iteration would materially improve understanding.

Do not use `for...in` as the ordinary means of iterating arrays or iterable values.

Prefer applicable own-property enumeration mechanisms when processing an object's own enumerable properties.

Use `for...in` only where its actual property-enumeration semantics are intentional and appropriate.

Account for inherited properties, collection mutation, iteration order and other applicable traversal semantics.

Use `break`, `continue` and early returns where they provide understandable and correct control flow.

Ensure iteration has appropriate progress, termination and resource behavior for its approved responsibilities.

Follow applicable defensive coding and resource-management requirements.

### Switch Statements

Use `switch` statements where they provide a clear representation of multiple alternatives based on a common expression.

Terminate each applicable case explicitly through `break`, `return`, `throw` or another appropriate control transfer unless intentional fall-through applies.

Group adjacent case labels where they intentionally share the same behavior.

Clearly document intentional fall-through between nonempty case bodies.

Use an appropriate block scope when case-local declarations require independent lexical scope.

Provide handling for unmatched values according to the applicable behavior and technical requirements.

Do not introduce an empty or misleading default case solely to satisfy a universal structural convention.

Follow applicable error-handling and validation requirements for unexpected or unsupported values.

### Operators and Modern Language Features

Use JavaScript operators and modern language constructs where their actual semantics support readable and correct implementation.

Use destructuring, spread syntax, rest parameters, template literals, optional chaining, nullish coalescing and logical assignment where their use is appropriate and compatible with approved execution environments.

Use increment and decrement operators where their mutation and evaluation semantics are clear.

Avoid combining increment or decrement operations with unrelated expression behavior where the resulting order or value could be unclear.

Avoid unnecessary chained assignments and comma-operator expressions that obscure independent operations.

Conventional comma-separated expressions may be used where they are appropriate to an established grammatical construct and remain understandable.

Do not confuse grammatical separators with comma-operator expressions.

Use logical assignment operators only where their conditional assignment behavior matches the intended semantics.

Do not use compact syntax solely to reduce source length at the expense of understanding.

Do not assume that a recently standardized language feature is supported by all applicable target environments.

Follow approved language-feature compatibility requirements before introducing new syntax or native facilities.

### Strings and Text Operations

Preserve meaningful string values, Unicode text and applicable external or authored identifiers.

Use appropriate standard string operations according to the intended text semantics.

Distinguish string length, UTF-16 code units, Unicode code points and user-perceived characters where those distinctions materially affect behavior.

Do not assume that every user-perceived character corresponds to one JavaScript string index or code unit.

Apply normalization, trimming, case conversion, parsing and other text transformations only where their intended semantics and applicable requirements justify them.

Do not silently transform invalid identifiers or external data into apparently valid values contrary to applicable contracts.

Select string comparison and ordering operations according to their intended semantics.

Do not assume that locale-sensitive behavior is universally appropriate for technical identifiers or reproducible processing.

Follow applicable language compatibility, source formatting, identifier preservation, security and technical contract requirements.

These conventions do not establish authored text normalization rules, localization requirements, identifier grammars or text-processing architecture.

### Asynchronous Programming and Promise Management

Introduce asynchronous behavior only where approved requirements or authorized implementation responsibilities justify it.

Preserve applicable architectural, execution-order, state integrity, portability and platform-independence requirements.

Prefer `async` functions and `await` expressions where they provide understandable asynchronous control flow.

Use promise composition methods where they accurately express the intended execution and coordination semantics.

Account for the fact that an async function returns a promise.

Do not introduce an async function solely to change its declaration style where asynchronous behavior is unnecessary.

Await, return, appropriately handle or explicitly manage promises according to their applicable responsibilities.

Do not silently abandon promises whose completion or rejection affects required behavior.

Ensure applicable promise rejections are handled at meaningful responsibility boundaries.

Do not assume that passing an async callback to a synchronous collection method causes the collection method to await its completion.

Use sequential asynchronous iteration where ordering or dependencies require sequential completion.

Use concurrent execution only where operation independence, ordering, resource use, cancellation and failure behavior justify it.

Do not use unnecessary asynchronous concurrency to obscure control flow or compromise state consistency.

Do not assume that failure of a promise-coordination operation automatically cancels its remaining underlying operations.

Use asynchronous generators, asynchronous iteration and other specialized asynchronous language features where justified and compatible.

Avoid unnecessary top-level asynchronous module execution.

Do not introduce unapproved timers, background tasks, host-specific scheduling mechanisms, asynchronous architectures or concurrency frameworks.

Follow applicable module, error-handling, security, resource-management and technical contract requirements.

These conventions do not establish whether any particular engine, Creator, host or development operation must be synchronous or asynchronous.

### Language Convention Maintenance

Maintain consistent and intentional JavaScript usage throughout related source code.

Evaluate language-feature choices according to actual requirements, semantics, portability, correctness, readability and maintenance needs.

Avoid unrelated language-feature migrations or stylistic rewrites during otherwise focused development work.

Introduce new language constructs incrementally when they provide a meaningful benefit and satisfy the applicable approved language and runtime requirements.

Do not treat historical usage, external recommendations, editor suggestions or generated code as independent authority to introduce language features or programming practices.

Correct material language-usage problems within authorized scope.

Obtain applicable approval for mandatory requirement deviations, significant technical changes and changes to approved language or runtime constraints.

Verify affected behavior and compatibility according to the applicable development and testing requirements.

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
