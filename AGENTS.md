<!-- BEGIN:nextjs-agent-rules -->

# n-Tier Technology Group — Full-Stack Build Prompt
### For: Antigravity AI Engineer
### Project: Portfolio Website + Admin Dashboard
### Version: 1.0 — April 2026

---

## 0. Project Overview

Build the production website for **n-Tier Technology Group** — a boutique independent technology consultancy. The site serves two audiences:

1. **Public visitors** — prospective clients and collaborators reviewing the firm's portfolio, capabilities, and insights.
2. **Admin (client)** — the n-Tier owner managing Projects and Insights content via a protected dashboard with full CRUD.

The design source is a Variant-generated mockup with an **editorial luxury** aesthetic: warm off-white backgrounds, high-contrast typographic hierarchy, a geometric serif display font paired with a refined grotesque body font, generous whitespace, and restrained motion. No gradients. No purple SaaS chrome. The feel is closer to a high-end independent studio than a corporate consultancy.

---

## 1. Tech Stack — Mandatory, No Substitutions

| Layer | Technology | Notes |
|---|---|---|
| Framework | **Next.js 14** (App Router) | JavaScript only — no TypeScript |
| Styling | **Tailwind CSS v3** | v3 is required for stability; do not upgrade to v4 |
| Animation | **Framer Motion** | All page transitions and scroll reveals use Framer Motion wrapper components |
| State Management | **Zustand** | Global UI state, dashboard form state, optimistic updates |
| Database & Auth | **Supabase** | `ntier` schema; Row Level Security; Supabase Auth for admin |
| Email | **Resend** | Contact form submissions and admin notifications |
| Deployment | **Vercel** | Standard Next.js deployment target |

Additional packages allowed:
- `@supabase/ssr` — for App Router cookie-based auth sessions
- `@supabase/supabase-js` — Supabase client
- `react-hook-form` — dashboard form management
- `zod` — schema validation on form inputs and API routes
- `lucide-react` — icons (admin UI only)
- `date-fns` — date formatting for Insights posts
- `next/image` — all image rendering
- `sharp` — image optimization at build time

**Do not use:** TypeScript, Prisma, tRPC, Redux, SWR, React Query, Chakra, MUI, or any component library on the public-facing site.

---

## 2. Supabase Schema — `ntier` Schema

Run all table creation inside the `ntier` schema (not `public`). Enable RLS on every table.

### 2.1 Tables

```sql
-- Schema
CREATE SCHEMA IF NOT EXISTS ntier;

-- Projects (Portfolio work cards)
CREATE TABLE ntier.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  domain text NOT NULL,             -- e.g. 'Data & AI Innovation'
  summary text NOT NULL,            -- One-line outcome description (shown on card)
  description text,                 -- Rich text / markdown for detail page
  status text DEFAULT 'published'   -- 'published' | 'draft'
  CHECK (status IN ('published', 'draft')),
  featured boolean DEFAULT false,
  cover_image_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Insights (Blog / thought leadership posts)
CREATE TABLE ntier.insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,            -- Short summary shown on listing card
  body text NOT NULL,               -- Markdown or rich text body
  category text,                    -- e.g. 'Healthcare', 'Data & AI'
  status text DEFAULT 'draft'
  CHECK (status IN ('published', 'draft')),
  published_at timestamptz,
  cover_image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact form submissions (append-only, no deletes)
CREATE TABLE ntier.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  organization text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Admin user profiles (extends Supabase auth.users)
CREATE TABLE ntier.admin_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  role text DEFAULT 'admin'
);
```

### 2.2 Row Level Security Policies

```sql
-- Projects: public can read published; admin can do all
ALTER TABLE ntier.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read published projects"
  ON ntier.projects FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admin full access projects"
  ON ntier.projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Insights: same pattern
ALTER TABLE ntier.insights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read published insights"
  ON ntier.insights FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admin full access insights"
  ON ntier.insights FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Contact submissions: insert-only for public; admin reads all
ALTER TABLE ntier.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert contact"
  ON ntier.contact_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin read contacts"
  ON ntier.contact_submissions FOR SELECT
  USING (auth.role() = 'authenticated');
```

### 2.3 Supabase Storage

Create a storage bucket named `ntier-assets` for cover images and project media. Set public read access. Admin uploads via signed URLs generated server-side.

---

## 3. Project Structure

```
/
├── app/
│   ├── layout.js                  # Root layout — fonts, global providers
│   ├── page.js                    # Homepage
│   ├── work/
│   │   ├── page.js                # Work Areas listing
│   │   └── [slug]/page.js         # Individual project detail
│   ├── insights/
│   │   ├── page.js                # Insights listing
│   │   └── [slug]/page.js         # Individual insight post
│   ├── about/page.js              # About page
│   ├── contact/page.js            # Contact page
│   ├── admin/
│   │   ├── layout.js              # Admin shell — protected, sidebar nav
│   │   ├── page.js                # Dashboard overview
│   │   ├── projects/
│   │   │   ├── page.js            # Projects list + status
│   │   │   ├── new/page.js        # Create project form
│   │   │   └── [id]/page.js       # Edit project form
│   │   ├── insights/
│   │   │   ├── page.js            # Insights list + status
│   │   │   ├── new/page.js        # Create insight form
│   │   │   └── [id]/page.js       # Edit insight form
│   │   ├── submissions/page.js    # Contact form submissions (read-only)
│   │   └── settings/page.js       # Admin profile settings
│   └── auth/
│       └── login/page.js          # Admin login page
│
├── components/
│   ├── motion/                    # Framer Motion wrapper components (see Section 5)
│   │   ├── FadeIn.js
│   │   ├── SlideUp.js
│   │   ├── StaggerChildren.js
│   │   └── PageTransition.js
│   ├── layout/
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   └── AdminSidebar.js
│   ├── sections/                  # Homepage section components
│   │   ├── Hero.js
│   │   ├── Capabilities.js
│   │   ├── SelectedWork.js
│   │   ├── AboutStrip.js
│   │   └── CollaboratorCTA.js
│   ├── cards/
│   │   ├── ProjectCard.js
│   │   └── InsightCard.js
│   ├── forms/
│   │   ├── ContactForm.js
│   │   └── admin/
│   │       ├── ProjectForm.js
│   │       └── InsightForm.js
│   └── ui/                        # Minimal shared UI primitives
│       ├── Button.js
│       ├── Badge.js
│       └── StatusPill.js
│
├── lib/
│   ├── supabase/
│   │   ├── client.js              # Browser client
│   │   ├── server.js              # Server client (cookies)
│   │   └── middleware.js          # Auth middleware
│   ├── resend.js                  # Resend email client + templates
│   └── utils.js                  # Shared helpers (slugify, formatDate, etc.)
│
├── store/
│   ├── useUIStore.js              # Zustand: nav open, modal state
│   └── useDashboardStore.js       # Zustand: optimistic list updates, filter state
│
├── app/api/
│   ├── contact/route.js           # POST — saves submission + sends Resend email
│   ├── admin/
│   │   ├── projects/route.js      # GET all (admin), POST create
│   │   ├── projects/[id]/route.js # GET one, PUT update, DELETE
│   │   ├── insights/route.js      # GET all (admin), POST create
│   │   └── insights/[id]/route.js # GET one, PUT update, DELETE
│   └── upload/route.js            # POST — signed URL generation for image uploads
│
├── middleware.js                  # Route protection for /admin
├── tailwind.config.js
└── .env.local
```

---

## 4. Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=       # Server-side only, never exposed to client

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=admin@ntiertechnology.com
RESEND_NOTIFY_EMAIL=admin@ntiertechnology.com

# App
NEXT_PUBLIC_SITE_URL=https://www.ntiertechnology.com
```

---

## 5. Framer Motion — Wrapper Component Spec

All animation lives in reusable wrapper components under `components/motion/`. **Never inline Framer Motion directly in page or section components** — always compose with wrappers.

### FadeIn.js
```jsx
// Wraps any child in a fade-in on mount or scroll entry
// Props: delay (seconds), duration, once (boolean)
<FadeIn delay={0.1}>
  <p>Content</p>
</FadeIn>
```

### SlideUp.js
```jsx
// Slides content up from 24px below with fade
// Used for headings, cards, section intros
// Props: delay, distance (default 24px)
<SlideUp delay={0.2}>
  <h2>Section Title</h2>
</SlideUp>
```

### StaggerChildren.js
```jsx
// Wraps a list; staggers children with configurable delay interval
// Used for capability tiles, project card grids, insight lists
// Props: staggerDelay (default 0.08s), initialDelay
<StaggerChildren staggerDelay={0.08}>
  {cards.map(card => <ProjectCard key={card.id} {...card} />)}
</StaggerChildren>
```

### PageTransition.js
```jsx
// Wraps each page's root content div
// Fade in on route change — duration 0.3s ease
// Applied in every page.js as the outermost wrapper
<PageTransition>
  {/* page content */}
</PageTransition>
```

**Animation principles:**
- Scroll-triggered reveals use `whileInView` + `viewport={{ once: true, margin: "-80px" }}`
- No bounce, spring, or elastic easing on the public site — use `ease: [0.22, 1, 0.36, 1]` (ease-out cubic) throughout
- Keep durations between 0.3s–0.6s; nothing longer on UI elements
- Hover states on cards: `whileHover={{ y: -3 }}` with `transition={{ duration: 0.2 }}`
- Disable all animation for `prefers-reduced-motion` — check with `useReducedMotion()` hook from Framer Motion

---

## 6. Public Site — Page-by-Page Spec

### 6.1 Global Navbar
- Logo wordmark left (`n-Tier`), nav links right: `Work / Insights / About / Contact`
- Sticky with `backdrop-blur` on scroll past 60px
- On mobile: hamburger → full-screen slide-down menu (Framer Motion `AnimatePresence`)
- Zustand `useUIStore` manages `isNavOpen` state

### 6.2 Homepage (`/`)

**Hero section**
- Full viewport height, vertically centered type lockup
- Headline (display serif): *"Independent expertise. Real-world outcomes."*
- Subheadline (body sans, muted): *"n-Tier is a collaborative practice delivering technology and research solutions across healthcare, life sciences, and data/AI — built on deep domain knowledge and a bias toward impact."*
- CTA button: `Explore Our Work →` — links to `/work`
- Background: warm off-white (`#FAFAF8`) with a subtle SVG topographic line pattern at low opacity (10–15%) in the bottom-right corner
- No hero image or photography

**Capabilities strip**
- 6 tiles in a responsive grid (3-col desktop, 2-col tablet, 1-col mobile)
- Each tile: domain icon (thin SVG line icon) + label text, no descriptions
- Domains: Data & AI Innovation / Healthcare Innovation / Life Sciences / Public Health Systems / Bioinformatics / Global Development Research
- Tiles animate in with `StaggerChildren`

**Selected Work**
- Section heading: *"Selected Work"*
- 3-column card grid (desktop), 2-col (tablet), 1-col (mobile)
- Shows `featured = true` projects from Supabase, max 6
- Each `ProjectCard`: domain badge (color-coded by domain), title, summary, `View →` link to `/work/[slug]`
- Hover: `y: -3` lift via Framer Motion `whileHover`
- CTA below grid: `View all work →`

**About strip**
- Two-column layout (60/40 split)
- Left: positioning paragraph (3–4 sentences from web copy)
- Right: 4-item contribution list with thin numbered markers

**Collaborator CTA**
- Full-width muted section (slightly darker warm background, e.g., `#F0EDE8`)
- Headline: *"Work with us"*
- Sub-copy: *"We partner with organizations and independent experts working on consequential problems. If you're operating in healthcare, life sciences, public health, or data/AI — let's talk."*
- CTA: `Get in touch →` links to `/contact`

### 6.3 Work Areas (`/work`)
- Page hero: *"Our Work"* heading + one-sentence description
- Full filterable grid of all published projects (filter by domain using Zustand `useDashboardStore` filter state, repurposed for client-side filtering)
- Each card identical to homepage `ProjectCard`

### 6.4 Project Detail (`/work/[slug]`)
- Static generation via `generateStaticParams` with ISR `revalidate: 60`
- Hero: project title (display serif, large), domain badge, summary
- Body: rendered markdown (`description` field)
- Related projects sidebar (same domain, max 3)

### 6.5 Insights (`/insights`)
- Card grid: title, category badge, excerpt, published date, `Read →` link
- Sorted by `published_at DESC`

### 6.6 Insight Detail (`/insights/[slug]`)
- ISR `revalidate: 60`
- Full markdown body render
- Category, date, back link

### 6.7 About (`/about`)
- Full page version of the About strip content
- Two sections: positioning + contributions list

### 6.8 Contact (`/contact`)
- Minimal contact form: Name, Email, Organization (optional), Message
- On submit: POST to `/api/contact` → saves to `ntier.contact_submissions` → sends Resend notification email to admin
- Inline form validation via `zod`
- Success/error state managed locally (no Zustand needed here)

---

## 7. Admin Dashboard — Full Spec

### 7.1 Authentication

- Supabase Auth — email + password only (no OAuth for now)
- Login page at `/auth/login` — minimal, branded, not public-facing
- `middleware.js` protects all `/admin/*` routes:
  - Reads Supabase session from cookie (`@supabase/ssr`)
  - Unauthenticated requests redirect to `/auth/login`
  - Authenticated non-admin users (role check on `ntier.admin_profiles`) get 403 page

### 7.2 Admin Layout

- Left sidebar (collapsible on mobile):
  - n-Tier logo mark
  - Nav: Dashboard / Projects / Insights / Submissions / Settings / Sign Out
- Top bar: page title + contextual action button (e.g., `+ New Project`)
- Body: content area, full height
- Sidebar open/closed state in Zustand `useUIStore`

### 7.3 Projects CRUD

**List page (`/admin/projects`)**
- Table view: Title / Domain / Status / Featured / Updated / Actions
- Status filter: All / Published / Draft
- Search: client-side title filter (Zustand)
- Actions per row: Edit (pencil icon) / Delete (trash icon, confirmation modal)
- Optimistic delete: remove from Zustand list immediately, revert on API error
- `+ New Project` button top-right

**Create / Edit form (`/admin/projects/new` and `/admin/projects/[id]`)**

Fields:
| Field | Type | Notes |
|---|---|---|
| Title | text input | Required |
| Slug | text input | Auto-generated from title via `slugify`, editable |
| Domain | select | Dropdown of 6 domain options |
| Summary | textarea | One-line (shown on card); max 160 chars with live counter |
| Description | textarea | Markdown; multi-line, large; rendered preview toggle |
| Cover Image | file upload | Upload to Supabase Storage via `/api/upload` signed URL |
| Status | radio | Published / Draft |
| Featured | checkbox | Whether shown on homepage |
| Display Order | number | Integer for manual sort |

Validation: `zod` schema, `react-hook-form` for field management.

On save:
- `POST /api/admin/projects` (create) or `PUT /api/admin/projects/[id]` (update)
- Zustand optimistic update on the list
- Toast notification: success / error

**Delete flow:**
- Confirmation modal: *"Are you sure you want to delete [Project Name]? This cannot be undone."*
- `DELETE /api/admin/projects/[id]`
- Optimistic removal from Zustand list

### 7.4 Insights CRUD

Identical pattern to Projects with these field differences:

| Field | Type | Notes |
|---|---|---|
| Title | text input | Required |
| Slug | text input | Auto-generated, editable |
| Category | text input | Free text or select from existing |
| Excerpt | textarea | Short summary; max 220 chars |
| Body | textarea | Markdown body; required |
| Cover Image | file upload | Same upload flow as projects |
| Status | radio | Published / Draft |
| Published At | date picker | Defaults to now on publish; editable |

**Draft → Publish flow:** Changing status from `draft` to `published` and saving sets `published_at` to `now()` if not already set.

### 7.5 Contact Submissions (Read-Only)

- Table: Name / Email / Organization / Date / Message preview
- Click row → expand full message inline
- No delete (append-only policy enforced at DB level)
- No reply functionality in v1 (admin uses their email client)

### 7.6 Settings

- Update admin display name
- Change password (via Supabase Auth `updateUser`)
- No multi-user management in v1

---

## 8. API Routes — Behavior Contract

All `/api/admin/*` routes must:
1. Verify Supabase session server-side using `SUPABASE_SERVICE_ROLE_KEY`
2. Return `401` if unauthenticated, `403` if role is not `admin`
3. Return consistent JSON shape: `{ data, error, message }`
4. Use Supabase server client (never expose service role key to browser)

**`POST /api/contact`**
- Public (no auth)
- Validate body with zod: `{ name, email, organization?, message }`
- Insert into `ntier.contact_submissions`
- Send Resend email to `RESEND_NOTIFY_EMAIL`:
  - Subject: `New contact from [name] — n-Tier`
  - Body: name, email, org, message, timestamp
- Return `200` on success, `422` on validation failure, `500` on server error

**`POST /api/upload`**
- Admin auth required
- Accepts `{ filename, contentType }` in body
- Returns a Supabase Storage signed upload URL
- Client uploads directly to storage using the signed URL

---

## 9. Design System — Tailwind Config

```js
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.js', './components/**/*.js'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAFAF8',   // Page background
          100: '#F5F3EF',  // Section alt background
          200: '#F0EDE8',  // CTA section background
          800: '#2C2B28',  // Primary text
          900: '#1A1917',  // Display headings
        },
        accent: {
          DEFAULT: '#1A3A5C', // Deep navy accent
          light: '#2E5F8A',
          muted: '#8BA5BE',
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],  // Display serif for headings
        sans: ['DM Sans', 'system-ui', 'sans-serif'],          // Body grotesque
        mono: ['JetBrains Mono', 'monospace'],                 // Code / slugs in admin
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      spacing: {
        section: '7rem',       // Vertical section padding
        'section-sm': '4rem',
      }
    },
  },
  plugins: [],
}
```

**Font loading:** Use `next/font/google` in `app/layout.js` — load `Cormorant_Garamond` (weights 400, 500, 600) and `DM_Sans` (weights 300, 400, 500). Apply CSS variables so Tailwind `font-display` and `font-sans` classes resolve correctly.

---

## 10. Zustand Stores

### `useUIStore.js`
```js
// Manages global UI state
{
  isNavOpen: false,
  setNavOpen: (val) => set({ isNavOpen: val }),
  toggleNav: () => set(state => ({ isNavOpen: !state.isNavOpen })),

  isAdminSidebarOpen: true,
  toggleAdminSidebar: () => ...,

  toast: null,          // { message, type: 'success'|'error' }
  showToast: (msg, type) => ...,
  clearToast: () => ...,
}
```

### `useDashboardStore.js`
```js
// Manages admin dashboard state
{
  // Projects
  projects: [],
  setProjects: (list) => ...,
  addProject: (project) => ...,
  updateProject: (id, patch) => ...,
  removeProject: (id) => ...,

  // Insights
  insights: [],
  setInsights: (list) => ...,
  addInsight: (insight) => ...,
  updateInsight: (id, patch) => ...,
  removeInsight: (id) => ...,

  // Filters (shared for both lists and public work grid)
  domainFilter: 'all',
  setDomainFilter: (domain) => ...,
  statusFilter: 'all',
  setStatusFilter: (status) => ...,
  searchQuery: '',
  setSearchQuery: (q) => ...,
}
```

---

## 11. Resend Email — Templates

Create a minimal HTML email template for admin contact notifications. Keep it text-first — no heavy HTML email frameworks needed.

```js
// lib/resend.js
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactNotification({ name, email, organization, message }) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: process.env.RESEND_NOTIFY_EMAIL,
    subject: `New contact from ${name} — n-Tier`,
    html: `
      <p><strong>From:</strong> ${name} (${email})</p>
      ${organization ? `<p><strong>Organization:</strong> ${organization}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br/>')}</p>
      <hr/>
      <p style="color:#999;font-size:12px;">Submitted via ntiertechnology.com contact form</p>
    `
  })
}
```

---

## 12. Performance & SEO Requirements

- All public pages must achieve **Lighthouse score ≥ 90** (performance, accessibility, SEO)
- Use Next.js `generateMetadata` on every public page:
  - title: `[Page Title] — n-Tier Technology Group`
  - description: pulled from page content or defaults
  - OG image: static branded card for now
- Images: always use `next/image` with explicit `width`, `height`, and `alt`
- No layout shift (CLS = 0): reserve space for images with aspect ratio wrappers
- ISR on project and insight detail pages: `revalidate: 60`
- Admin routes excluded from sitemap

---

## 13. Seed Data

Provide a `scripts/seed.js` file that populates Supabase with:
- 4 projects (one per active practice area: Careinformatics, SourceLab Health, Managed Computing, Agricultural Tech) — all `published`, 2 `featured`
- 3 insights posts — 2 `published`, 1 `draft`

Use the `SUPABASE_SERVICE_ROLE_KEY` directly in the seed script (not via API routes).

---

## 14. Deliverables Checklist

The build is complete when the following are verified:

- [ ] Public site renders on desktop and mobile (375px, 768px, 1280px, 1440px)
- [ ] All 6 public pages functional with real Supabase data
- [ ] Framer Motion animations fire on scroll with `prefers-reduced-motion` respected
- [ ] Admin login works via Supabase Auth
- [ ] `/admin/*` routes redirect to `/auth/login` when unauthenticated
- [ ] Projects: Create / Read / Edit / Delete fully functional
- [ ] Insights: Create / Read / Edit / Delete fully functional
- [ ] Draft/publish toggle works correctly; `published_at` set on first publish
- [ ] Cover image upload to Supabase Storage works for both Projects and Insights
- [ ] Contact form submits, saves to DB, and sends Resend notification email
- [ ] Contact submissions visible in admin (read-only)
- [ ] Zustand optimistic updates work on project and insight list pages
- [ ] Toast notifications appear on successful and failed CRUD operations
- [ ] Admin sidebar collapse works on mobile
- [ ] Lighthouse score ≥ 90 on homepage
- [ ] Seed script runs successfully against the `ntier` Supabase schema
- [ ] All env variables documented in `.env.local.example`
- [ ] No TypeScript — JavaScript only throughout

---

*End of Build Prompt — n-Tier Technology Group v1.0*

<!-- END:nextjs-agent-rules -->
