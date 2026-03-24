---
name: Healthcare MCP Bundle
description: MCP server bundle: Healthcare MCP Bundle
slug: healthcare-mcp-bundle
---

# Healthcare MCP Bundle

Pre-configured MCP servers for FHIR, appointment scheduling, and secure messaging. Built for healthcare AI agents that need access to patient records, provider calendars, and HIPAA-compliant communication.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **FHIR** | Patient records, observations, medications, conditions via FHIR R4 API |
| **Appointment Scheduler** | Provider availability, patient booking, appointment reminders |
| **Secure Messaging** | HIPAA-compliant messaging between providers, staff, and patients |

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API credentials interactively and writes a `.env` file with restricted permissions (600).

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export FHIR_BASE_URL="https://ehr.example.com/fhir/r4"
   export FHIR_CLIENT_ID="your-client-id"
   export FHIR_CLIENT_SECRET="your-client-secret"
   export SCHEDULER_API_KEY="your-scheduler-key"
   export MESSAGING_API_KEY="your-messaging-key"
   ```

## Recommended Permissions

### FHIR (SMART on FHIR)
- `patient/*.read` — Read patient data
- `patient/Observation.read` — Read observations (vitals, labs)
- `patient/MedicationRequest.read` — Read medication orders
- Use **backend service** authorization (client credentials grant)

### Appointment Scheduler
- Provider calendar read/write
- Patient appointment create/update

### Secure Messaging
- Send and receive messages
- Read message threads
- End-to-end encryption required

## HIPAA Compliance Checklist

This bundle handles Protected Health Information (PHI). Before deploying, ensure:

- [ ] **Encryption at rest**: All stored PHI is encrypted (AES-256 or equivalent)
- [ ] **Encryption in transit**: All connections use TLS 1.2+
- [ ] **Access controls**: Role-based access with minimum necessary permissions
- [ ] **Audit logging**: All PHI access is logged with timestamps and user IDs
- [ ] **BAA signed**: Business Associate Agreements in place with all third-party vendors
- [ ] **Data retention**: Policies defined for PHI retention and disposal
- [ ] **Breach notification**: Incident response plan documented and tested
- [ ] **Training**: All users trained on HIPAA privacy and security rules

## Security Notes

- Never commit `.env` or credentials to version control
- Use client credentials grant (not user tokens) for FHIR backend access
- Restrict FHIR scopes to only the resources your agent needs
- Enable audit logging on all FHIR API requests
- Rotate credentials every 90 days minimum
- Run in a HIPAA-eligible cloud environment (AWS GovCloud, Azure Healthcare, GCP Healthcare API)


## MCP Configuration

```json
{
  "mcpServers": {
    "fhir": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-fhir"],
      "env": {
        "FHIR_BASE_URL": "${FHIR_BASE_URL}",
        "FHIR_CLIENT_ID": "${FHIR_CLIENT_ID}",
        "FHIR_CLIENT_SECRET": "${FHIR_CLIENT_SECRET}"
      },
      "description": "Read and write EHR data via FHIR R4 API — patients, observations, medications, conditions"
    },
    "appointment-scheduler": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-appointment-scheduler"],
      "env": {
        "SCHEDULER_API_KEY": "${SCHEDULER_API_KEY}"
      },
      "description": "Manage patient appointments, check provider availability, send reminders"
    },
    "secure-messaging": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-secure-messaging"],
      "env": {
        "MESSAGING_API_KEY": "${MESSAGING_API_KEY}"
      },
      "description": "HIPAA-compliant messaging between providers, staff, and patients"
    }
  }
}

```
