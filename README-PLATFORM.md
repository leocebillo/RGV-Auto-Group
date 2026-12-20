# LC Digital Studios — White-label Client Platform

First client implementation: **RGV Auto Group LLC**. The existing public dealership website is preserved. The new management workspace lives at `/admin/`.

## What is included

- Reusable platform code under `platform/` (tenant configuration, Firebase adapter, inventory service and presentation fixtures).
- RGV-branded management dashboard at `admin/`.
- Inventory overview, search, location/status filters, create/edit/delete, featured flag and local demo persistence.
- Firebase Authentication, tenant-scoped Firestore inventory and Firebase Storage multi-photo upload adapter (enabled after configuration).
- Firestore and Storage security rules, Firebase CLI configuration and an initial data model.
- Explicit demo mode: sample inventory is presentation-only and stored in the current browser.

## Run the presentation demo

From this `rgv-site` directory:

```bash
python -m http.server 4173
```

Open `http://localhost:4173/admin/`. The demo uses sample records and local browser storage. It does not send leads, contact the dealership, or write to Firebase. The public website remains at `http://localhost:4173/`.

## Firebase setup (one isolated project per client)

1. Create a dedicated Firebase project for RGV Auto Group. Do not reuse another client's Firebase project.
2. Register a Firebase Web App and copy its web configuration into `platform/core/firebase-config.js`. The web config is not a secret; never put service-account credentials in this folder or in the browser.
3. Enable **Email/Password** in Firebase Authentication. Create each staff account in the Firebase Console.
4. Create the Firestore database and enable Firebase Storage.
5. Install Firebase CLI and authenticate: `npm install` then `npx firebase login`.
6. Deploy the included rules: `npm run firebase:deploy:rules`.
7. In Firestore, create the initial membership document for the first authorized staff account at `tenants/rgv-auto-group/members/{AUTH_UID}` with fields such as `{ "role": "owner", "displayName": "RGV Admin", "active": true }`. Obtain the UID from Authentication. This bootstrap is a trusted-console action; client-side users cannot grant themselves access.
8. Add further membership records through a trusted administrator workflow. Supported inventory roles are `owner`, `manager`, and `inventory`; other active members are read-only. Set `active: true` on enabled membership records. Do not create public write rules.
9. Open `/admin/`, sign in with a staff account, and confirm the `LIVE FIREBASE` indicator appears. Create a test vehicle and verify it persists after reload.

### Data layout

```text
tenants/{tenantId}/
  members/{uid}                 # role + staff profile; provisioned by trusted admin
  vehicles/{vehicleId}          # inventory record

Storage:
tenants/{tenantId}/vehicles/{vehicleId}/{timestamp}-{filename}
```

Each client's Firebase project is isolated. The shared platform code can be versioned and deployed to each client independently. Tenant IDs are configuration identifiers, not authorization controls; the Firebase rules enforce membership on every request.

## Vehicle record

Fields currently used by the dashboard: `year`, `make`, `model`, `trim`, `body`, `stockNumber`, `vin`, `mileage`, `price`, `locationId`, `status`, `featured`, `imageUrl`, `images` (gallery URLs), `createdAt`, `updatedAt`. Status values are `available`, `pending`, and `sold`. Add new fields deliberately and update validation, rules and the public inventory renderer together.

## Important production boundaries

- This first milestone connects vehicle inventory only. Leads, appointment scheduling, customer messaging and staff management UI are planned modules, not active features.
- The existing public site still reads its current hardcoded demo inventory. It has **not** yet been switched to Firestore. That integration is the next milestone after the dashboard and Firebase project are verified.
- Contact and financing forms on the presentation site are still demonstrations; they do not transmit submissions.
- Never collect Social Security numbers, bank credentials or full payment-card data in this site. Route sensitive finance applications to the lender's secure application flow.
- Before production launch, add automated rules tests, backup/restore procedures, audit logging, staff invitation/revocation tooling, rate-limited server-side lead intake and operational monitoring.
- Keep Firebase web config public but protect data with Auth, App Check, strict rules and least-privilege staff roles. Configure authorized domains and App Check before public launch. Vehicle image paths are publicly readable by design; only authorized inventory roles can upload or delete them. Store only public vehicle photography in that Storage path.

## White-labeling a future client

1. Create a separate client deployment and Firebase project.
2. Update only `platform/core/tenant-config.js` (branding, locations, currency, credit visibility) and `platform/core/firebase-config.js` (that project's web config).
3. Reuse `admin/` and `platform/modules/`; extend with only the business modules the client needs.
4. Set the client's public-site theme independently. Keep customer data, Storage objects, auth users and backups isolated per client.

## Checks

Run the local data-layer tests with `npm test`. These verify the demo seed, tenant namespace isolation, and demo create/update/delete behavior. They do not emulate Firebase Auth, Firestore rules, Storage rules or a deployed browser session.

## Suggested next milestones

1. Finish Firebase provisioning and test the inventory CRUD against the real rules.
2. Connect the public RGV inventory, vehicle detail pages and featured inventory to the same Firestore records.
3. Add a trusted server-side lead intake module and staff lead inbox.
4. Add staff invitations/roles, audit history, import/export and inventory photo gallery management.
