# ch.openehr.fhir.template

Swiss (CH) variant of the openEHR FHIR IG template for the HL7 IG Publisher.

Template chain:

    ch.openehr.fhir.template#0.1.0           (this folder: CH look & feel only)
      -> openehr.fhir.template#1.0.0         (openEHR tab via scripts/ant-openehr.xml)
        -> fhir2.base.template#1.0.0

The parents are fetched from packages.fhir.org by the IG Publisher.

| File | Purpose |
|---|---|
| `package/package.json` | Package id, version, `base` + dependency on `openehr.fhir.template#1.0.0` |
| `includes/_append.fragment-header.html` | openEHR CH logo (left) and FHIR logo (right) |
| `includes/_append.fragment-css.html` | Loads `assets/css/ch-openehr.css` |
| `includes/_append.fragment-footer.html` | Version history and openEHR Switzerland links |
| `content/assets/css/ch-openehr.css` | openEHR colours (orange #FF861C, blue #258BB0) and Söhne Breit for headings |
| `content/assets/images/Openehr_ch_klein.png` | openEHR.ch logo, 1759×240 px, shown 40 px high (file name is case-sensitive on Linux builds) |
| `content/assets/images/che.svg` | Swiss flag for the jurisdiction. The publisher writes it only to `output/assets/images`, not to `output/en/assets/images` where the pages look for it |
| `config.json`, `layouts/layout-webtemplate-mindmap.html`, `includes/fragment-base-navtabs.html`, `content/assets/js/` | Mind map tab on WebTemplate pages (prototype, see below) |

Files named `_append.<file>` are appended to the parent's `<file>`; any other
file replaces the parent's file of the same path. `config.json` files are
merged across the chain: objects are merged and **lists are appended** (list
only new entries, e.g. in `extraTemplates`), so the parent's ant script still runs.

## Trust

Because of the `.js` files of the mind map, the IG Publisher treats this
template as one that runs scripts. A template loaded from a folder is not on the
publisher's trusted list, so the publisher stops with *"runs scripts, and it is
not a trusted template (Template has file extensions: [.js])"* unless it is
started with

    -trust-template <absolute path to this folder>

(or `-trust-template all`). The decision is recorded in `~/.fhir/fhir-settings.json`.
The GitHub workflow passes the flag. build.fhir.org (the HL7 ci-build) would refuse
the template. To get rid of the flag, move the mind map into `openehr.fhir.template`,
which is trusted.

## Mind map (prototype)

Every WebTemplate gets a **Mind map** tab next to XML/JSON/TTL, without any page in
the IG itself:

- `config.json` registers an extra page per WebTemplate (`extraTemplates` entry
  `mindmap`, `defaults.WebTemplate`), generated as `WebTemplate-<id>.mindmap.html`
  from `layouts/layout-webtemplate-mindmap.html`.
- `includes/fragment-base-navtabs.html` adds the tab. It is a copy of the file in
  `openehr.fhir.template#1.0.0` with the tab marked: re-copy it when the parent changes.
- The layout embeds the web template JSON that the publisher writes
  (`_includes/WebTemplate-<id>.escaped.json`) into the page, so nothing is fetched
  and the page also works from disk.
- `content/assets/js/webtemplate-mindmap.js` builds the tree and draws it with
  markmap. Coded elements link to the archetype's ValueSet page
  (`ValueSet-<archetype id>.<at-code>.html`), archetype roots to their logical model.
  Hovering a name shows its web template id, AQL path and comment. As in
  `FilesetToMarkmap.py` of the openEHR medication management IG, all branches are
  openEHR blue, archetype ids go on a line of their own without `openEHR-EHR-`, and
  the top 3 levels are open at first. FHIR mappings are not shown.
- Libraries, unchanged copies: `content/assets/js/vendor/d3-7.9.0.min.js`
  ([d3](https://d3js.org), ISC licence) and `markmap-view-0.18.12.js`
  ([markmap](https://markmap.js.org), MIT licence), from the npm packages via jsDelivr.

Limitations: the publisher normalises the web template when loading it and loses
the translations and descriptions (`localizedNames`, `localizedDescriptions` become
`[null]`), so the map shows only the default-language names. Slot fills are not
grouped under their slot (the web template does not contain the slot declarations).

## Using it in an IG

In `ig.ini` (path relative to the IG root; don't name the folder `template`,
the IG Publisher uses and clears `<IG root>/template` as its working folder):

    template = #templates/ch.openehr.fhir.template

Alternatives, if the template later moves out of this repository:

    template = https://github.com/<org>/<repo>              (master branch)
    template = https://github.com/<org>/<repo>/tree/main    (other branch)
    template = ch.openehr.fhir.template#0.1.0               (once published to the FHIR package registry)

Details on IG templating: http://build.fhir.org/ig/FHIR/ig-guidance/
