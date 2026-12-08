This page describes the template **`dmegch.openehr.diagnosis_compact.v1`** (version 1.0.0). The full tree with all nodes, cardinalities, data types and value lists is on the **[WebTemplate page](WebTemplate-dmegch.openehr.diagnosiscompact.v1.html)**; descriptions, comments, AQL paths and bindings of every node are under [Detailed Descriptions](WebTemplate-dmegch.openehr.diagnosiscompact.v1-definitions.html).

The data fields are grouped by clinical function. The *Web template ID* column gives the ID below `problem_diagnosis/problem_diagnosis`. These IDs make up the paths of the FLAT and STRUCTURED formats. The *FHIR* column shows the mapping to the FHIR resource `Condition` as annotated in the template. Fields that the target list of data fields asks for but that are missing from the template, or differ from it, are marked ⚠ and listed under [Open Issues](open-issues.html#deviations-between-template-and-data-fields).

### Structure of the composition

```
COMPOSITION  openEHR-EHR-COMPOSITION.report.v1                      "Problem/Diagnosis"
 |-- context
 |    |-- Report ID, Status, Comment
 |    `-- CLUSTER  openEHR-EHR-CLUSTER.case_identification.v0       (case identification)
 `-- content
      `-- EVALUATION  openEHR-EHR-EVALUATION.problem_diagnosis.v1   (1..*, one health problem per entry)
           |-- name, descriptions, dates, severity, certainty, comment
           |-- CLUSTER  openEHR-EHR-CLUSTER.anatomical_location.v1  (0..*)
           `-- CLUSTER  openEHR-EHR-CLUSTER.problem_qualifier.v2    (0..1)
```

A composition can contain several health problems. Each health problem is its own `EVALUATION`.

### Identification of the health problem

*What is the health problem?*

| Data field | Web template ID | Card. | Data type | Description | FHIR |
|---|---|---|---|---|---|
| Problem/Diagnosis name | `problem_diagnosis_name` | 1..1 | DV_TEXT | Name of the health problem or diagnosis as documented and displayed in daily clinical practice | |
| Problem/Diagnosis code ⚠ | – | (0..\*) | DV_CODED_TEXT | Coding with a national or international code system, preferably SNOMED CT, additionally ICD-10 or ICPC where needed. Several codings are allowed | |
{:.grid}

- The clinical name is deliberately **free text**, so the documentation stays understandable and acceptable for healthcare professionals. Coding, preferably with SNOMED CT, is desirable.
- **Coding rule:** if the recorded diagnosis matches a coded concept exactly, the name is stored as `DV_CODED_TEXT`. If it does not match exactly, the name stays `DV_TEXT` and the code is stored as a `TERM_MAPPING` in the `mappings` attribute of the name. See [Terminology](terminology.html#coding-the-diagnosis).
- The template has no separate data field for the code. Whether coding should use a separate field or the name field is still open.

### Clinical description and course

*Why was the diagnosis made, and how does it present?*

| Data field | Web template ID | Card. | Data type | Description | FHIR |
|---|---|---|---|---|---|
| Clinical description | `clinical_description` | 0..1 | DV_TEXT | Clinical background and rationale for the diagnosis: leading symptoms, relevant findings, diagnostic reasoning | |
| Course description | `course_description` | 0..1 | DV_TEXT | Clinical course since onset or first manifestation: changes, response to therapy, exacerbations, recurrences, current state | |
| Comment | `comment` | 0..1 | DV_TEXT | Additional notes that do not fit any other structured data field | |
| Cause | `cause` | 0..\* | DV_TEXT | Cause (aetiology) of the health problem | |
{:.grid}

The three free-text fields are distinguished as follows:

| Data field | Purpose |
|---|---|
| Clinical description | Rationale for the diagnosis. User interfaces often show it indented below the diagnosis, introduced with "with" (German «mit», «bei»), e.g. "with fever and left flank pain" |
| Course description | Course since onset, as far as structured data does not fully represent it |
| Comment | Additions such as clarifications or particularities. It does not replace structured data fields: anything that has a dedicated field is recorded there |
{:.grid}

- Primary data that is already documented in structured form (e.g. laboratory results) should be referenced, not duplicated as free text.
- Whether structured text (lists) is stored as Markdown is still open. `DV_TEXT` has the attribute `formatting` for this (e.g. `markdown` or `plain`).
- *Cause* is not part of the target list of data fields.

### Anatomical location

*Where is the health problem located?* These fields are in the cluster `anatomical_location` ([CLUSTER.anatomical_location.v1](StructureDefinition-openEHR-EHR-CLUSTER.anatomical-location.v1.html)), 0..\* per health problem.

| Data field | Web template ID | Card. | Data type | Values | FHIR |
|---|---|---|---|---|---|
| Body site name | `anatomical_location/body_site_name` | 1..1 | DV_CODED_TEXT | FHIR value set [body-site](http://hl7.org/fhir/ValueSet/body-site) | `Condition.bodySite` |
| Laterality | `anatomical_location/laterality` | 0..1 | DV_CODED_TEXT | `at0004` Right, `at0003` Left, `at0083` Right and left | |
{:.grid}

- The body site is recorded when it matters for understanding or clinically classifying the problem, and coded where possible.
- A coded *Body site name* should already include the side whenever possible. Where clinically relevant, the side is nevertheless **always** recorded in *Laterality* as well. This is redundant, but makes the side uniformly available for display, search and analysis.
- *Laterality* uses the archetype's value set (meeting of 19 August 2026). The values have SNOMED CT bindings, see [Terminology](terminology.html#archetype-value-sets).
- Use *Right and left* only when the same site is affected on both sides and no side-specific information is needed. If a bilateral diagnosis develops differently on each side, it should be possible to split it into two entries with one side each.
- *Body site name* is 1..1 in the archetype. The cluster itself is optional (0..\*): a health problem without an anatomical location has no cluster.

### Dates and times

*When did the health problem occur, and how did it develop over time?*

| Data field | Web template ID | Card. | Data type | Description | FHIR |
|---|---|---|---|---|---|
| Date/time of onset | `date_time_of_onset` | 0..1 | DV_DATE_TIME | First symptoms or clinical signs | `Condition.onset[x]:onsetPeriod.start` |
| Date/time clinically recognised | `date_time_clinically_recognised` | 0..1 | DV_DATE_TIME | First diagnosis by a healthcare professional | `Condition.recordedDate` |
| Date/time of resolution | `date_time_of_resolution` | 0..1 | DV_DATE_TIME | Healing or end of the health problem | `Condition.onset[x]:onsetPeriod.end` |
| Last updated | `last_updated` | 0..1 | DV_DATE_TIME | Last update of the entry | |
{:.grid}

- If the exact date is not known, record it with the precision available, e.g. year only, or year and month. The archetype's comments on *Date/time clinically recognised* and *Date/time of resolution* explicitly allow partial dates. How the template supports partial dates for all three fields is still open.
- When a *Date/time of resolution* is set, the health problem moves to the status "St. n." (status post): *Current/Past?* is set to *Past* (see below).
- *Last updated* is not part of the target list of data fields.

### Diagnostic and clinical qualifiers

*How is the health problem assessed clinically?* Most qualifiers are in the cluster `problem_diagnosis_qualifier` ([CLUSTER.problem_qualifier.v2](StructureDefinition-openEHR-EHR-CLUSTER.problem-qualifier.v2.html)). The table gives their paths relative to this cluster.

| Data field | Web template ID | Card. | Values | FHIR |
|---|---|---|---|---|
| Diagnostic category | `diagnostic_category` | 0..\* | `at0064` Principal diagnosis, `at0066` Secondary diagnosis, `at0076` Complication | |
| Diagnostic certainty | `diagnostic_certainty` (in the EVALUATION) | 0..1 | `at0074` Suspected, `at0076` Confirmed | `Condition.verificationStatus` |
| Active/Inactive? (Clinical status) ⚠ | – | (0..1) | Active, Inactive | |
| Course label | `course_label` | 0..1 | `at0081` Acute, `at0094` Acute-on-chronic, `at0079` Chronic | |
| Severity | `severity` (in the EVALUATION) | 0..1 | `at0047` Mild, `at0048` Moderate, `at0049` Severe | `Condition.severity` |
| Occurrence ⚠ | `occurrence` | 0..1 | `at0096` Recurrence | `Condition.clinicalStatus` |
| Current/Past? | `current_past` | 0..1 | `at0062` Current, `at0061` Past | |
| Disorder category | `disorder_category` | 0..\* | Free text (value set to be defined) | |
| Impact | `impact` (in the EVALUATION) | 0..\* | Free text | |
{:.grid}

All fields are of type `DV_CODED_TEXT`, except *Disorder category* and *Impact* (`DV_TEXT`).

- **Diagnostic category** describes the role of the diagnosis in the current treatment context, not its severity, certainty or status. The classification into principal and secondary diagnosis can depend on the specialty or role.
- **Diagnostic certainty** is limited to *Suspected* and *Confirmed*. An excluded diagnosis is not recorded with this value but with the openEHR archetype for excluded diagnoses. Changes in certainty over time should be documented traceably.
- **Course label:** where acute ends and chronic begins depends on the condition and is judged in the clinical context.
- **Severity** describes the clinical severity at the time of documentation and can change over time.
- **Current/Past?** separates current health problems from those in the past history ("St. n.", status post). The default when a problem is created is *Current*. When a *Date/time of resolution* is recorded, it should switch to *Past* automatically. Manual changes must remain possible. The past history can be derived automatically from this field.
- **Disorder category** assigns the health problem to a higher-level group, e.g. oncological diseases, mental disorders or infectious diseases. A value set is needed.
- **Impact** describes the effect of the health problem on the patient, e.g. on treatment, daily functioning or working life. Several kinds of impact are possible.

### Administrative context

*In which organisational context was the diagnosis documented?*

| Data field | Web template ID | Card. | Data type | Description |
|---|---|---|---|---|
| Case identifier | `context/case_identification/case_identifier` (composition) | 0..1 | DV_TEXT | Identifier of the administrative case in the ERP or hospital information system |
| Provider | Reference Model (`composer`) | | | Clinical author, name and identifier (GLN) |
| Participations | Reference Model | | | Other people involved |
| Healthcare facility | Reference Model (`context/health_care_facility`) | | | Organisation, location and identifier (GLN) |
{:.grid}

- The *Case identifier* links the clinical entry to the administrative case without being part of the clinical meaning of the health problem.
- The case is recorded in the context of the **composition** and therefore applies to all health problems in that composition.
- Whether Provider, Participations and Healthcare facility need further rules is open.

### Optional extensions

These data fields are only used if an implementation needs them. Paths are relative to the cluster `problem_diagnosis_qualifier`.

| Data field | Web template ID | Card. | Values | FHIR |
|---|---|---|---|---|
| Diagnostic status | `diagnostic_status` | 0..1 | `at0016` Preliminary, `at0017` Working, `at0018` Established, `at0088` Refuted | `Condition.verificationStatus` |
| Resolution phase ⚠ | `resolution_phase` | 0..1 | `at0084` Resolved, `at0097` Relapsed | `Condition.clinicalStatus` |
| Remission status ⚠ | `remission_status` | 0..1 | `at0090` In remission | `Condition.clinicalStatus` |
| Diagnostic process context ⚠ | – | (0..1) | Admission, discharge, pre-operative, post-operative, transfer and referral diagnosis | |
{:.grid}

- **Diagnostic status** describes the state of the diagnostic work-up and must be clearly distinguished from *Diagnostic certainty*. Software offering both fields must prevent contradictory combinations.
- **Resolution phase** adds the state of healing to the dates and times.
- **Remission status** is mainly relevant for chronic or incurable conditions whose course alternates between active disease and remission, and only in some specialties.
- **Diagnostic process context** is no longer part of template v1. Proposal: represent the process contexts with *Diagnostic status*, using the SNOMED CT binding in the archetype (`106229004` *Qualifier for type of diagnosis*). The Swiss archetype `CLUSTER.diagnostic_process_context_ch.v0` is no longer included in the guide.

### Other elements of the composition

The context of the composition ([COMPOSITION.report.v1](StructureDefinition-openEHR-EHR-COMPOSITION.report.v1.html)) also contains *Report ID* (`context/report_id`, 0..1), *Status* (`context/status`, 0..\*) and *Comment* (`context/comment`, 0..\*). They are not part of the target list of data fields.
