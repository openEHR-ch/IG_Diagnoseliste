### Introduction

This Implementation Guide (IG) describes an interoperable openEHR template for **health problems and diagnoses**. The template is meant for clinical documentation in both outpatient and inpatient care.

The template is the basis for storing health problems and diagnoses in an Electronic Health Record (EHR) in a structured, versioned and long-lasting way. It also supports data exchange between information systems and secondary use of the data, e.g. for clinical decision support, quality assurance and research.

The guide defines a common core set of data fields for Switzerland. It describes how these fields are used clinically, independent of the user interface of any information system.

<div class="note-to-balloters" markdown="1">
**Working draft.** This guide is a draft by openEHR Switzerland and is revised continuously. Open questions, deviations between the template and the data fields, and tooling limitations are collected under [Open Issues](open-issues.html).
</div>

### Vision

For every patient, the primary systems in outpatient and inpatient care keep a structured, terminology-referenced and versioned collection of the recorded health problems and diagnoses. Diagnosis and problem lists, and other clinical views, are generated from this collection on demand.

Each health problem is recorded only once and identified unambiguously. It remains usable over the long term and can be exchanged across care sectors.

### Audience

- **Software developers** who implement or integrate diagnosis and problem lists based on openEHR.
- **Clinical modellers** who maintain, extend or reuse the template.
- **Healthcare professionals** who assess the clinical meaning of the data fields.

The guide assumes basic knowledge of openEHR (archetypes, templates, Reference Model).

### Structure of this guide

| Chapter | Content |
|---|---|
| [Modelling Principles](modelling.html) | The health problem as a persistent base unit, lifecycle, clinical qualifiers, lists as views, scope |
| [Use Cases](use-cases.html) | Clinical workflows supported by the template (in German) |
| [Templates](templates.html) | The templates of this guide, each with its tree, detailed descriptions and mind map. [Problem/Diagnosis Template](template-diagnosis.html) describes all data fields of the template, grouped by clinical function, with implementation notes and FHIR mapping |
| [Archetypes](archetypes.html) | Archetypes used, their origin and licence |
| [Terminology](terminology.html) | Coding of the diagnosis, value sets and SNOMED CT bindings |
| [Open Issues](open-issues.html) | Open clinical questions, deviations and known limitations |
| [Artifacts](artifacts.html) | Archetypes as logical models and their value sets, generated automatically. The web templates are listed under [Templates](templates.html) |
| [Downloads](downloads.html) | Templates and archetypes as files |
{:.grid}

### Artefacts

| Artefact | Location |
|---|---|
| Template `dmegch.openehr.diagnosis_compact.v1` as web template | [WebTemplate page](WebTemplate-dmegch.openehr.diagnosiscompact.v1.html) |
| Archetypes as logical models (with ADL source) | [Artifacts](artifacts.html) |
| Value sets for the local codes (at-codes) of the archetypes | [Artifacts](artifacts.html) |
{:.grid}

#### How to read the openEHR artefacts

- Each **archetype** appears as a logical model (`StructureDefinition` with `kind = logical`), derived from the openEHR Reference Model class it constrains (e.g. `EVALUATION`, `CLUSTER`). Element paths follow the attribute names of the Reference Model. The slice name is the at-code of the node.
- Each locally coded value list of an archetype is published as a `CodeSystem` and a `ValueSet`.
- The page of an archetype shows the tree in the **openEHR** tab and the archetype source in the **ADL** tab.
- The **WebTemplate page** shows the template as it is used at runtime: the archetypes with the template's constraints applied. The web template IDs are the paths used in the FLAT and STRUCTURED formats.

### Licence and intellectual property

The archetypes and the template are licensed as stated in their files (Creative Commons BY-SA 3.0 or 4.0, see [Archetypes](archetypes.html#origin-and-licence)). The licence for the text of this guide has not been decided yet (see [Open Issues](open-issues.html#structure-and-organisation-of-the-guide)).

HL7®, HEALTH LEVEL SEVEN®, FHIR® and the FHIR <img src="icon-fhir-16.png" style="float: none; margin: 0px; padding: 0px; vertical-align: bottom"/>&reg; are trademarks owned by Health Level Seven International, registered with the United States Patent and Trademark Office.

This guide contains and references intellectual property owned by third parties. Users are responsible for identifying and obtaining any licences they need.

{% include ip-statements.xhtml %}

#### Dependencies

{% include dependency-table.xhtml %}

#### Global profiles

{% include globals-table.xhtml %}
