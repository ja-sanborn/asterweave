# Coding Standards — Source Licensing and Attribution

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Source Licensing and Attribution](#source-licensing-and-attribution)
  - [Project Licensing Authority](#project-licensing-authority)
  - [Ordinary JavaScript Source License Header](#ordinary-javascript-source-license-header)
  - [License Header Placement](#license-header-placement)
  - [SPDX License Identification](#spdx-license-identification)
  - [Creator and Contributor Attribution](#creator-and-contributor-attribution)
  - [Copyright Notices](#copyright-notices)
  - [Supporting-Format License Notices](#supporting-format-license-notices)
  - [Resources Without Suitable Inline Comment Support](#resources-without-suitable-inline-comment-support)
  - [Third-Party and Externally Governed Material](#third-party-and-externally-governed-material)
  - [Human and AI Contribution Rights](#human-and-ai-contribution-rights)
  - [Specialized, Generated and Verification Resources](#specialized-generated-and-verification-resources)
  - [Independent Games and Other Separately Authored Material](#independent-games-and-other-separately-authored-material)
  - [Distribution and License Preservation](#distribution-and-license-preservation)
  - [Licensing Exceptions and Preservation](#licensing-exceptions-and-preservation)
  - [Licensing Maintenance and Verification](#licensing-maintenance-and-verification)

## Source Licensing and Attribution

Preserve applicable licensing, copyright, contribution-rights, provenance and attribution requirements throughout source code and supporting implementation resources.

Follow the governing project license, Contributor Policy, project attribution records and applicable third-party licensing requirements.

Maintain accurate and identifiable licensing information for applicable implementation resources.

Apply licensing conventions according to the actual governing license, resource format, provenance and applicable distribution requirements.

Do not use source-file licensing conventions to establish additional legal conditions, modify governing license terms, assign copyright ownership or restrict rights granted by an applicable license.

These conventions govern participation in and maintenance of the canonical Asterweave project. They do not independently impose additional obligations on independent recipients of licensed material.

### Project Licensing Authority

Asterweave is licensed under the Mozilla Public License, version 2.0 (MPL-2.0).

Preserve `LICENSE` as the authoritative project licensing resource.

Preserve `NOTICE` as the established project copyright, attribution and licensing notice resource.

Preserve `AUTHORS.md` as the established creator and contributor acknowledgment resource.

Follow the contribution licensing, copyright ownership, third-party material, AI-assisted contribution and attribution requirements established in `CONTRIBUTING.md`.

Do not infer copyright ownership, additional licensing rights or contribution authority solely from repository access, contribution acceptance, source-file placement or the presence of a licensing notice.

Do not independently introduce alternative licensing terms, additional license conditions, contribution agreements, copyright assignments or other material licensing requirements.

Raise material licensing uncertainties for maintainer resolution before affected inclusion or distribution.

### Ordinary JavaScript Source License Header

Include the following exact source license header in ordinary first-party JavaScript files governed by MPL-2.0:

```javascript
/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */
```

Preserve the wording, capitalization, punctuation and applicable formatting of the MPL Exhibit A notice.

Use the standardized SPDX license identifier `MPL-2.0` for the applicable ordinary MPL-2.0 license designation.

Do not substitute an inaccurate license identifier, informal license abbreviation or incomplete project-specific summary for the approved ordinary header.

Use an ordinary JavaScript block comment rather than a JSDoc documentation block for the licensing notice.

The combined Exhibit A and SPDX header is an Asterweave source convention. It does not establish additional legal obligations beyond the governing license.

Preserve other applicable copyright and licensing notices when incorporating or maintaining covered material.

### License Header Placement

Place the applicable ordinary source license header at the beginning of the source file.

Preserve format-required declarations, interpreter directives and other technically required leading content where their placement must precede the license notice.

In ordinary JavaScript modules, place the required JSDoc file and module overview after the license header.

Separate the ordinary license header, JSDoc overview and subsequent source declarations with appropriate logical whitespace.

Follow the approved source file structure, formatting and documentation conventions.

Keep licensing information distinct from ordinary source documentation.

Do not use a module overview, ordinary implementation description or source documentation annotation as a substitute for required licensing information.

Place additional applicable legal notices in an appropriate location that preserves their association with the governed material.

Do not remove or alter existing required notices solely to conform to the ordinary header placement or presentation convention.

### SPDX License Identification

Use accurate standardized SPDX identifiers when communicating applicable resource licensing information through approved source-file conventions.

Preserve the exact spelling and capitalization of the applicable SPDX identifier.

Use `SPDX-License-Identifier: MPL-2.0` for ordinary first-party source governed by MPL-2.0 without additional applicable licensing qualifications.

Do not apply the ordinary MPL-2.0 identifier to material governed by different or additional licensing terms without appropriate evaluation.

Where approved material requires a different license identifier or a compound licensing expression, preserve the accurate applicable licensing information.

Do not introduce additional license expressions, alternative licensing options, license exceptions or incompatibility declarations without applicable authority and approval.

Preserve existing applicable licensing compatibility notices.

Do not add the MPL Exhibit B incompatibility notice merely because that notice appears within the complete project license text.

The use of an SPDX identifier does not replace applicable licensing obligations or establish copyright ownership.

These conventions do not establish a mandatory SPDX document, software bill of materials, REUSE compliance framework or automated licensing analysis system.

### Creator and Contributor Attribution

Preserve JA Sanborn's established attribution as the original creator of the Asterweave Interactive Fiction Engine.

Preserve the applicable project identity, canonical repository reference and project-level attribution established in `NOTICE` and `AUTHORS.md`.

Preserve accurate contributor acknowledgment and contribution history according to the applicable Contributor Policy and approved development practices.

Do not replace existing creator or contributor attribution with misleading authorship or ownership claims.

Distinguish original project creation, individual contribution authorship, copyright ownership and licensing rights.

Do not require every ordinary source file to repeat project-level creator attribution where the applicable project attribution resources adequately fulfill that responsibility.

Do not require a per-file contributor list solely to duplicate applicable contribution records.

Additional acknowledgments may be included through authorized maintenance where they provide accurate and meaningful attribution.

Attribution conventions do not independently establish copyright ownership, assignment or additional licensing restrictions.

### Copyright Notices

Preserve applicable project and individual copyright notices.

Include additional accurate copyright notices where required by the applicable license or where their inclusion is appropriately justified.

Do not automatically attribute copyright ownership of every first-party source file or contribution to the original project creator.

Do not fabricate copyright holders, contributor identities, dates, ownership statements or contribution-rights representations.

Do not automatically introduce or update copyright years solely because of the current calendar year or an ordinary source modification.

Preserve the substance of applicable copyright, licensing, patent, warranty and liability notices in accordance with the governing license.

Correct known factual inaccuracies only through applicable authorized maintenance and within the permissions established by governing licensing requirements.

Do not use formatting, refactoring, generated-code replacement or source reorganization as justification for removing applicable notices.

Preserve copyright ownership and contribution-rights distinctions established in the Contributor Policy.

### Supporting-Format License Notices

Include applicable license information in ordinary first-party supporting implementation resources governed by MPL-2.0.

Use a comment syntax appropriate to the resource's actual format where inline licensing notices are suitable.

Preserve the substantive MPL Exhibit A notice and standardized SPDX identifier when adapting the ordinary source license header to another supported comment syntax.

Use the following ordinary notice representations where applicable.

For CSS and other approved formats supporting the same ordinary block comment syntax:

```css
/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */
```

For HTML, SVG and other applicable markup formats supporting the corresponding comment syntax:

```html
<!--
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
SPDX-License-Identifier: MPL-2.0
-->
```

For YAML and other approved supporting formats using the corresponding line-comment syntax:

```yaml
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at https://mozilla.org/MPL/2.0/.
# SPDX-License-Identifier: MPL-2.0
```

Preserve applicable document declarations, directives, encoding requirements and required leading content.

Do not introduce comment syntax that is invalid for the associated format.

Do not introduce licensing comments into meaningful literal data, rendered text or other content where they would alter required behavior.

Preserve externally governed formats, approved specialized resource conventions and actual licensing requirements.

Follow the Documentation Standards for Markdown documentation and other documentation resources.

These conventions do not independently establish a license for a resource merely because it uses an identified supporting format.

### Resources Without Suitable Inline Comment Support

Preserve the validity and applicable technical contracts of resources that cannot contain ordinary licensing comments.

Do not introduce invalid comments into JSON or other uncommentable formats.

Do not add synthetic licensing properties, reserved keys or other data fields solely to communicate licensing information unless an applicable approved data contract establishes them.

Where an inline notice is not possible or desirable, communicate applicable licensing information through an appropriate accompanying notice or other suitable location permitted by the governing license.

Prefer existing applicable licensing and attribution resources where they communicate the resource's governing license adequately and unambiguously.

Use appropriate directory-level notices, accompanying documentation or individually associated notice resources where existing notices are insufficient.

Identify the resources governed by an accompanying notice with sufficient clarity to avoid ambiguity.

Preserve recipient access to applicable licensing information when resources are copied, packaged or distributed independently.

Obtain applicable approval before introducing additional permanent licensing infrastructure, specialized notice conventions or new repository-level licensing resources.

Do not require an individual notice sidecar for every uncommentable resource without a demonstrated and approved requirement.

An alternative notice location does not exempt a resource from its applicable licensing obligations.

### Third-Party and Externally Governed Material

Identify applicable provenance, contribution rights, governing licenses and required notices before including or adapting third-party material.

Follow the approved Contributor Policy, dependency evaluation requirements and applicable maintainer authorization procedures.

Preserve required third-party copyright, licensing, attribution and other legal notices.

Do not replace third-party notices with the ordinary Asterweave source header merely to achieve repository-wide visual consistency.

Do not represent third-party material as original Asterweave implementation or claim ownership unsupported by applicable contribution rights.

Where material combines source governed by different licenses or rights holders, establish the applicable permissions, compatibility and notice requirements before affected inclusion.

Preserve accurate identification of separately licensed resources.

Do not assume that public availability, a source reference or attribution establishes permission to reproduce, modify or distribute material.

Do not introduce third-party runtime or development dependencies through licensing conventions.

Raise unresolved material rights, licensing or provenance concerns for maintainer evaluation before affected inclusion or distribution.

### Human and AI Contribution Rights

Apply the same applicable licensing, copyright, attribution and contribution-rights requirements to human-authored, AI-generated and AI-assisted material.

Evaluate applicable source provenance, identifiable third-party material, relevant tool usage terms and material rights concerns.

Do not knowingly introduce unauthorized material.

Do not make unsupported representations concerning human authorship, copyright ownership, originality or contribution rights.

Apply the ordinary source licensing header to AI-assisted or AI-generated first-party material only where the applicable contribution rights and governing licensing requirements support its inclusion.

Do not treat application of a licensing header as evidence that the necessary contribution rights have been established.

Distinguish disclosure of material AI involvement from creator attribution, contributor acknowledgment and copyright ownership.

Record applicable material AI involvement in accordance with the Contributor Policy and approved accountability requirements.

Preserve required confidentiality and information-protection boundaries when documenting provenance.

Raise material unresolved concerns before including affected material in the project.

### Specialized, Generated and Verification Resources

Apply licensing and attribution requirements to specialized source files, generated implementation resources, examples, demonstration resources and verification materials according to their actual governing terms and applicable responsibilities.

Preserve required notices in generated or transformed material where applicable.

Do not assume that generation, transformation, compilation, minification or packaging eliminates licensing obligations.

Do not add ordinary source headers to intentionally constructed verification data where doing so would invalidate its required content or behavior.

Preserve the actual contents of externally governed fixtures and other resources whose exact representations are material to verification.

Communicate applicable licensing information through an appropriate accompanying notice where an inline header is unsuitable.

Follow approved testing, development infrastructure and distribution requirements as they are established.

Do not establish mandatory generated artifacts, packaging tools, source distribution mechanisms or fixture-specific licensing infrastructure through these conventions.

### Independent Games and Other Separately Authored Material

Distinguish Asterweave implementation resources from independently authored games, applications, integrations, assets and other separately governed material.

Do not automatically apply the project's ordinary source-file licensing convention to independent material merely because it uses or integrates Asterweave.

Preserve applicable licensing obligations for incorporated or modified MPL-covered material.

Evaluate the actual governing terms and contribution rights when separately authored material is proposed for inclusion in the canonical project.

Do not use coding standards to restrict lawful independent licensing, development, modification or distribution permitted by applicable licenses.

Follow the Contributor Policy and governing project license.

### Distribution and License Preservation

Preserve applicable licensing and attribution obligations when preparing source and executable distributions.

Maintain required license notices and communicate applicable recipient rights according to the governing license.

Preserve applicable project licensing, copyright, creator attribution and contributor notice resources in accordance with approved distribution requirements.

Satisfy applicable source availability and recipient information obligations when distributing covered software in executable form.

Do not treat packaging, bundling, minification or integration into a larger work as independent authorization to remove applicable notices or restrict rights granted under the governing license.

Do not introduce additional distribution conditions beyond applicable governing requirements.

Detailed distribution formats, packaging procedures, notice placement within distributions and source availability mechanisms are established through subsequent approved work.

### Licensing Exceptions and Preservation

Apply alternative notice representations or placement where the ordinary header is unsuitable and an applicable approved convention or governing licensing provision permits the alternative.

Preserve existing required notices and the actual licensing status of affected resources.

Distinguish an approved source formatting or header-placement variation from an exception to a legal obligation.

Maintainer approval does not waive licensing obligations or contribution-rights requirements outside the maintainer's authority.

Obtain applicable approval for material departures from mandatory project source notice conventions that are not covered by an established variation.

Do not use an approved coding standards exception to authorize unlawful inclusion, modification or distribution of material.

Preserve licensing obligations, historical notices and established attribution when moving, renaming, splitting, consolidating or replacing source resources.

Avoid unrelated retrospective licensing-header modifications during otherwise focused development work unless an applicable preservation or authorized maintenance requirement justifies them.

### Licensing Maintenance and Verification

Review applicable licensing information, attribution and provenance when introducing or materially modifying source code and supporting implementation resources.

Verify the presence, accuracy and applicable placement of required source notices.

Verify consistency between applicable license designations, source header conventions, governing licensing terms and approved resource classifications.

Verify preservation of project licensing resources, established creator attribution, applicable contributor acknowledgment and required individual or third-party notices.

Verify that alternative notice locations communicate the applicable licensing information adequately.

Assess affected contribution rights, identified third-party material, distribution obligations and material provenance concerns where applicable.

Distinguish source notice inspection from a comprehensive legal or automated licensing compliance assessment.

Do not represent the presence of a license header as sufficient evidence of complete licensing compliance.

Do not claim copyright ownership, contribution-rights verification, automated compliance analysis or distribution compliance without sufficient applicable evidence.

Record material licensing concerns, approved resolutions, verification results and limitations in the appropriate development records while preserving confidentiality and information-protection requirements.

Do not proceed with affected inclusion or distribution when sufficient contribution rights or applicable licensing compliance cannot be established.

Do not introduce mandatory licensing scanners, automated attribution systems, software bill-of-materials generation or other licensing infrastructure without applicable separate approval.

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
