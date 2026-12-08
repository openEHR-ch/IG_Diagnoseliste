This page describes the principles the template is modelled on. The individual data fields are described on [Problem/Diagnosis Template](template-diagnosis.html).

### Modelling principles

#### One comprehensive diagnosis template

The template is meant to support as many clinical specialties as possible, in both outpatient and inpatient care. It therefore forms a shared **core model**. Requirements of individual specialties are met with optional data fields, additional clusters or supplementary archetypes, without changing the core model.

#### The health problem as the persistent base unit

The basic information unit of the template is the **health problem**. It describes a clinical condition across its whole clinical lifecycle: from the first presentation, through diagnostic work-up, to a confirmed diagnosis, treatment and, where applicable, closure.

The health problem is the single source of truth for this information in the electronic health record. It is created once and then passes through several phases (lifecycle). New findings add to or refine the existing health problem. No new, independent diagnoses are created.

<pre class="language-mermaid"><code class="language-mermaid">flowchart LR
  P[Problem] --> V[Suspected diagnosis] --> D[Diagnosis] --> A["Closed diagnosis / problem (St. n.)"] --> PA[Past history]
  D --> C[Chronic diagnosis]
  D --> I[Inactive, dormant diagnosis]
</code></pre>

*Figure: Lifecycle of a health problem during the course of treatment. "St. n." (Status nach, status post) is the usual Swiss German abbreviation for a past condition.*

#### Health problem and clinical qualifiers

The clinical properties of a health problem can change during treatment. They are not represented by new diagnoses but by **diagnostic and clinical qualifiers**. These describe the health problem at a given point in time and are updated over time without changing its identity. Examples are diagnostic certainty, severity, course, the dates of onset, diagnosis and resolution, and whether the problem is current or part of the past history.

The table shows which qualifier values are typical in which phase. A dash means the qualifier is usually not set in that phase.

| Qualifier | Problem | Suspected diagnosis | Diagnosis (incl. chronic or inactive) | Closed | Past history |
|---|---|---|---|---|---|
| Diagnostic category | – | – | Principal diagnosis, Secondary diagnosis, Complication | – | – |
| Diagnostic certainty | Suspected | Probable¹ | Confirmed | – | – |
| Active/Inactive?² | Active | Active | Active, Inactive | – | – |
| Course label | Acute | Acute | Acute, Acute-on-chronic, Chronic | – | – |
| Severity | Mild, Moderate, Severe | Mild, Moderate, Severe | Mild, Moderate, Severe | Mild, Moderate, Severe | Mild, Moderate, Severe |
| Occurrence | First occurrence, Recurrence | First occurrence, Recurrence | First occurrence, Recurrence | First occurrence, Recurrence | First occurrence, Recurrence |
| Current/Past? | Current | Current | Current | Past | Past |
| Date/time of onset | ✓ | ✓ | ✓ | ✓ | ✓ |
| Date/time clinically recognised | – | – | ✓ | ✓ | ✓ |
| Date/time of resolution | – | – | – | ✓ | ✓ |
{:.grid}

¹ Template v1 only allows *Suspected* and *Confirmed*, see [Diagnostic certainty](template-diagnosis.html#diagnostic-and-clinical-qualifiers).
² *Active/Inactive?* is not part of template v1, see [Open Issues](open-issues.html#deviations-between-template-and-data-fields).

Separating the health problem (its identity) from its changing qualifiers keeps the documentation consistent, traceable and maintainable over the long term.

#### The diagnosis and problem list as a clinical view

What is stored are individual health problems. A diagnosis and problem list is not a separate data store but a **view** on these health problems. It serves as the master list for clinical work and is generated from the stored health problems.

Different clinical contexts lead to different views, for example:

- current diagnoses and problems;
- past history (closed diagnoses and problems);
- diagnoses of a case or an episode.

Information about a health problem is always stored with the health problem, never with a list.

#### Principal and secondary diagnoses

Whether a diagnosis is principal or secondary is recorded on the health problem itself, in the data field *Diagnostic category*, depending on the clinical context. There are no separate templates for principal and secondary diagnoses.

### Guiding principles

- **Patient-centred and clinically useful:** the structure supports care as well as diagnostic and therapeutic decisions.
- **Process-oriented:** it covers the whole lifecycle of a health problem and the processes in outpatient and inpatient care.
- **Interoperable and standards-based:** it builds on the archetypes of the openEHR Clinical Knowledge Manager (CKM). Where it makes sense, it is aligned with HL7 FHIR, the FHIR-based International Patient Summary (IPS) and international terminologies such as SNOMED CT, ICD-10/11 and ICPC.
- **International before national:** international openEHR artefacts from the CKM are used wherever possible and extended where needed.
- **Unambiguous and traceable:** the model supports versioning, auditability and documentation that stays traceable over the long term.
- **Modular and extensible:** an interoperable core can be extended for specific projects with optional data fields, clusters or archetypes.
- **Designed for secondary use:** besides clinical documentation, the structure allows analyses for research, billing, quality improvement and statistics.

### Representation in openEHR

| Content | Archetype |
|---|---|
| Health problem | [openEHR-EHR-EVALUATION.problem_diagnosis.v1](StructureDefinition-openEHR-EHR-EVALUATION.problem-diagnosis.v1.html) |
| Anatomical location | [openEHR-EHR-CLUSTER.anatomical_location.v1](StructureDefinition-openEHR-EHR-CLUSTER.anatomical-location.v1.html) |
| Diagnostic and clinical qualifiers | [openEHR-EHR-CLUSTER.problem_qualifier.v2](StructureDefinition-openEHR-EHR-CLUSTER.problem-qualifier.v2.html) |
| Document (composition) and case reference | [openEHR-EHR-COMPOSITION.report.v1](StructureDefinition-openEHR-EHR-COMPOSITION.report.v1.html), [openEHR-EHR-CLUSTER.case_identification.v0](StructureDefinition-openEHR-EHR-CLUSTER.case-identification.v0.html) |
{:.grid}

On [Problem/Diagnosis Template](template-diagnosis.html), the data fields are grouped by clinical function, not by the technical structure of the archetypes. This keeps them equally understandable for healthcare professionals, modellers and software developers.

### Out of scope

The template covers the **physician's** diagnosis and problem list. The following are separate kinds of clinical information. They are documented in their own lists or archetypes and can be linked to a health problem where needed:

- nursing problems, nursing diagnoses and nursing goals;
- allergies and intolerances (separate allergy and intolerance list);
- risk factors such as smoking, obesity or family risks (separate risk factor list);
- medication, procedures, immunisations, laboratory results, vital signs and other clinical content.

### Scope of the guide

The guide explains how clinical views are derived from the health problems. How these views are presented in user interfaces is not part of the guide. Neither is the concrete implementation of context-specific diagnosis and problem lists.
