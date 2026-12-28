# Security Specification — Acervo BNCC

## 1. Data Invariants

1. **Owner Isolation**: Every document in `/users/{userId}`, `/users/{userId}/topicProgress/{topicId}`, and `/users/{userId}/customTopics/{customTopicId}` belongs strictly to `request.auth.uid == userId`. No cross-user read or write is ever permitted.
2. **PII Isolation**: User documents do NOT store emails, phone numbers, or addresses. Only `displayName`, `preferredGradeId`, `ownerId`, and server timestamps are persisted.
3. **Orphan Prevention**: Subcollection documents (`topicProgress`, `customTopics`) can only be created when the parent `/users/{userId}` document exists.
4. **Immutable Ownership & Creation Time**: `ownerId`, `topicId` (where applicable), and `createdAt` can never be modified after creation.
5. **Server Timestamps**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
6. **Strict Schema & Volumetric Bounds**: All fields are strictly typed, bounded in length/size, and checked via `hasAll` / `hasOnly` on create and `affectedKeys().hasOnly(...)` on update.
7. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.
8. **Total Array Guarding**: `completedActs` is capped at 30 items (first element verified string when non-empty). `acts` on `customTopics` is capped at 20 items (first element verified map when non-empty).

## 2. The "Dirty Dozen" Attack Payloads

1. **Cross-User Read**: User B attempts `get` / `list` on `/users/userA/topicProgress` → `PERMISSION_DENIED`.
2. **Owner Spoofing on Create**: User A attempts `create` on `/users/userA/topicProgress/hist-9-rev` with `ownerId: "userB"` → `PERMISSION_DENIED`.
3. **Shadow Field Injection**: User A attempts `create` on `/users/userA` with extra field `isAdmin: true` → `PERMISSION_DENIED`.
4. **Unverified Email Write**: User A with `email_verified: false` attempts `update` on `/users/userA/topicProgress/hist-9-rev` → `PERMISSION_DENIED`.
5. **Timestamp Forgery**: User A attempts `create` with client timestamp `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` → `PERMISSION_DENIED`.
6. **Invalid Status Enum**: User A attempts `update` setting `status: "aprovado_hack"` → `PERMISSION_DENIED`.
7. **Immutable Field Overwrite**: User A attempts `update` changing `ownerId` or `createdAt` on an existing `customTopic` → `PERMISSION_DENIED`.
8. **ID Poisoning**: User A attempts `create` on `/users/userA/topicProgress/` with a 200-char ID or ID containing spaces/slashes → `PERMISSION_DENIED`.
9. **Oversized Note (Denial of Wallet)**: User A attempts `update` with `note` string of 50,000 characters (exceeds 12,000 limit) → `PERMISSION_DENIED`.
10. **Unbounded Array Attack**: User A attempts `update` with `completedActs` containing 100 entries (exceeds 30 limit) → `PERMISSION_DENIED`.
11. **Array Type Poisoning**: User A attempts `create` with `completedActs: [12345]` (first element is not string) → `PERMISSION_DENIED`.
12. **Blanket Collection Query / Root Access**: Unauthenticated or authenticated user attempts `get` on `/users` or `/test/connection` or any undeclared path → `PERMISSION_DENIED`.
