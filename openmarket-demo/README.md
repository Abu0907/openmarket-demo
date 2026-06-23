# OpenMarket — Demo Frontend

This is a frontend-only demo marketplace built with React, Vite, and Tailwind. Data persistence is simulated using LocalStorage. No backend.

Default admin account:
- Email: admin@openmarket.com
- Password: admin123

Install

```bash
cd openmarket-demo
npm install
```

Run dev server

```bash
npm run dev
```

Build

```bash
npm run build
npm run preview
```

Project structure

- src/components — reusable components
- src/pages — route pages
- src/data — sample data and storage helpers
- src/utils — auth and storage helpers

Notes

- Uploads, users, products, and ads are stored in browser LocalStorage.
- Admin features (delete, promote to offer, add ads) are only visible when logged in as admin.
