### Principles

- **Free text remains allowed.** Free text is a clinically understandable form of documentation that healthcare professionals accept. Terminologies complement the free text and ensure semantic interoperability.
- **International terminologies first:** SNOMED CT, supplemented by ICD-10 or ICD-11 and ICPC.
- **Reuse existing value sets** from HL7 FHIR and the openEHR CKM. Where possible, the same Swiss value sets are used as in the FHIR IGs on [fhir.ch](https://fhir.ch).

### Coding the diagnosis

The clinical name (*Problem/Diagnosis name*) is free text. Coding it, preferably with SNOMED CT, is desirable.

| Situation | Storage |
|---|---|
| The recorded name matches a coded concept **exactly** | Name as `DV_CODED_TEXT`: text and code in the same field |
| The name does **not exactly** match the concept (e.g. more specific, less specific or worded differently) | Name as `DV_TEXT` with the recorded text. The code is stored as a `TERM_MAPPING` in the `mappings` attribute of the name |
| There is no suitable code | Name as `DV_TEXT`, without coding |
{:.grid}

Several codings are allowed, e.g. SNOMED CT plus ICD-10. Besides the code, a `TERM_MAPPING` also records how closely it matches the name (attribute `match`).

Inpatient coding in Switzerland uses ICD-10-GM. Its markers for multiple coding (†, \*, !) are represented by the archetype [CLUSTER.multiple_coding_icd10gm.v1](StructureDefinition-openEHR-EHR-CLUSTER.multiple-coding-icd10gm.v1.html). It is not part of template v1.

### External value sets

These value sets are referenced in the template as external terminology via a URI.

| Data field | Value set |
|---|---|
| Body site name | [`http://hl7.org/fhir/ValueSet/body-site`](http://hl7.org/fhir/ValueSet/body-site) (SNOMED CT) |
{:.grid}

The FHIR value set [`http://hl7.org/fhir/ValueSet/condition-clinical`](http://hl7.org/fhir/ValueSet/condition-clinical) is intended for *Active/Inactive?* (Clinical status). The data field is not part of template v1 (see [Open Issues](open-issues.html#deviations-between-template-and-data-fields)).

### Archetype value sets

The other coded data fields use local codes of the archetypes (at-codes). Each of these value lists is published as a `CodeSystem` and a `ValueSet` under [Artifacts](artifacts.html). The table shows the values that template v1 allows, with the SNOMED CT bindings defined in the archetypes.

| Data field | Code | Value (en) | Value (de, template) | SNOMED CT |
|---|---|---|---|---|
| Laterality | `at0004` | Right | Rechts | `24028007` |
| | `at0003` | Left | Links | `7771000` |
| | `at0083` | Right and left | (not translated) | `51440002` |
| Diagnostic certainty | `at0074` | Suspected | Vermutet | |
| | `at0076` | Confirmed | Bestätigt | |
| Severity | `at0047` | Mild | Leicht | |
| | `at0048` | Moderate | Mäßig | |
| | `at0049` | Severe | Schwer | |
| Diagnostic category | `at0064` | Principal diagnosis | Hauptdiagnose | `8319008` |
| | `at0066` | Secondary diagnosis | Nebendiagnose | `85097005` |
| | `at0076` | Complication | Komplikation | |
| Course label | `at0081` | Acute | Akut | |
| | `at0094` | Acute-on-chronic | Akut bei chronisch | |
| | `at0079` | Chronic | Chronisch | |
| Current/Past? | `at0062` | Current | Aktuell | `15240007` |
| | `at0061` | Past | Vergangen | `410513005` |
| Occurrence | `at0096` | Recurrence | Rezidiv | |
| Diagnostic status | `at0016` | Preliminary | Vorläufig | `148006` |
| | `at0017` | Working | In Bearbeitung | `5558000` |
| | `at0018` | Established | Festgestellt | `14657009` |
| | `at0088` | Refuted | Widerlegt | |
| Resolution phase | `at0084` | Resolved | Genesen | |
| | `at0097` | Relapsed | Rückfall | |
| Remission status | `at0090` | In remission | In Remission | |
{:.grid}

Bindings of the data fields themselves: *Laterality* `272741003`, *Current/Past?* `410511007`, *Course label* `288524001` and *Diagnostic status* `106229004` (*Qualifier for type of diagnosis*). The process contexts (admission diagnosis, discharge diagnosis etc.) could also be coded under this concept (see [Template](template.html#optional-extensions)).

The German labels come from the archetype translations in the template. They do not always match the wording of the data fields in this guide (e.g. «Vermutet» instead of «Verdacht» for *Suspected*).
