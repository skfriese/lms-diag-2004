# LMSDiag2004

A SCORM 2004 4th Edition LMS Diagnostic SCO for testing and validating how a Learning Management System handles SCORM Run-Time Environment (RTE) calls. Upload it as a SCORM package to exercise `GetValue`, `SetValue`, and other API calls against your LMS and observe the results in real time.

## Features

- Manual SCORM API calls with dedicated buttons for `Initialize`, `Commit`, and `Terminate`.
- One-click writes for common CMI data model elements (`completion_status`, `success_status`, `score.raw`, `location`, `session_time`, `suspend_data`) plus arbitrary custom key/value writes.
- One-click reads for common CMI elements and a recursive "Get everything possible" crawler.
- Macro runner with 9 canned end-to-end scenarios mirroring the SCORM 1.2 diagnostic flows.
- Live timestamped log panel showing success/failure for every API call.
- Elapsed session timer that formats `cmi.session_time` as a SCORM 2004 ISO 8601 duration.

## Usage

1. Zip the repository contents into a PIF (`.zip`) file.
2. Upload the zip into your LMS as a SCORM 2004 package.
3. Launch the SCO from the LMS.
4. Click **Initialize** to begin the session (a 20-second countdown warns if initialization is delayed).
5. Use the **SetValue**, **GetValue**, and **Macros** tabs to interact with the LMS.
6. Click **Commit** to persist data, or **Terminate** to end the session.

Session time is automatically committed and terminated when the SCO window is closed or navigated away from.

## Runtime Mapping

The tool uses SCORM 2004 runtime conventions:

- API adapter object: `API_1484_11`
- Lifecycle calls: `Initialize("")`, `Commit("")`, `Terminate("")`
- Data calls: `GetValue(name)`, `SetValue(name, value)`
- Error calls: `GetLastError()`, `GetErrorString(code)`, `GetDiagnostic(code)`

## Macro Coverage

Macros are defined in `conf/macros.js`. They preserve 1:1 scenario intent from the SCORM 1.2 tool, with SCORM 2004 model changes applied:

- `cmi.completion_status` + `cmi.success_status` split replaces `lesson_status`
- `cmi.location` replaces `lesson_location`
- `cmi.score.*` replaces `cmi.core.score.*`
- `cmi.interactions.n.timestamp` replaces `...time`
- `cmi.interactions.n.learner_response` replaces `...student_response`
- Latency/session durations are ISO 8601 (`PT...S`) for SCORM 2004

## SCORM 2004 4th Edition Packaging

The package includes:

- A SCORM 2004 4th edition `imsmanifest.xml`
- Traditional schema bundle files commonly shipped for self-contained validation (`adlcp_v1p3.xsd`, `adlseq_v1p3.xsd`, `adlnav_v1p3.xsd`, `imscp_v1p1.xsd`, `imsss_v1p0*.xsd`, `lom*.xsd`, `xml.xsd`, `ims_xml.xsd`, `datatypes.dtd`, `XMLSchema.dtd`, plus `common/`, `extend/`, `unique/`, `vocab/`)

## Project Structure

```text
├── conf/
│   └── macros.js
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── lmsdiag.js
│   └── lib/
│       ├── APIWrapper.js
│       └── ostynscormtime.js
├── common/
├── extend/
├── unique/
├── vocab/
├── imsmanifest.xml
├── adlcp_v1p3.xsd
├── adlseq_v1p3.xsd
├── adlnav_v1p3.xsd
├── imscp_v1p1.xsd
├── imsss_v1p0*.xsd
├── lom*.xsd
├── xml.xsd
├── ims_xml.xsd
├── datatypes.dtd
├── XMLSchema.dtd
├── index.html
├── LICENSE
└── README.md
```

## Dependencies

External dependencies are loaded via CDN at runtime:

- Bootstrap 3 (CSS)
- Font Awesome 4

## License

MIT License. See `LICENSE`.
