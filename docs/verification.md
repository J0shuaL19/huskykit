# HuskyKit final iteration

Local checks on December 12, 2026, Pacific time. The baseline was the team repository at `45e590f`. The screenshots show the local build using synthetic examples and a disposable author account.

## Design changes

| Earlier behavior | Change | Evidence |
| --- | --- | --- |
| The main home link favored Campus Life. | Both sections appear before the illustration in reading order. Four topic links open a filtered list. | [Home](screenshots/home.png) |
| A filter form could show an unsaved draft. | The results show applied values separately. Readers can remove one or clear all. The list focuses the results after a search or page change. | [Results](screenshots/academic-list.png) and [empty state](screenshots/empty.png) |
| An exact neighborhood search depended on capitalization. | A literal, case-insensitive match handles Fenway and fenway alike. | [Test](../backend/test/campus.test.js) |
| Placeholder guidance disappeared while typing. | The form retains examples, minimum lengths and labels. The browser checks required fields before the API validates them. | [Form](screenshots/academic-form.png) |
| The original inline confirmation omitted the title. | A native dialog names the post, focuses Cancel, handles Escape and restores focus. | [Confirmation](screenshots/academic-delete.png) |

The foreground is dark ink (#143539) on warm white (#FAF9F4). Primary actions use teal (#00675E). The deletion dialog separates a neutral Cancel button from a red (#A62831) permanent action. Text labels communicate the decision even without color.

## Results and scope

- Node.js 24.22.0 and local MongoDB 8.0.38. The two seed scripts inserted 1,000 synthetic records each in separate collections.
- All 13 reported Node tests passed with no skips. They include database persistence, registration, session behavior, owner checks, CRUD and filters.
- Chrome and axe-core 4.14.1 covered [25 browser states](../qa/results.json). No violations, incomplete checks, uncaught page errors or horizontal overflow appeared in those states. Desktop checks used 1440 × 900. Narrow checks used 390 × 844 and 320 × 800 for the post forms.
- Playwright used keyboard input for the skip link, filters, pagination, registration, login, both author workflows, dialog cancellation and confirmation, and logout. Direct URL visits also covered individual routes. This does not establish full assistive technology compatibility or participant success.
- The production build succeeds. Vite reports two React Router module-level directive warnings about `use client`. This client-side app uses no server components. The browser checks exercised the built files.
- A read-only check of the existing Render API returned healthy status and totals of 1,000 academic posts and 1,001 campus posts. These are total post counts. Public deployment of this branch and public write flows remain unverified.
- Campus demo content is more specific for fresh databases. The additive seed leaves existing records intact, so older databases may still display earlier demo text.

## Repeat locally

Use a dedicated development database, separate from production. Follow the [README](../README.md) to install, seed and build. Set `MONGODB_TEST_URI` to a local test server before running the integration tests. They create and drop temporary test databases.

```sh
npm run lint --prefix backend
npm run lint --prefix frontend
npm run format:check --prefix backend
npm run format:check --prefix frontend
npm test --prefix backend
npm run test:integration --prefix backend
npm run build --prefix frontend
npm start --prefix backend
```

With the local Express server running and Google Chrome installed, use a second terminal in the project root. Set PORT there if the server uses a port other than 3000.

```sh
npm ci --prefix qa
npm test --prefix qa
```

The browser test creates a disposable local account, publishes and removes one post per section and overwrites `qa/results.json`. Set `SCREENSHOTS=1` in that terminal to refresh screenshots. Use a clean test database with both seeds. Keep study records private and separate from this report.
