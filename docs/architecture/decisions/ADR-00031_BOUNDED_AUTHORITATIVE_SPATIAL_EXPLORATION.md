# ADR-00031 — Bounded Authoritative Spatial Exploration

**Status:** Accepted

**Approval Date:** 2026-12-27

**Approval Reference:** DEV-00206 [Decision 1](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128493331), [Decision 2](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128522358), [Decision 3](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128553379), [Decision 4](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128587227), [Decision 5](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128616232) and [Decision 6](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128648979).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The initial core already provides canonical definition acceptance, explicit capability composition, authoritative placement, controlled lifecycle and common interaction processing. Initial exploration needs unambiguous player authority, protected observation, authored traversal and truthful results, without forcing spatial gameplay on unrelated experiences or prematurely introducing generalized condition/effect evaluation.

## Decision

Establish bounded authoritative spatial exploration through independently declared Look and Move behavior. Conditionally validate one authoritatively identified player with initial placement, and use immutable authored eligibility configuration plus current authoritative state. Resolve semantic references within permitted disclosure scope so hidden, nonlocal and missing targets cannot be distinguished by rejection information. Look provides context-specific structured read-only observations; Move uses explicit directional connection identity and existing state commitment, including successful self-traversal without relocation. Preserve optional circumstance-specific authored movement feedback, common outcome classifications and established traversal notifications. No public interface, new state fact, generalized rule system, compulsory world topology or deeper examination is introduced.

The [Game Definition Contract](../contracts/GAME_DEFINITION_CONTRACT.md#initial-exploration-configuration) and [Gameplay Interaction Contract](../contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation) govern the normative provisions.

## Alternatives Considered

| Alternative | Principal trade-offs |
| --- | --- |
| Runtime-only actor selection or explicit host actor input | Flexible, but ambiguous or introduces actor authorization and unusable accepted definitions. |
| Spatial eligibility alone or generalized authored rules | Either insufficient authored restrictions or premature additional evaluation/state complexity. |
| Uniform or externally redacted outcomes and description-only observation | Either suppresses useful legitimate information or creates a second filtering boundary and weakens independent presentation. |
| Destination or direction-based movement | Convenient for some hosts but ambiguous with parallel connections or requires additional topology conventions. |
| No authored feedback or generalized outcome/event rules | Either omits meaningful authored responses or expands beyond the bounded increment. |
| Bounded authoritative exploration (selected) | Explicit validation, disclosure and traversal responsibilities, with limited immutable author configuration and reusable existing infrastructure. |

## Rationale

The selected approach retains author control, independent capability participation, semantic correctness, deterministic observation and disclosure protection while limiting implementation to the established placement state and coherent processing responsibilities. Explicit connection identity preserves authored route semantics independent of input method. Truthful traversal and placement changes remain distinct; notification failures do not invalidate established behavior.

## Consequences

Acceptance gains conditional player and immutable field validation; earlier validation fixtures may require adjustment for production semantics. Domain processing must enforce read-only eligibility and protected outcomes across all permissible circumstances. Broader exploration extends the established responsibilities rather than duplicating them. Public integration, loading, deeper examination, multiple-player participation, dynamic conditions and additional mutable properties remain separate work.

## Related Decisions and Documentation

- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00024 — Explicit Core Capability Composition](ADR-00024_EXPLICIT_CORE_CAPABILITY_COMPOSITION.md)
- [ADR-00026 — Entity-Centric Authoritative State Ownership](ADR-00026_ENTITY_CENTRIC_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00028 — Controlled Game Instance Lifecycle](ADR-00028_CONTROLLED_GAME_INSTANCE_LIFECYCLE.md)
- [ADR-00029 — Delegated Interaction Participation](ADR-00029_DELEGATED_INTERACTION_PARTICIPATION.md)
- [ADR-00030 — Coherent Interaction Outcomes](ADR-00030_COHERENT_INTERACTION_OUTCOMES.md)
- [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md)
- [Game Definition Contract](../contracts/GAME_DEFINITION_CONTRACT.md)
- [Gameplay Interaction Contract](../contracts/GAMEPLAY_INTERACTION_CONTRACT.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [DEV-00206](https://github.com/ja-sanborn/asterweave/issues/206)

This elaborates the previous ADRs without superseding their governing decisions. The DEV-00202 player-count and starting-location deferral and original limited validation subset are resolved for this increment; closed historical records remain preserved. Acceptance does not establish implementation, verified behavior, integration or release.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
