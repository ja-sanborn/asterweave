# Engineering Concepts

## Purpose and Scope

This non-normative reference explains established software engineering concepts for Asterweave's human and AI contributors, maintainers and developers. It supports shared terminology, conceptual understanding and practical engineering judgment. It is not a programming tutorial or a source of additional project requirements.

The [Coding Standards](CODE_STYLE.md), including [Code Quality and Maintainability](coding/CODE_QUALITY.md), remain authoritative for engineering practices. Approved product requirements, architecture, decisions and technical contracts govern their respective subjects. This reference does not prescribe particular design patterns, architectures, interfaces or implementations for Asterweave. All examples are fictional, illustrative and independent of the engine's actual or approved design. Expected example results describe the intended behavior, not verification evidence.

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Object-Oriented Programming](#object-oriented-programming)
  - [Objects](#objects)
  - [Classes](#classes)
  - [Abstraction](#abstraction)
  - [Encapsulation](#encapsulation)
  - [Inheritance](#inheritance)
  - [Polymorphism](#polymorphism)
- [SOLID Principles](#solid-principles)
  - [Single Responsibility Principle (SRP)](#single-responsibility-principle-srp)
  - [Open/Closed Principle (OCP)](#openclosed-principle-ocp)
  - [Liskov Substitution Principle (LSP)](#liskov-substitution-principle-lsp)
  - [Interface Segregation Principle (ISP)](#interface-segregation-principle-isp)
  - [Dependency Inversion Principle (DIP)](#dependency-inversion-principle-dip)
- [General Engineering Principles](#general-engineering-principles)
  - [DRY (Don't Repeat Yourself)](#dry-dont-repeat-yourself)
  - [KISS (Keep It Simple)](#kiss-keep-it-simple)
  - [YAGNI (You Aren't Gonna Need It)](#yagni-you-arent-gonna-need-it)
- [Software Design Concepts](#software-design-concepts)
  - [Cohesion](#cohesion)
  - [Coupling](#coupling)
  - [Composition](#composition)
  - [Delegation](#delegation)
  - [Separation of Concerns](#separation-of-concerns)
- [Gang of Four Design Patterns](#gang-of-four-design-patterns)
  - [Creational Patterns](#creational-patterns)
    - [Abstract Factory](#abstract-factory)
    - [Builder](#builder)
    - [Factory Method](#factory-method)
    - [Prototype](#prototype)
    - [Singleton](#singleton)
  - [Structural Patterns](#structural-patterns)
    - [Adapter](#adapter)
    - [Bridge](#bridge)
    - [Composite](#composite)
    - [Decorator](#decorator)
    - [Facade](#facade)
    - [Flyweight](#flyweight)
    - [Proxy](#proxy)
  - [Behavioral Patterns](#behavioral-patterns)
    - [Chain of Responsibility](#chain-of-responsibility)
    - [Command](#command)
    - [Interpreter](#interpreter)
    - [Iterator](#iterator)
    - [Mediator](#mediator)
    - [Memento](#memento)
    - [Observer](#observer)
    - [State](#state)
    - [Strategy](#strategy)
    - [Template Method](#template-method)
    - [Visitor](#visitor)
- [Applying Engineering Judgment](#applying-engineering-judgment)
- [References and Further Reading](#references-and-further-reading)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Object-Oriented Programming

Object-oriented programming (OOP) organizes software around objects with identifiable responsibilities, state and operations. It supports reasoning about cooperating entities rather than only sequences of instructions. JavaScript supports object-oriented, functional and procedural styles; using OOP does not require a class for every responsibility. The [MDN introduction to OOP](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming) and [prototype-chain guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) provide further context.

### Objects

An object is a software entity that can group properties and behavior and has its own identity. Objects help represent related information and operations together. Two objects may contain equal values while remaining distinct entities. For example, two identical lanterns in a game may each have their own remaining fuel. Not every value needs object identity; a plain number may be sufficient for a quantity.

### Classes

A class describes how instances of an object type are constructed and how they share behavior. Classes can make repeated construction and shared responsibilities understandable. A class for a fictional door might describe its initial locked state and available operations. In JavaScript, class syntax works with the prototype-based object model; ordinary object literals and factory functions are also valid ways to create objects. A class is useful when it captures a meaningful common design, not merely to wrap a function or value.

### Abstraction

Abstraction exposes the features of a concept that matter to a particular collaborator while omitting irrelevant detail. It allows reasoning about what a component does without requiring knowledge of every implementation choice. For example, a narrative selector can ask whether a condition is satisfied without knowing how that condition is represented. An abstraction is valuable when it reflects a stable, meaningful responsibility; a wrapper that merely renames operations can add work without reducing complexity. Abstraction concerns the model presented to a collaborator, whereas encapsulation concerns how implementation and state are organized and accessed.

### Encapsulation

Encapsulation groups related data and behavior and establishes boundaries for interaction with internal state. It can help maintain invariants (conditions that remain true across valid operations) and reduce dependency on internal representations. Information hiding is the closely related design principle of concealing decisions likely to change, such as storage formats or algorithms. Encapsulation can support information hiding, but merely declaring data private does not ensure that design decisions are hidden. Excessive access layers can add complexity without meaningful protection.

The following standalone illustrative JavaScript example uses a closure to retain internal state and expose a limited operation. It is not an Asterweave interface.

```javascript
function createLantern() {
    let fuel = 2;

    return {
        burn() {
            if (fuel === 0) {
                return false;
            }

            fuel -= 1;
            return true;
        },
    };
}

const lantern = createLantern();
const results = [lantern.burn(), lantern.burn(), lantern.burn()];
// Expected results: [true, true, false].
```

Private class fields and module-local bindings are other language mechanisms that can restrict direct access. Such mechanisms are not a substitute for appropriate security boundaries.

### Inheritance

Inheritance allows one type or object to obtain behavior from another and, where appropriate, specialize it. It can reuse stable behavior among related entities, such as different kinds of fictional container that preserve common container expectations. In JavaScript, property lookup can proceed through linked prototype objects; class extension uses this prototypal model rather than copying all inherited methods into each instance. Inheritance can couple descendants to base implementation details. A behavioral subtype relationship and the [Liskov Substitution Principle](#liskov-substitution-principle-lsp) are important considerations; merely sharing code is not sufficient reason to create a hierarchy.

### Polymorphism

Polymorphism allows a common operation or behavioral contract to be fulfilled by different implementations. A narrator could accept different objects that provide a description operation without selecting a concrete type itself. In JavaScript, a behavioral interface is a set of expected operations and semantics, not necessarily a formal language construct. Duck typing relies on the operations a value supports rather than its declared class; matching method names alone does not guarantee matching behavior. Polymorphism can reduce branching on concrete types, but collaborators still need compatible expectations, including error and state behavior.

## SOLID Principles

SOLID names five complementary design principles associated with object-oriented design, applicable also to functions, modules and other responsibility boundaries. Robert C. Martin discusses these principles in [Agile Software Development, Principles, Patterns, and Practices](https://www.informit.com/store/agile-software-development-principles-patterns-and-9780135974445). They help assess design quality; they do not independently require classes or frameworks.

### Single Responsibility Principle (SRP)

A component is more cohesive when its responsibilities respond to a related source of change. The principle aims to keep unrelated concerns from changing together. For example, checking whether a choice is available and formatting the choice for a particular screen may evolve for different reasons. Separation can localize changes and simplify testing. A responsibility is not equivalent to one method or one line of code: excessive fragmentation can create complicated collaboration. See Martin's [discussion of SRP](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html).

### Open/Closed Principle (OCP)

The open/closed principle favors designs that accommodate justified variations through established extension points, reducing the need to repeatedly edit stable behavior. A generic action dispatcher, for example, might accept a newly registered handler through an existing contract. This can localize additions and protect existing behavior. The principle does not prohibit modifying code to correct defects, revise requirements or simplify a design. Extension points are useful when variation is real or justified; speculative generality can conflict with KISS and YAGNI.

### Liskov Substitution Principle (LSP)

A replacement for a type or behavioral interface should preserve the guarantees on which its consumers rely. A substitute should not demand stronger input conditions, offer weaker promised outcomes or violate shared invariants. For example, if an interchangeable collection promises that adding an item succeeds whenever capacity permits, a replacement that silently discards such items violates the expectation even if it offers the same method. Implementations can differ in internal algorithms and allowed outcomes without violating their common contract. Inheritance, duck typing and matching signatures are not proofs of substitutability; the relevant behavior needs to be understood and verified.

### Interface Segregation Principle (ISP)

Collaborators benefit from interfaces focused on the operations and expectations they actually need. A component displaying a character name need not also depend on operations that modify character state. Smaller, cohesive collaboration boundaries can reduce unintended dependencies and the impact of unrelated changes. Segregation is about client needs rather than creating a separate interface for every operation. In JavaScript these boundaries can be expressed through functions, object capabilities or documented contracts without formal interface declarations.

### Dependency Inversion Principle (DIP)

High-level responsibilities can depend on a stable behavioral abstraction instead of directly depending on replaceable implementation details; implementations fulfill that abstraction. This separates policy from mechanism. For example, a fictional score recorder can use an agreed write operation rather than depend on a particular storage product. Dependency injection supplies a collaborator from outside its consumer and is one technique that can support dependency inversion. Injecting a concrete dependency does not by itself establish a suitable abstraction, and neither principle requires an injection container. See [Martin Fowler's discussion of dependency injection](https://martinfowler.com/articles/injection.html).

## General Engineering Principles

These principles address the maintenance of knowledge, complexity and the cost of speculative work. Their value depends on the actual requirements and risks.

### DRY (Don't Repeat Yourself)

DRY aims to avoid independently maintained copies of the same authoritative knowledge. If a game rule defines a maximum inventory size, maintaining that rule separately in unrelated implementations risks inconsistent changes. A shared representation or a well-defined derivation can reduce this risk. Similar-looking code is not necessarily duplicated knowledge: two unrelated rules may coincide today and diverge tomorrow. Premature abstraction occurs when a shared mechanism is introduced before the common meaning or variation is understood. The [Pragmatic Programmer tips](https://books.pragprog.com/tips/) identify DRY as a knowledge-management principle.

### KISS (Keep It Simple)

KISS favors the least complicated solution that adequately meets the actual problem and its constraints. A direct lookup can be easier to understand than a configurable dispatch framework when only a fixed set of values is needed. Simplicity can improve readability, testing and maintenance. It is not synonymous with the fewest source lines: dense expressions, omitted validation or hidden dependencies may make a short solution harder to reason about. The simplest adequate approach preserves correctness, security and other relevant quality requirements.

### YAGNI (You Aren't Gonna Need It)

YAGNI discourages building capabilities solely because they might be useful later. Delaying an unneeded feature avoids current implementation, verification and maintenance costs and allows later requirements to inform the design. For example, an unused scripting integration need not be added to a simple fictional puzzle evaluator just in case it becomes useful. This does not imply neglecting currently required extensibility, security, maintainability or risk reduction. See [Martin Fowler's Yagni](https://martinfowler.com/bliki/Yagni.html).

## Software Design Concepts

These concepts describe how responsibilities are grouped, related and distributed among software entities.

### Cohesion

Cohesion describes how closely the responsibilities within an entity relate to a common purpose. A component that validates and updates a puzzle's own state may have cohesive responsibilities, whereas combining unrelated save formatting and puzzle rules can make changes difficult to reason about. Strong cohesion can improve comprehensibility and localize change. Splitting every small operation into a separate component may increase coupling rather than improve the design.

### Coupling

Coupling describes how much one entity depends on another's behavior, representation, timing or implementation decisions. For example, directly inspecting a fictional inventory's internal array creates a dependency on its representation; a meaningful query can reduce that dependency. Lower unnecessary coupling helps isolate changes, but useful collaboration requires some dependencies. Extra interfaces or layers do not automatically make coupling lower; hidden assumptions can be more restrictive than explicit dependencies. The [Open University discussion of coupling and cohesion](https://www.open.edu/openlearn/science-maths-technology/approaches-software-development/content-section-1.5.4) illustrates their relationship.

### Composition

Composition combines smaller collaborators to provide a larger capability. An example is a fictional character assembled with independent movement and description behaviors. Composition can enable combinations without multiplying subclasses and can allow independent changes to collaborators. It also requires coordination and clarity about ownership, lifecycle and behavior. Composition describes assembling responsibilities; in some modeling notations the term additionally implies strong ownership of parts. That narrower ownership meaning is not assumed throughout this reference.

### Delegation

Delegation occurs when an entity entrusts an operation or responsibility to another collaborator. A fictional command handler could delegate text formatting to a formatter rather than perform the formatting itself. Delegation can separate concerns and enable interchangeable behavior, often in combination with composition. A forwarding layer that adds no meaningful boundary can make control flow harder to follow. Composition describes how collaborators are assembled; delegation describes how work is assigned to them.

### Separation of Concerns

Separation of concerns organizes reasoning and implementation so distinct aspects of a problem can be understood and maintained with fewer unrelated considerations. For example, the rules deciding whether a puzzle is solved can be distinguished from how its result is displayed. Separation does not mean the concerns never interact; their interfaces and cross-cutting effects still matter. Excessive isolation can obscure whole-system behavior. See Edsger W. Dijkstra's [On the Role of Scientific Thought](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html) for the underlying idea of examining distinct aspects of a problem.

## Gang of Four Design Patterns

A design pattern is a named, adaptable design approach for a recurring problem in a particular context. It describes collaborating responsibilities and consequences rather than a ready-made implementation. The catalog below follows the 23 patterns classified by Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides (the Gang of Four, or GoF) in *Design Patterns: Elements of Reusable Object-Oriented Software* (first published in 1994). The [publisher's book record](https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610) and [original catalog contents](https://libcat.weber.edu/bib/1206772) identify the original work. The [SourceMaking pattern reference](https://sourcemaking.com/design_patterns) offers accessible supplementary explanations; it also includes patterns outside the original catalog, which are not part of this inventory.

These profiles are original explanations and fictional examples. Classic descriptions often use object-oriented classes, but JavaScript can express relevant roles through suitable functions, objects, closures, modules or classes. Structural similarity alone does not determine which pattern is present; intent, collaboration and consequences matter.

### Creational Patterns

Creational patterns address how instances are obtained or assembled without unnecessarily binding their consumers to construction details.

#### Abstract Factory

**Intent:** Create mutually compatible product families without requiring consumers to name concrete implementations.

**Applicability:** When several related products need to vary together.

**Structure:** A factory contract offers creation operations for the family; each concrete factory supplies its own compatible products.

**Benefits:** Keeps family choices consistent and separates consumers from construction details.

**Considerations:** Adding a new product kind may require changing every factory; one simple product seldom warrants a family factory.

**Example:** A fictional themed puzzle kit creates matching clues, locks and hints for a mystery or fantasy setting.

**Related patterns:** Factory Method may implement an individual creation operation; Builder handles a construction sequence rather than a whole family.

#### Builder

**Intent:** Separate the process of assembling a complex result from its final representation.

**Applicability:** When construction has meaningful stages, optional parts or multiple output representations.

**Structure:** A builder receives assembly steps and produces the result; a director or caller may coordinate the sequence.

**Benefits:** Makes staged construction explicit and can support different representations of the same assembly process.

**Considerations:** A builder for a handful of ordinary fields can obscure a simple constructor or object literal; intermediate invalid states need attention.

**Example:** A scene builder assembles a title, description and exits, producing either a textual or structured scene representation.

**Related patterns:** Abstract Factory selects compatible product families; Builder coordinates assembly of a result.

#### Factory Method

**Intent:** Allow an extending implementation to decide what product a reusable operation creates.

**Applicability:** When a shared workflow needs a creation step whose concrete result varies.

**Structure:** A creator defines or uses an overridable creation operation; concrete creators provide the product that fulfills the shared contract.

**Benefits:** Keeps the shared workflow separate from the selection of its product.

**Considerations:** A generic helper that returns an object is not automatically the GoF Factory Method pattern; inheritance or equivalent customization can be needless for a fixed choice.

**Example:** A reusable encounter workflow calls a creation hook supplied by different encounter creators to obtain the appropriate opponent.

**Related patterns:** Abstract Factory coordinates a family; Prototype can create products by copying examples instead of using creator specialization.

#### Prototype

**Intent:** Obtain a new instance by copying an existing representative instance.

**Applicability:** When a configured exemplar is easier to reuse than reconstructing its concrete configuration.

**Structure:** A prototype provides an agreed copying operation; the consumer requests an independent result rather than knowing how its original was built.

**Benefits:** Supports creation from preconfigured examples and can reduce construction coupling.

**Considerations:** Copy depth, identity, references and resource ownership need clear semantics; shallow copies may unintentionally share mutable state.

**Example:** A configured fictional trap is copied to create a second trap with independent activation state.

**Related patterns:** Unlike JavaScript prototype-chain inheritance, the GoF pattern concerns copying instances; Abstract Factory can use prototypes internally.

#### Singleton

**Intent:** Constrain a responsibility to one instance within a defined scope and provide a shared means to access it.

**Applicability:** When the domain genuinely requires unique ownership or identity for a resource.

**Structure:** A construction or access boundary controls creation and returns the designated instance.

**Benefits:** Can coordinate access to a resource that has a real uniqueness constraint.

**Considerations:** Hidden global dependencies and mutable shared state hinder isolation, concurrency and testing; module instances are not universally unique across all realms or loaders.

**Example:** A standalone utility coordinates a unique local export session within a single explicitly defined execution scope.

**Related patterns:** Unlike Flyweight, Singleton constrains instance count rather than sharing repeated intrinsic data; explicit dependency passing may meet the need more transparently.

### Structural Patterns

Structural patterns address how collaborating entities are connected, adapted or combined into larger structures.

#### Adapter

**Intent:** Make an existing collaborator usable through a different expected interface.

**Applicability:** When useful components have incompatible operation names, data shapes or conventions.

**Structure:** An adapter implements the expected interface and translates calls and results to the existing collaborator.

**Benefits:** Enables reuse without forcing consumers or existing implementations to change their native interfaces.

**Considerations:** Translation may be lossy, especially for errors, timing or semantics; matching shapes does not establish behavioral compatibility.

**Example:** An adapter converts a generic clue provider's numbered records into the lookup operations expected by a puzzle viewer.

**Related patterns:** Unlike Proxy, Adapter changes the interface presented to the consumer; Bridge separates independently varying dimensions.

#### Bridge

**Intent:** Separate an abstraction from its implementation dimension so both can evolve independently.

**Applicability:** When two meaningful dimensions of variation would otherwise produce a combinatorial hierarchy.

**Structure:** An abstraction delegates implementation work through an independent collaborator contract; both sides can have variants.

**Benefits:** Avoids duplicating combinations and localizes changes to either dimension.

**Considerations:** Introduces an additional collaboration boundary and is excessive when the dimensions do not independently vary.

**Example:** Different fictional map views delegate drawing to independent text or graphical drawing implementations.

**Related patterns:** Adapter reconciles incompatible interfaces; Strategy typically varies an algorithm rather than a whole implementation dimension.

#### Composite

**Intent:** Represent individual parts and groups through a shared operation model.

**Applicability:** When a tree of nested parts can be manipulated using common behavior.

**Structure:** Leaf entities perform operations directly; composite entities aggregate or forward operations to children through the common interface.

**Benefits:** Enables recursive processing and reduces distinctions consumers must make between leaves and groups.

**Considerations:** A common interface may expose operations unsuitable for leaves; cycles, traversal and ownership semantics require care.

**Example:** A fictional container tree calculates the total weight of items and nested containers.

**Related patterns:** Iterator can traverse a composite; Visitor can add operations over its elements.

#### Decorator

**Intent:** Add behavior to an existing entity by wrapping it while retaining its usable interface.

**Applicability:** When independent optional behaviors need to be combined without a subclass for every combination.

**Structure:** A decorator implements the component contract, holds a wrapped component and adds behavior before, after or around delegation.

**Benefits:** Supports flexible combinations and isolates additional responsibilities.

**Considerations:** Wrapper ordering and identity may matter; excessive chains complicate tracing and error handling.

**Example:** A description provider is wrapped first with a translation decorator and then with a decorative heading formatter.

**Related patterns:** Proxy manages access to a subject; Decorator primarily adds responsibilities.

#### Facade

**Intent:** Expose a focused entry point for interacting with a more complex subsystem.

**Applicability:** When common tasks require knowledge of several collaborating components.

**Structure:** A facade coordinates the subsystem behind a convenient interface; specialized consumers may still use underlying interfaces where appropriate.

**Benefits:** Reduces knowledge required by callers and centralizes routine coordination.

**Considerations:** A facade can grow into a catch-all that obscures necessary controls or becomes coupled to unrelated concerns.

**Example:** A story-preview helper coordinates loading sample data, selecting a passage and producing its preview.

**Related patterns:** Adapter resolves interface incompatibility; Mediator coordinates interactions among peers rather than simply simplifying subsystem access.

#### Flyweight

**Intent:** Reduce duplication of repeated intrinsic data by sharing it across many lightweight usages.

**Applicability:** When many instances contain the same shareable state and storage cost is significant.

**Structure:** A pool or factory reuses immutable or safely shareable intrinsic state; per-use extrinsic state is held or supplied separately.

**Benefits:** May substantially reduce memory for repeated representations.

**Considerations:** Shared mutable state can produce cross-instance effects; lookup, lifecycle and separation of extrinsic state introduce complexity. Measure the need.

**Example:** Many fictional tiles share a terrain definition while retaining individual positions and visited flags.

**Related patterns:** Singleton controls unique instance ownership; Prototype creates copies instead of primarily sharing intrinsic state.

#### Proxy

**Intent:** Provide a representative that governs access to another entity through a compatible interface.

**Applicability:** When access needs mediation such as deferred loading, authorization checks or remote communication.

**Structure:** A proxy accepts the subject's operations and controls whether and how they reach the real subject.

**Benefits:** Can isolate access policy or delay expensive resource acquisition.

**Considerations:** Latency, failure and identity may differ from direct access; a proxy alone is not a security boundary unless bypass is prevented.

**Example:** A fictional illustration proxy loads its underlying image data only when requested.

**Related patterns:** Decorator adds behavior as a primary purpose; Adapter changes an interface. JavaScript's Proxy object is a language mechanism, not automatically this design pattern.

### Behavioral Patterns

Behavioral patterns describe allocation of behavior, coordination and interaction among collaborators.

#### Chain of Responsibility

**Intent:** Allow a request to pass among potential handlers without requiring the sender to choose a specific one.

**Applicability:** When several independently defined handlers may process a request according to ordered rules.

**Structure:** Each handler processes the request or forwards it to a successor; the chain defines termination and any unhandled outcome.

**Benefits:** Separates dispatch from individual handlers and supports composition of processing responsibilities.

**Considerations:** Order can alter behavior; unhandled requests, cycles and ambiguous handling can complicate diagnosis.

**Example:** A fictional interaction is offered to a dialogue handler, a puzzle handler and a fallback handler until one accepts it.

**Related patterns:** Command can carry a request along a chain; Mediator centralizes coordination instead of forwarding through ordered handlers.

#### Command

**Intent:** Represent a requested operation and its relevant parameters as a discrete object or callable.

**Applicability:** When actions need to be queued, logged, scheduled or separated from their initiating interface.

**Structure:** An invoker executes a command through an agreed operation; the command contains or identifies the receiver and the information needed for execution.

**Benefits:** Decouples initiation from execution and can support history or undo when suitable semantics are supplied.

**Considerations:** Undo, retries and serialization require explicit behavior; wrapping simple direct calls can be excessive.

**Example:** A fictional move request records a direction and is executed by an action receiver when its turn arrives.

**Related patterns:** Memento represents prior state rather than an operation; Strategy represents interchangeable ways to perform a responsibility.

#### Interpreter

**Intent:** Represent a small language's grammar as collaborating expressions that can evaluate sentences in that language.

**Applicability:** When a bounded language has recurring grammar constructs that can be modeled clearly.

**Structure:** Terminal and composite expression representations correspond to grammar rules and evaluate using an explicit context.

**Benefits:** Makes simple language semantics composable and can support adding grammar constructs.

**Considerations:** Large or ambiguous grammars may make this design unwieldy; parsing, validation and resource limits are distinct concerns.

**Example:** A fictional puzzle condition uses expression objects for a flag, a negation and a conjunction to evaluate whether a door can open.

**Related patterns:** Composite can represent expression trees; Visitor can perform separate operations on them. A parser alone does not necessarily implement Interpreter.

#### Iterator

**Intent:** Provide a traversal interface without exposing the underlying collection's representation.

**Applicability:** When consumers need sequential access across different collection structures or traversal policies.

**Structure:** An iterator maintains traversal progress and yields elements through an agreed protocol; a collection may supply multiple traversals.

**Benefits:** Separates traversal from collection internals and enables reusable consuming operations.

**Considerations:** Mutation during traversal, ordering and exhaustion need understood semantics; a simple native loop may suffice.

**Example:** A fictional journal supplies entries one at a time without exposing whether they are stored as an array or another structure.

**Related patterns:** Composite often supplies the structure being traversed; Visitor performs operations on element types. Native JavaScript iterators can implement this intent.

#### Mediator

**Intent:** Coordinate interactions among peers through a designated collaboration responsibility.

**Applicability:** When peer components would otherwise depend on many other peers' interactions.

**Structure:** Participants notify or request work through a mediator that understands the coordination rules.

**Benefits:** Reduces direct peer-to-peer dependencies and localizes coordination policies.

**Considerations:** The mediator can become a large, tightly coupled controller if unrelated policies accumulate.

**Example:** A puzzle-panel coordinator updates a hint display when the clue selection changes without requiring each panel component to know the others.

**Related patterns:** Observer distributes notifications; Facade simplifies access to a subsystem rather than primarily coordinating peer interactions.

#### Memento

**Intent:** Capture enough internal state to allow a later restoration while limiting access to representation details.

**Applicability:** When a component needs checkpoints or undo without exposing its internals to the history manager.

**Structure:** An originator creates and restores a memento; a caretaker stores it without needing to interpret private state.

**Benefits:** Separates snapshot retention from state representation and can preserve encapsulation.

**Considerations:** Snapshot cost, external side effects, aliasing and version compatibility can complicate restoration; a memento is not automatically a durable saved-game format.

**Example:** A fictional puzzle stores a checkpoint before a move and restores the prior puzzle state if the move is undone.

**Related patterns:** Command represents an operation and may use Memento for undo; Prototype creates a new instance instead of necessarily restoring an existing one.

#### Observer

**Intent:** Allow interested dependents to receive notifications when a subject reports relevant changes.

**Applicability:** When multiple independently configured consumers need to react to the same occurrence.

**Structure:** A subject or notification collaborator manages subscriptions and informs observers through a shared notification convention.

**Benefits:** Supports adding reactions without requiring the subject to know their concrete implementations.

**Considerations:** Subscription lifecycle, notification order, reentrancy and failure handling can introduce hidden dependencies.

**Example:** A fictional score change notifies an achievement tracker and a score display independently.

**Related patterns:** Mediator applies coordination policy; Observer mainly distributes notifications. A generic event system may realize Observer but does not define its exact semantics.

#### State

**Intent:** Allow a context's behavior to vary with its current internal state by delegating to state-specific behavior.

**Applicability:** When operations and transitions vary significantly by lifecycle state.

**Structure:** A context holds its active state and delegates relevant operations; state transitions select subsequent behavior according to defined rules.

**Benefits:** Localizes state-dependent behavior and can make transitions easier to reason about.

**Considerations:** State objects can scatter transition rules or multiply small components; a simple conditional or table may suffice.

**Example:** A fictional gate behaves differently when sealed, unlocked or open, including distinct responses to interaction.

**Related patterns:** Strategy selects alternative algorithms; State models behavior tied to the context's evolving state.

#### Strategy

**Intent:** Make different implementations of an operation interchangeable through a common behavioral expectation.

**Applicability:** When a consumer needs selectable algorithms without knowing their internal details.

**Structure:** A context receives or selects a strategy and delegates the variable operation to it.

**Benefits:** Isolates algorithms and enables changing the selection without changing the consumer.

**Considerations:** An abstraction can be unnecessary for one stable operation, and alternatives still need compatible behavior and input expectations.

**Example:** A fictional route evaluator selects a shortest-distance or least-hazard algorithm.

**Related patterns:** State concerns lifecycle-dependent behavior; Template Method varies steps within an established workflow rather than replacing the whole delegated algorithm.

The following standalone illustrative JavaScript example selects one of two fictional routes through interchangeable functions rather than classes. Both strategies receive the same two valid route descriptions and return a route; the choice of selection criterion varies.

```javascript
function shortest(first, second) {
    return first.distance <= second.distance ? first : second;
}

function safest(first, second) {
    return first.hazard <= second.hazard ? first : second;
}

function chooseRoute(first, second, strategy) {
    return strategy(first, second);
}

const bridge = { name: "Bridge", distance: 4, hazard: 3 };
const tunnel = { name: "Tunnel", distance: 6, hazard: 1 };
const results = [
    chooseRoute(bridge, tunnel, shortest).name,
    chooseRoute(bridge, tunnel, safest).name,
];
// Expected results: ["Bridge", "Tunnel"].
```

#### Template Method

**Intent:** Keep a workflow's overall sequence stable while allowing selected steps to vary.

**Applicability:** When several implementations share a meaningful algorithm skeleton but differ in individual operations.

**Structure:** A template operation controls the sequence and invokes customization hooks; the classic pattern often uses inheritance.

**Benefits:** Avoids duplicated workflow structure and preserves common sequencing.

**Considerations:** Customization hooks can tightly couple extensions to the template and make control flow implicit; composition may be simpler.

**Example:** A fictional encounter sequence consistently introduces the scene, resolves an interaction and reports the result, while encounter variants customize the resolution step.

**Related patterns:** Strategy delegates an interchangeable operation; Template Method retains control of the shared workflow skeleton.

#### Visitor

**Intent:** Add operations across a family of element types without continually adding those operations to each element.

**Applicability:** When element kinds are relatively stable but new cross-cutting operations are expected.

**Structure:** Elements dispatch to a visitor operation appropriate to their kind; visitors group the behavior for a particular operation across kinds. The classic form uses double dispatch.

**Benefits:** Keeps related operations together and separates traversal-related tasks from element classes.

**Considerations:** New element kinds can require changes across visitors; access to element information may weaken encapsulation. Simpler dispatch may fit small structures.

**Example:** An inspection visitor and a description-export visitor each operate on fictional passage, choice and annotation elements.

**Related patterns:** Iterator traverses elements; Visitor provides type-specific operations. Composite often supplies the element structure.

## Applying Engineering Judgment

Engineering principles and patterns describe complementary considerations, not absolute rules that independently override one another. A useful design reflects its real responsibilities, required behavior, collaboration needs and maintenance costs. The applicable governing standards and approved requirements remain the basis for Asterweave development decisions.

| Considerations | Example of a trade-off |
| --- | --- |
| DRY and KISS | Two similar routines implementing unrelated game rules may evolve independently. Sharing them too early can produce a complicated abstraction that ties otherwise independent changes together. Shared authoritative knowledge is different from coincidental similarity. |
| Open/Closed and YAGNI | A supported requirement for interchangeable puzzle conditions can justify a stable extension point. A speculative framework for unrequested future condition languages adds cost without established value. |
| Composition and inheritance | Combining separate movement and dialogue behaviors may avoid an inheritance hierarchy for every character combination. Inheritance can still be reasonable when a subtype preserves a meaningful shared contract. |
| Cohesion and coupling | Separating a puzzle's rules from its presentation can localize change. Splitting a cohesive state transition across many tiny collaborators may instead increase coordination costs and obscure invariants. |
| Abstraction and simplicity | An abstraction that hides a storage decision can protect callers against meaningful change. An additional wrapper that merely renames a single call may offer little benefit. |
| Design patterns and overengineering | A Strategy may help when algorithms genuinely vary; a direct operation may be clearer when only one is needed. Pattern names are useful vocabulary, not evidence of design quality. |

The same considerations apply to human and AI-assisted design. A pattern's presence does not establish correctness, security, testability or maintainability. Those qualities depend on the actual implementation and appropriate evidence. Identifying the problem, considering a simpler alternative and evaluating consequences together can reveal when a pattern adds value.

## References and Further Reading

The following resources support the explanations or provide additional reading. External literature is informative here; it does not establish new Asterweave requirements. Publisher records and catalog descriptions identify the books and their coverage; they are not a claim that every page of the books was consulted.

- Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides. [*Design Patterns: Elements of Reusable Object-Oriented Software*](https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610). Addison-Wesley, first published 1994. Original GoF catalog; see also the [library catalog contents](https://libcat.weber.edu/bib/1206772).
- Robert C. Martin. [*Agile Software Development, Principles, Patterns, and Practices*](https://www.informit.com/store/agile-software-development-principles-patterns-and-9780135974445). Pearson, first published 2002. Chapters on the five SOLID principles; see also [The Single Responsibility Principle](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html).
- David Thomas and Andrew Hunt. [*The Pragmatic Programmer*, 20th Anniversary Edition — tips](https://books.pragprog.com/tips/). DRY and practical engineering judgment.
- Martin Fowler. [Yagni](https://martinfowler.com/bliki/Yagni.html) and [Inversion of Control Containers and the Dependency Injection Pattern](https://martinfowler.com/articles/injection.html). Speculative features and dependency assembly.
- Edsger W. Dijkstra. [On the Role of Scientific Thought (EWD447)](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html). Separation of concerns.
- The Open University. [Coupling and Cohesion](https://www.open.edu/openlearn/science-maths-technology/approaches-software-development/content-section-1.5.4). Modular design.
- MDN Web Docs. [Object-Oriented Programming](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming) and [Inheritance and the Prototype Chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain). Language concepts and JavaScript context.
- [ECMAScript 2026 Language Specification](https://262.ecma-international.org/17.0/). Published language specification for language semantics; Asterweave's applicable language and runtime requirements are defined separately.
- [SourceMaking — Design Patterns](https://sourcemaking.com/design_patterns). Supplementary pattern explanations, including the [creational](https://sourcemaking.com/design_patterns/creational_patterns), [structural](https://sourcemaking.com/design_patterns/structural_patterns) and [behavioral](https://sourcemaking.com/design_patterns/behavioral_patterns) categories and [Interpreter](https://sourcemaking.com/design_patterns/interpreter).
- [BMC — SOLID Principles in Object Oriented Design](https://www.bmc.com/resources/topics/solid-design-principles.html). Supplementary introduction to the five principles.

## Related Documentation

- [Coding Standards](CODE_STYLE.md)
- [Code Quality and Maintainability](coding/CODE_QUALITY.md)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Documentation Standards](DOCUMENTATION_STANDARDS.md)
- [Development Documentation](README.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [DOC-00095 — Create engineering concepts reference](https://github.com/ja-sanborn/asterweave/issues/95)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
