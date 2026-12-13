# HuskyKit

HuskyKit is a community website where Northeastern students can share academic and campus life experiences. Visitors can browse and search posts; registered users can create posts and manage their own posts.

## Authors

- Chunzhang Liu — Academic Experiences and shared authentication
- Ziyong Liu — Campus Life Experiences and shared navigation/home page

## What changed for the CS 5610 final project

We kept the two sections from our [previous release](https://github.com/J0shuaL19/huskykit/tree/45e590f872930c773533ee6874d46aae341b2e38) and redesigned how students find advice, write a post and manage it with a keyboard.

| Area                       | What we changed                                                                                                                                                                                             | See it in the app                                                                                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Home page                  | The previous page highlighted Campus Life. We put both sections at the top left and added four shortcuts that open a topic with its filter already applied.                                                 | [Home](docs/screenshots/home.png)                                                                     |
| Search                     | Results now show the applied filters separately from edits in the form. Students can remove one filter or clear all of them. Empty results suggest how to broaden the search.                               | [Filtered list](docs/screenshots/academic-list.png) · [Empty results](docs/screenshots/empty.png)     |
| Campus Life                | The neighborhood field now matches `fenway` and `Fenway` equally. New demo posts give advice specific to housing, commuting, food or activities.                                                            | [Commuting example](docs/screenshots/campus-detail.png)                                               |
| Writing a post             | Examples and minimum lengths stay visible while students type. Both forms ask for a concrete tip another student can try.                                                                                   | [Academic form](docs/screenshots/academic-form.png) · [Campus form](docs/screenshots/campus-form.png) |
| Deletion                   | A native dialog now names the post and warns that deletion is permanent. Focus starts on **Cancel**. Escape closes the dialog and returns focus to **Delete experience**.                                   | [Confirmation dialog](docs/screenshots/academic-delete.png)                                           |
| Keyboard and mobile access | We added a skip link, page titles, a visible focus ring and focus movement after navigation, filtering and pagination. Cards have one link per post, and lists switch to a single column on narrow screens. | [Mobile view](docs/screenshots/academic-mobile.png) · [Keyboard test](qa/check.cjs)                   |

### Typography and color

We replaced Arial with **Bitter** for headings and **Source Sans 3** for body text and controls. We host both [fonts and their licenses](frontend/public/fonts) locally. Each visual component has its own CSS Module, and [global styles](frontend/src/styles/global.css) define the shared palette.

Dark ink (`#143539`) on warm white (`#FAF9F4`) keeps the text prominent. Teal (`#00675E`) marks primary actions. In the deletion dialog, a neutral **Cancel** button sits beside a red (`#A62831`) **Delete permanently** button. The labels make the choice clear without relying on color. A blue outline (`#1353C1`) marks keyboard focus.

### Local verification

- **13 backend tests passed** with no skips, including session persistence, CRUD and ownership checks. A fresh local MongoDB database held 1,000 synthetic posts in each collection.
- **25 browser states** in Chrome returned zero axe-core violations and zero checks requiring manual review. The keyboard tests covered account access, search, pagination and managing posts in both sections.
- ESLint and Prettier checks passed for the frontend and backend. The production build succeeded with two React Router `use client` warnings.

See the [test instructions and limitations](docs/verification.md) and [axe results](qa/results.json). The automated checks are separate from the six-person usability study. Participant results are still pending.

## Website and earlier demos

The [public website](https://huskykit.onrender.com/) runs the team's deployed version. The screenshots above show this branch running locally. Deployment of the final changes has not yet been verified.

These videos demonstrate the earlier release.

- [Ziyong Liu's demonstration](https://drive.google.com/file/d/1tsqCS2g-BPfNMZw0CeOi3zPc-2cvw_q_/view?usp=sharing)
- [Chunzhang Liu's demonstration](https://drive.google.com/file/d/1cMq0b0jM-QbGvDBUrs_roTdzSbpVj66Q/view?usp=sharing)

## Project objective

HuskyKit makes advice about courses, studying, housing, commuting, food, and local activities easier to find than in a group chat. Readers can search and filter either section without an account. Students can register, publish their own experiences, and edit or delete only their own posts.

## How to use HuskyKit

1. Browse without signing in. Choose a section or start with Group projects, Study tips, Commuting or Housing.
2. Enter a keyword and apply filters. Remove a single active filter or clear all. Open a title to read the experience and tips. The back link keeps the search.
3. Select **Share an experience**. Log in or register, then write a specific title, an experience and a practical suggestion. Avoid private information. Demo posts are fictional.
4. Open your own post to edit it. Deleting requires confirmation. Press Escape or choose Cancel to keep it.

Use Tab and Shift+Tab to move between controls. The first link skips navigation. Use the arrow keys in select menus and Enter to open links or submit a form. After filtering, focus moves to the results heading.

## Screenshot

![HuskyKit home page](docs/screenshots/home.png)

See the [project thumbnail](docs/screenshots/home-thumbnail.png) and [additional screenshots](docs/screenshots). The [Academic design](docs/academic-design.md) and [Campus Life design](docs/campus-design.md) include user stories and mockups.

## Class link

[CS 5610 Web Development (Online), Fall 2026](https://www.johnalexis.com/classes/webDevelopment_online_fall_2026/)

## Stack

Academic Experiences and Campus Life each have a MongoDB collection, an Express CRUD API and React pages. Passport sessions protect writes. The server checks ownership before accepting an edit or deletion.

- Frontend: React with Hooks, React Router, Fetch API, PropTypes
- Backend: Node.js and Express
- Database: MongoDB with the native Node.js driver
- Authentication: Passport local strategy, express-session, bcryptjs

## Structure

- `frontend/`: React client, page and component styles, and Vite configuration
- `backend/`: Express API, database access, authentication, and seed scripts
- `docs/`: design documents, mockups, and local application screenshots
- `qa/`: Playwright keyboard tests, axe-core checks and the latest local results

## Build and run locally

Use Node.js 22.13 or newer, npm, and a MongoDB database. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `MONGODB_DB`, and a random `SESSION_SECRET` of at least 32 characters. Keep `backend/.env` out of Git. Separate `MONGODB_USERNAME` and `MONGODB_PASSWORD` variables are not used by the app; credentials belong in the MongoDB connection URI.

From the repository root:

```sh
npm ci --prefix backend
npm ci --prefix frontend
npm run seed:academic --prefix backend
npm run seed:campus --prefix backend
npm run build --prefix frontend
npm start --prefix backend
```

The seed scripts are additive and safe to run again. Open `http://localhost:3000` for the built frontend. For development, run `npm run dev --prefix frontend` in a second terminal and open `http://localhost:5173`; Vite proxies API requests to the backend on port 3000.

Run `npm test --prefix backend`, `npm run lint --prefix backend`, `npm run lint --prefix frontend`, and `npm run build --prefix frontend` for the main checks. See [development notes](docs/development.md) for the isolated MongoDB integration tests and deployment details.

## Deployment

The backend serves the built React app from the same origin as its API. A Node web service can build from the repository root with:

```sh
npm ci --prefix backend && npm ci --prefix frontend && npm run build --prefix frontend
```

Start it with `npm start --prefix backend`. Set `MONGODB_URI`, `MONGODB_DB`, `SESSION_SECRET`, and `NODE_ENV=production` in the host's secret environment settings. The public deployment is at [huskykit.onrender.com](https://huskykit.onrender.com/).

## AI disclosure

AI assistance contributed to repository setup, implementation, synthetic posts, design drafts, mockups, interface changes, campus illustration, testing, documentation and demonstration materials. The local demo uses synthesized English narration. Automated QA results are separate from the participant study.

## License

MIT — see [LICENSE](LICENSE).
