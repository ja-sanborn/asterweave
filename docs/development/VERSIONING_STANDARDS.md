# Versioning Standards

## Purpose and Authority

This authoritative standard governs first-party version identifiers independently of release availability. Apply [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) to applicable versioned contractual artifacts.

## Independent Version Domains

The engine, public API, canonical definition format, first-party extensions, saved-game format and supporting tools have independent version domains where applicable. Do not infer one domain's version or compatibility from another. Individual internal modules, actions, roles and internal interface revision tokens do not require their own semantic versions. Authored `gameVersion` remains author-defined.

## Version Structure and Changes

Use Major.Minor.Revision (SemVer major.minor.patch), with nonnegative decimal integers and no leading zeroes. Increment Major for breaking contract changes and reset Minor and Revision to zero; increment Minor for backward-compatible additions or enhancements and reset Revision to zero; increment Revision for backward-compatible defect corrections without changing the approved contract or intended semantics. Apply SemVer 2.0.0 prerelease and build metadata syntax and precedence when applicable.

## Compatibility and Initial Targets

The [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md) and [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md) govern their independent compatibility declarations: equal major and available minor at least the required minimum, with omitted minor zero. Patch is not included in these declarations. The initial canonical format target remains 1.0 and the initial public API version remains 1.0.0. Other domains require applicable approved compatibility contracts.

Version identifiers do not establish release availability, migration, cross-major support, deprecation schedules or compatibility claims. Verify applicable support independently.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
