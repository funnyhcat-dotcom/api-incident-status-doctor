# Status and incidents

The status page tracks API, dashboard, webhook delivery, database, queue, and regional edge components.

## States, severity, and components

Public component states are `operational`, `degraded`, `partial outage`, `major outage`, and `maintenance`. Incident lifecycle states are `investigating`, `identified`, `monitoring`, and `resolved`.

Severity levels:

| Severity | Meaning | SLA impact |
|---|---|---|
| P0 critical | Major outage affecting most API requests | counts against uptime SLA |
| P1 major | Partial outage or high error rate | may count for SLA credit |
| P2 minor | Degraded performance or isolated feature issue | impact noted in incident |

## Timeline and updates

Incident records include `started_at`, `detected_at`, `updated_at`, `resolved_at`, affected components, affected regions, severity, and customer impact. During active incidents we post status updates every 15 minutes, or sooner when there is material progress. Each update includes the next update ETA.

## Status API

```bash
curl 'https://status.example.com/api/v1/status'
```

```json
{
  "status": "degraded",
  "components": [
    { "name": "API", "status": "degraded", "region": "us-east-1" },
    { "name": "Webhook delivery", "status": "operational" }
  ],
  "active_incidents": ["inc_123"]
}
```

```bash
curl 'https://status.example.com/api/v1/incidents/inc_123'
```

## Subscriptions and maintenance

Customers can subscribe to incident notifications by email, SMS, RSS, and webhook. Scheduled maintenance windows include planned start, planned end, affected components, expected customer impact, and rollback plan.

```json
{
  "error": {
    "code": "incident_not_found",
    "message": "Incident does not exist or is no longer retained"
  }
}
```

## Postmortems and compatibility

For P0/P1 incidents we publish a postmortem/RCA with root cause, timeline, customer impact, follow-up actions, and prevention work within 5 business days after resolution. Status schema additions are backward compatible. Removing fields, renaming states, or changing severity semantics is a breaking schema change requiring migration notes and deprecation.
