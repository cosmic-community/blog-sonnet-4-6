# Blog CMS Platform

![App Preview](https://imgix.cosmicjs.com/e2d66af0-0c3c-11f1-b421-39cd4f423467-photo-1561070791-2526d30994b5-1771359106362.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, full-featured blog platform built with Next.js 16 and Cosmic CMS. Features category filtering, markdown post rendering, author profiles, and a clean editorial design.

## Features

- 📝 **Blog Post Listing** — Responsive grid of posts with featured images, excerpts, and author info
- 🏷️ **Category Pages** — Dedicated pages per category with descriptions and filtered post grids
- 👤 **Author Profiles** — Author bio pages with profile photos and linked posts
- 📖 **Full Post Detail** — Markdown-rendered post content with prose typography
- 🔍 **Category Filtering** — Homepage filter to browse posts by category
- 📱 **Responsive Design** — Fully mobile-friendly layout with accessible navigation

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6994c1b9b866d7fd0e80dd29&clone_repository=6994cc493a5beea5039ec19c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "A blog with posts, authors, and categories"

### Code Generation Prompt

> "Based on the content model I created for 'A blog with posts, authors, and categories', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **[Next.js 16](https://nextjs.org/)** — React framework with App Router
- **[Cosmic](https://www.cosmicjs.com/)** — Headless CMS for posts, authors, and categories
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS framework
- **[react-markdown](https://github.com/remarkjs/react-markdown)** — Markdown rendering for post content
- **[@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin)** — Beautiful prose styles for rendered markdown
- **TypeScript** — Full type safety throughout

## Getting Started

### Prerequisites
- Node.js 18+
- [Bun](https://bun.sh/) package manager
- A [Cosmic](https://www.cosmicjs.com/) account with the blog bucket

### Installation

```bash
git clone <your-repo-url>
cd blog-cms-platform
bun install
```

Set your environment variables:

```bash
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and category depth
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const response = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .depth(1)

// Fetch posts by category id
const response = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses three Cosmic object types:

| Type | Key Fields |
|------|-----------|
| `posts` | excerpt, content (markdown), featured_image, author (object), category (object), published_date |
| `authors` | bio, profile_photo, social_link |
| `categories` | description |

Posts link to Authors and Categories via Cosmic object metafields. The `depth(1)` parameter resolves these relationships automatically.

## Deployment Options

### Vercel (Recommended)
```bash
bun install -g vercel
vercel --prod
```
Add environment variables in the Vercel dashboard.

### Netlify
```bash
bun run build
```
Deploy the `.next` directory. Add environment variables in Netlify's site settings.

<!-- README_END -->