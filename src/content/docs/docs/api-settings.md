---
title: Settings API reference
description: Read and update configuration settings through the Orchard REST API.
---

Use the Settings API to read and change configuration values for one tenant. Orchard and
this API are made up for the sample.

## Base URL

```text
https://api.orchard.example/{tenantId}/v1
```

## Authentication

Send a JSON Web Token (JWT) as a bearer token with every request. The token must be issued
for the tenant in the path.

```http
Authorization: Bearer <token>
```

## The setting object

| Field | Type | Description |
| --- | --- | --- |
| `key` | string | Unique name within the tenant. Read-only. |
| `type` | string | `boolean`, `integer` or `string`. Read-only. |
| `value` | matches `type` | The current value. |
| `version` | integer | Increases by 1 on every change. |
| `updatedAt` | string | ISO 8601 timestamp in UTC. |

## List settings

```http
GET /settings?limit=50&cursor={cursor}
```

| Query parameter | Required | Default | Description |
| --- | --- | --- | --- |
| `limit` | No | `50` | Items per page, from 1 to 200. |
| `cursor` | No | none | The `nextCursor` value from the previous page. |

```bash
curl "https://api.orchard.example/acme/v1/settings?limit=2" \
  -H "Authorization: Bearer $ORCHARD_TOKEN"
```

```json
{
  "items": [
    { "key": "orders.autoConfirm", "type": "boolean", "value": false, "version": 3, "updatedAt": "2026-03-02T09:14:00Z" },
    { "key": "orders.holdDays", "type": "integer", "value": 5, "version": 1, "updatedAt": "2026-01-18T16:40:00Z" }
  ],
  "nextCursor": "b3JkZXJzLmhvbGREYXlz"
}
```

`nextCursor` is `null` on the last page.

## Update a setting

```http
PUT /settings/{key}
```

Send the new `value` and, in the `If-Match` header, the `version` you last read. The header
stops you from overwriting a change that someone else made.

```bash
curl -X PUT "https://api.orchard.example/acme/v1/settings/orders.holdDays" \
  -H "Authorization: Bearer $ORCHARD_TOKEN" \
  -H "Content-Type: application/json" \
  -H 'If-Match: "1"' \
  -d '{ "value": 7 }'
```

```json
{ "key": "orders.holdDays", "type": "integer", "value": 7, "version": 2, "updatedAt": "2026-04-05T11:02:00Z" }
```

## Errors

Errors use the `application/problem+json` format.

| Status | Meaning | What to do |
| --- | --- | --- |
| `400` | The value doesn't match the setting's `type`. | Send the correct JSON type. |
| `401` | The token is missing or expired. | Request a new token. |
| `403` | The token belongs to another tenant. | Use a token for the tenant in the path. |
| `404` | No setting has that key. | List the settings and check the spelling. |
| `412` | `If-Match` doesn't match the current version. | Read the setting again, then retry. |
| `428` | `If-Match` is missing. | Add the header. |
