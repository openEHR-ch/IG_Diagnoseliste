Archetypes are the building blocks of the template. Following the principle "international before national", the template uses unchanged international archetypes from the [openEHR Clinical Knowledge Manager (CKM)](https://ckm.openehr.org/ckm/). They are only referenced here. Swiss adaptations are made in the template, not in the archetypes.

Each archetype is published as a logical model. Its page shows the elements, the tree in the **openEHR** tab and the source in the **ADL** tab.

### Origin and licence

| Archetype | Used for | Origin | Lifecycle | Licence | In template v1 |
|---|---|---|---|---|---|
| [COMPOSITION.report.v1](StructureDefinition-openEHR-EHR-COMPOSITION.report.v1.html) | Document (composition) | openEHR CKM | published | CC BY-SA 4.0 | yes |
| [EVALUATION.problem_diagnosis.v1](StructureDefinition-openEHR-EHR-EVALUATION.problem-diagnosis.v1.html) | Health problem | openEHR CKM | published | CC BY-SA 4.0 | yes |
| [CLUSTER.anatomical_location.v1](StructureDefinition-openEHR-EHR-CLUSTER.anatomical-location.v1.html) | Anatomical location | openEHR CKM | published | CC BY-SA 4.0 | yes |
| [CLUSTER.problem_qualifier.v2](StructureDefinition-openEHR-EHR-CLUSTER.problem-qualifier.v2.html) | Diagnostic and clinical qualifiers | openEHR CKM | published | CC BY-SA 4.0 | yes |
| [CLUSTER.case_identification.v0](StructureDefinition-openEHR-EHR-CLUSTER.case-identification.v0.html) | Case identification | openEHR CKM | in_development | CC BY-SA 3.0 | yes |
| [CLUSTER.multiple_coding_icd10gm.v1](StructureDefinition-openEHR-EHR-CLUSTER.multiple-coding-icd10gm.v1.html) | ICD-10-GM multiple coding (†, \*, !) | [HiGHmed CKM](https://ckm.highmed.org/ckm/) | published | CC BY-SA 3.0 | no |
| [CLUSTER.diagnostic_process_context_ch.v0](StructureDefinition-openEHR-EHR-CLUSTER.diagnostic-process-context-ch.v0.html) | Diagnostic process context (admission, discharge, pre-/post-operative, transfer, referral) | Swiss draft | unmanaged | CC BY-SA 4.0 | no |
{:.grid}

Archetype IDs are shown without the prefix `openEHR-EHR-`. The information comes from the ADL files in this guide. The licence and copyright statements in the files themselves are authoritative.

The two archetypes that template v1 no longer uses stay in the guide for now, because their use has not been decided yet (see [Open Issues](open-issues.html)):

- **multiple_coding_icd10gm.v1** represents the markers of ICD-10-GM multiple coding (dagger †, asterisk \*, exclamation mark !). It comes from the HiGHmed CKM (Germany).
- **diagnostic_process_context_ch.v0** is a Swiss draft. It assigns a diagnosis to a stage of the care process. The proposal is to represent this information with *Diagnostic status* instead (see [Template](template.html#optional-extensions)).

### Constraints applied by the template

The template uses the archetypes unchanged but constrains them. The most important constraints:

| Data field | Archetype | Constraint in template v1 |
|---|---|---|
| Body site name | anatomical_location.v1 | Coded, bound to the FHIR value set [body-site](http://hl7.org/fhir/ValueSet/body-site) |
| Diagnostic certainty | problem_diagnosis.v1 | Only *Suspected* and *Confirmed* (without *Probable*) |
| Occurrence | problem_qualifier.v2 | Only *Recurrence* |
| Resolution phase | problem_qualifier.v2 | Only *Resolved* and *Relapsed* |
| Remission status | problem_qualifier.v2 | Only *In remission* |
| Diagnostic status | problem_qualifier.v2 | *Preliminary*, *Working*, *Established*, *Refuted* |
{:.grid}

Archetype elements that are not used have been removed in the template. The full list of elements used is on the [WebTemplate page](WebTemplate-dmegch.openehr.diagnosiscompact.v1.html).
