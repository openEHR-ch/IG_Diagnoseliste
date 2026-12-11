This page collects what has not yet been decided or implemented for the diagnosis and problem list. It is based on the data fields and on the working group's discussion about the structure of the guide.

### Deviations between template and data fields

The target list of data fields (see [Problem/Diagnosis Template](template-diagnosis.html)) and the template `dmegch.openehr.diagnosis_compact.v1` do not yet match on these points:

| Data field | Target list | Template v1 |
|---|---|---|
| Problem/Diagnosis code | Coding 0..\*, as a separate data field or via the name | No separate data field. The name is `DV_TEXT` |
| Active/Inactive? (Clinical status) | 0..1, FHIR value set `condition-clinical` | Not included |
| Occurrence | First occurrence, Recurrence | Only *Recurrence* |
| Resolution phase | Not resolving, Resolving, Resolved, Unclear | *Resolved*, *Relapsed* |
| Remission status | Grades still open | Only *In remission* |
| Diagnostic category | 0..1 | 0..\* |
| Disorder category | Value set needed | Free text (`DV_TEXT`) |
| Diagnostic process context | Merge into *Diagnostic status* | Not included. The archetype `diagnostic_process_context_ch.v0` is no longer in the guide either |
{:.grid}

In addition, some German labels in the template are not translated: the *Right and left* value of Laterality, the data field *Disorder category* and the comment in the composition context. They appear as `*… (en)`.

### Open clinical questions

| Topic | Question |
|---|---|
| Problem/Diagnosis code | Should coding be modelled as a separate data field, or through a terminology binding on the name? Should health problems without a suitable code stay uncoded? Do the clinical data repositories (CDRs) in use accept a `DV_CODED_TEXT` in the name while the template constrains it to `DV_TEXT`? |
| Clinical description | How is primary data that is already structured technically linked to the health problem? |
| Clinical description | How does exchange and handover between outpatient and inpatient care work? Compare the FHIR value set [condition-category](http://hl7.org/fhir/ValueSet/condition-category) (`problem-list-item`, `encounter-diagnosis`) |
| Clinical description | How is structured text (lists) stored: `formatting = "markdown"` or `"plain"`? |
| Free-text fields | The use of *Clinical description*, *Course description* and *Comment* should be illustrated with examples |
| Body site name | Is the cardinality 1..1 in the archetype right, or should it be 0..1 or 0..\*? The cluster itself is optional in the template (0..\*), so diagnoses without a location can be represented |
| Dates and times | Should partial dates (year only, year and month) be supported, and how are they represented in the template? |
| Date/time of resolution | Only for resolution, or also for the date of a remission? |
| Diagnostic category | Should secondary diagnosis and comorbidity be distinguished, or is one shared value enough? |
| Clinical status | Should the field be called "Clinical status" instead of *Active/Inactive?* Should the value set include all values of `condition-clinical` (active, inactive, remission, resolved, recurrence, relapse), or only Active and Inactive? The meaning of the values must be described precisely |
| Course label | Are Acute, Acute-on-chronic and Chronic enough, or should the value set be extended? |
| Occurrence | Should the value set be limited to First occurrence and Recurrence, or are more values needed? |
| Current/Past? | Should the German display text be «Persönliche Anamnese» (past history) instead of «Vergangen (St. n.)»? |
| Disorder category | Exact use and value set. The field allows several context-dependent entries per diagnosis |
| Administrative context | Are rules needed for Provider and Healthcare facility (e.g. GLN)? Are participations required? |
| Diagnostic status | Is a separate field needed, or is *Diagnostic certainty* enough? What does the IPS use? |
| Resolution phase | Is a separate field needed, or are *Clinical status*, *Date/time of resolution* and *Course description* enough? If it is needed: should the value set be limited to the actual course of healing? |
| Remission status | Is a separate field needed, or is *Clinical status* enough? If it is needed: which grades of remission (e.g. partial, complete)? |
| Diagnostic process context | Are admission, discharge, pre- and post-operative, transfer and referral enough, or are more contexts needed (e.g. emergency, working or consultation diagnosis)? |
| Removed data fields | Should data fields removed from the template be listed separately, so they stay visible for extended use cases? |
{:.grid}

### Structure and organisation of the guide

- **Licence:** decide the licence for the text of this guide.
- **Chapter on API and queries (AQL):** endpoints and AQL queries per use case, e.g. for deriving the lists (current diagnoses, past history). Chapter name still open (e.g. "REST API" or "Queries").
- **Mappings:** a chapter on mapping the template to FHIR profiles, e.g. with FHIR Connect or openFHIR. The FHIR annotations in the template need review. Examples: *Date/time of resolution* is mapped to `Condition.onset[x]:onsetPeriod.end`, while FHIR has `Condition.abatement[x]` for this. *Date/time clinically recognised* is mapped to `Condition.recordedDate`, which in FHIR is the date the condition was first recorded.
- **Examples:** example compositions per template (canonical JSON and/or FLAT) are still missing, e.g. for use case 1. Whether they get their own chapter or sit with the artefacts is open.
- **Test cases:** conformance tests, e.g. validating compositions against the OPT, or AQL queries with expected results. Desirable in the long term, open for the first version.
- **More use cases:** so far only [UC1](use-case1.html) is worked out.
- **Context:** explain that there is no international openEHR diagnosis list yet, and which Swiss particularities the guide takes into account.
- **Glossary** for terms such as "past history" («persönliche Anamnese»), "St. n." (status post) or "episode-related diagnoses".
- **Language:** the use case pages are in German, the rest of the guide is in English.
- **Outlook:** cross-organisational national master lists are not part of this guide.

### Tooling and known limitations

- **OPT and source template are missing for v1.** The guide contains the v1 web template. The OPT and the Archetype Designer source template exist only for v0, so they are not offered as downloads yet.
- **openEHR support in the IG Publisher.** The support is a draft (HL7 FHIR Infrastructure, initiative "openEHR IG in HL7 IG Publisher"). The publisher loads archetypes (ADL 1.4) and web templates, but not OPTs or compositions. Examples therefore cannot be validated.
- **ADL header edit.** Archetypes exported from Archetype Designer start with `archetype (adl_version=1.4; uid=...)`. With that header the publisher cannot select a reference model and skips the archetype. The only change made to the ADL files in this guide is adding `rm_release=1.1.0` to the first line, as found in CKM exports.
- **QA report.** Many messages in the QA report come from the tooling (validation of the web template against the logical models of `openehr.base`, Reference Model attribute names containing underscores) and not from the content of this guide.
