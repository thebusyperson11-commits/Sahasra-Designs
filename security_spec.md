# Security Specification - Sahasra Pleats & Drapes

## Data Invariants
1. A booking must have a valid name, phone, date, and service.
2. The `createdAt` field must be set to the server time and is immutable.
3. Bookings are publicly submittable but only viewable/manageable by verified admins.
4. Admin status is determined by the presence of a user's UID in the `/admins/` collection.

## The "Dirty Dozen" Payloads (Submission Tests)

1. **Missing Required Field:** No `phone` field. (Expected: DENIED)
2. **Invalid Type:** `name` is a number. (Expected: DENIED)
3. **Invalid ID:** `appointmentId` contains junk characters. (Expected: DENIED)
4. **Client-Side Timestamp Hijack:** `createdAt` is a hardcoded future date. (Expected: DENIED)
5. **PII Leak Attempt:** Non-admin trying to `get` an appointment. (Expected: DENIED)
6. **List Scraping:** Non-admin trying to `list` all appointments. (Expected: DENIED)
7. **Privilege Escalation:** Public user trying to write to `/admins/`. (Expected: DENIED)
8. **Malicious Update:** Public user trying to `update` their own appointment after submission. (Expected: DENIED)
9. **Shadow Field injection:** Submitting an appointment with extra fields like `isApproved: true`. (Expected: DENIED)
10. **Data Poisoning:** Submitting 1MB of text in `notes`. (Expected: DENIED)
11. **Phone Spoofing:** Submitting a very long or very short phone string. (Expected: DENIED)
12. **Unauthorized Deletion:** Public user trying to `delete` an appointment. (Expected: DENIED)

## Red Team Status
- **Identity Spoofing:** Blocked by `create` only for appointments and no `ownerId` logic yet (since it's public).
- **State Shortcutting:** No status field yet, but admin-only update prevents bypass.
- **Resource Poisoning:** Blocked by `.size()` checks on strings and IDs.
- **Shadow Updates:** Blocked by `isValidAppointment` strict key count checks.
