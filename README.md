# HuskyKit

HuskyKit is a community website where Northeastern students can share academic and campus life experiences. Visitors can browse and search posts; registered users can create posts and manage their own posts.

## Authors

- Chunzhang Liu — Academic Experiences and shared authentication
- Ziyong Liu — Campus Life Experiences and shared navigation/home page

## Project status

The Academic Experiences and Campus Life Experiences sections each have their own MongoDB collection, Express CRUD API, and React pages. Passport sessions protect writes and the backend enforces post ownership. Each seed adds 1,000 labeled examples. This branch contains the final design iteration. The public URL below targets the team's deployed version and may lag this branch.

**Live site:** [HuskyKit](https://huskykit.onrender.com/)

## Earlier project demos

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

## Final design and testing

Both sections now have prominent home links. Bitter headings and Source Sans 3 body text distinguish titles from instructions. The locally hosted fonts include their licenses in [frontend/public/fonts](frontend/public/fonts). Teal marks primary actions, gray marks cancellation, and red marks permanent deletion. A blue ring shows keyboard focus. Each visual React component has a scoped CSS module.

The final build adds visible filters, persistent form examples and an accessible confirmation dialog that names the post. See [local verification and reproduction steps](docs/verification.md), [automated results](qa/results.json) and the [thumbnail](docs/screenshots/home-thumbnail.png). The independent usability study requires real participant notes.

## Screenshot

![HuskyKit home page](docs/screenshots/home.png)

Additional local screenshots are in [docs/screenshots](docs/screenshots). The [Academic design](docs/academic-design.md) and [Campus Life design](docs/campus-design.md) include user stories and mockups.

## Class link

[CS 5610 Web Development (Online), Fall 2026](https://www.johnalexis.com/classes/webDevelopment_online_fall_2026/)

## Stack

- Frontend: React with Hooks, React Router, Fetch API, PropTypes
- Backend: Node.js and Express
- Database: MongoDB with the native Node.js driver
- Authentication: Passport local strategy, express-session, bcryptjs

## Structure

- `frontend/`: React client, page and component styles, and Vite configuration
- `backend/`: Express API, database access, authentication, and seed scripts
- `docs/`: design documents, mockups, and local application screenshots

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
