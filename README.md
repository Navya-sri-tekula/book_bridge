# BookBridge — Student Book Marketplace

BookBridge helps students discover, buy, and sell pre-owned textbooks from people in their nearby campus or local area. The product is designed around **local discovery and in-person handoff** — no shipping workflow is required.

**Live app:** https://bookbridge-bice.vercel.app  
**Repository:** https://github.com/Navya-sri-tekula/book_bridge

## Product goals

- Find affordable second-hand textbooks by title, author, category, condition, price, college, and area.
- Let students publish and manage book listings.
- Help buyers contact nearby sellers and arrange a safe public handoff.
- Save interesting books to a wishlist.
- Keep the experience simple, responsive, and student-friendly.

## Technology

| Layer | Technology |
| --- | --- |
| Frontend | React 19 |
| Build tooling | Vite |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Hosting | Vercel |
| Database | Neon Postgres |
| Database driver | `@neondatabase/serverless` |

## Repository structure

```text
src/
  components/   Reusable UI (navigation, book cards, modals, auth)
  context/      Shared application state
  data/         Seed/demo content and categories
  pages/        Home, search, details, sell, listings, wishlist, profile
  assets/       Static assets
api/            Vercel serverless API endpoints
```

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Create a local `.env.local` file for server-only environment variables:

```env
DATABASE_URL=your_neon_pooled_connection_string
SESSION_SECRET=your_random_64_character_secret
```

Never expose `DATABASE_URL` or `SESSION_SECRET` through a `VITE_` variable or commit secrets to Git. Both must be configured as server-side environment variables in Vercel.

## Database model

The Neon database currently contains these core tables:

- `users` — student account and contact profile
- `books` — book metadata, price, condition, pickup area, seller and listing status
- `wishlists` — saved books per user
- `conversations` and `messages` — buyer/seller communication
- `reviews` — buyer feedback about sellers/listings

Book metadata also supports publication, edition, subject, and a JSONB images collection.

## Current implementation status

The repository contains the React marketplace interface, a Vercel serverless API, and a Neon Postgres schema. Authentication and core listing persistence are now wired to the database. The frontend retains sample catalogue content only when the listings API cannot be reached; an empty database returns an empty catalogue.

**Important:** account authentication, book listing persistence, wishlist persistence, and initial buyer-to-seller message submission are connected to the API. The app still needs an end-to-end test pass, listing edit flow, inbox/conversation views, reviews, secure image storage, and payment integration before a full public launch.

### Delivery checklist

- [x] React marketplace interface and responsive pages
- [x] Vercel production deployment
- [x] Neon Postgres project and core schema
- [x] Server-side registration, login, logout, and signed HTTP-only sessions
- [x] Persistent book listing create/read, mark-as-sold, and soft-delete (owner-checked)
- [ ] Full listing edit/update flow
- [x] Persistent per-user wishlist
- [x] Persist initial buyer-to-seller messages and create conversations
- [x] Inbox, conversation history, and reply support\n- [ ] Realtime message updates and unread indicators
- [ ] Reviews and moderation safeguards
- [ ] Secure image storage and upload validation
- [ ] Payment provider integration (requires provider/account setup)
- [ ] Automated tests, accessibility checks, and production smoke tests

## Safety and marketplace guidance

- Do not publish passwords, database URLs, API keys, or private credentials.
- Buyers and sellers should arrange handoffs in public, well-lit locations.
- Payments should only be enabled after a payment provider, webhook verification, refund handling, and dispute process are configured.
