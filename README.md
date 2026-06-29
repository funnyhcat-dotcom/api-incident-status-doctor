# api-incident-status-doctor

A tiny zero-dependency CLI that grades API documentation for incident status quality. It helps teams document status states, components, severity, timelines, update cadence, subscriptions, status API endpoints, examples, errors, maintenance, postmortems, SLA impact, and compatibility.

## Why people use it

Status docs should answer:

- What public states can customers see?
- Which components, services, and regions are tracked?
- How are severity and impact defined?
- How often are incidents updated?
- Can users subscribe by email, SMS, webhook, or RSS?
- Is there a machine-readable status API?
- Are postmortems and SLA impact documented?

`api-incident-status-doctor` turns those questions into a repeatable score.

## Run

```bash
npx api-incident-status-doctor docs/status.md
npx api-incident-status-doctor README.md --min-score 90
npx api-incident-status-doctor docs/status.md --json
```

No dependencies. Node.js 18+.

## What it checks

- Incident/status states
- Components/services/regions
- Severity levels
- Timeline fields
- Update cadence
- Subscriptions/notifications
- Status API endpoints
- Examples
- Errors
- Maintenance windows
- Postmortems/RCA
- SLA/availability impact
- Compatibility/versioning

## CLI

```text
api-incident-status-doctor <README.md|docs.md> [--min-score 80] [--json] [--expect-fail]
```

Exit codes: `0` pass, `1` fail threshold, `2` invalid usage.

## License

MIT
