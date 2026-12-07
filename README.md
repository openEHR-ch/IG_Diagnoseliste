# IG_Diagnoseliste

Implementation Guide for the Swiss openEHR template for health problems and diagnoses (`dmegch.openehr.diagnosis_compact.v1`), built with the HL7 FHIR IG Publisher and its openEHR support.

- Published (CI build): <https://openehr-ch.github.io/IG_Diagnoseliste/>
- IG id: `ch.openehr.ig.ch-diagnosis`, FHIR 5.0.0 (required by the dependency `openehr.base`)
- Language: English, except the use case pages (German)

## Repository layout

| Path | Content |
|---|---|
| `input/pagecontent/` | Narrative pages (Markdown). Page list and menu are in `sushi-config.yaml` |
| `input/archetypes/` | ADL 1.4 archetypes, rendered as logical models |
| `input/templates/` | Web template JSON (Archetype Designer export), rendered as the WebTemplate page. Only web templates go here |
| `input/images/` | Files offered as downloads (e.g. the OPT) |
| `input/images-source/` | PlantUML sources, rendered to SVG during the build |
| `templates/ch.openehr.fhir.template/` | Swiss openEHR IG template (layout, logo, colours), referenced from `ig.ini` |
| `.github/workflows/build-ig.yml` | Build and deployment to GitHub Pages |

## Updating the template

1. Export from Archetype Designer:
   - the **web template** (JSON) into `input/templates/`;
   - the **OPT** (1.4 XML) into `input/images/`, and link it on `input/pagecontent/downloads.md`.
2. Put new or changed archetypes (ADL 1.4) into `input/archetypes/`. Archetype Designer exports start with `archetype (adl_version=1.4; uid=...)`: add `rm_release=1.1.0; ` after `adl_version=1.4; `, as in CKM exports. Without it, the IG Publisher (3.0.9) skips the archetype with *"ADL 1.4: model for openEHR.EHR version null not found"*.
3. Update `input/pagecontent/template.md` and `open-issues.md` where fields changed.

## Building locally

The easiest way is the dev container (`.devcontainer/`, image `hl7fhir/ig-publisher-base`). In the container:

```sh
mkdir -p input-cache
curl -fsSL -o input-cache/publisher.jar https://github.com/HL7/fhir-ig-publisher/releases/latest/download/publisher.jar
java -jar input-cache/publisher.jar -ig . -trust-template "$(pwd)/templates/ch.openehr.fhir.template"
```

`-trust-template` is needed because the CH template contains JavaScript (the Mind map tab of the WebTemplate page), see [templates/ch.openehr.fhir.template/README.md](templates/ch.openehr.fhir.template/README.md). It is recorded in `~/.fhir/fhir-settings.json`, so it is only needed once per machine or container.

The output is in `output/index.html`, the QA report in `output/qa.html`.

## GitHub Pages

The workflow `.github/workflows/build-ig.yml` builds the IG on every push and pull request, and deploys `main` to GitHub Pages. One-time setup:

1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment > Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually under **Actions > Build IG and deploy to GitHub Pages > Run workflow**).

The QA summary appears on the workflow run page. The full QA report is attached to each run as the artifact `qa-report`.
