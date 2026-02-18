# Mardini Portfolio

A creative portfolio website built with Next.js, TypeScript, Tailwind CSS, and Sanity CMS. Features a dark-green gaming aesthetic with Orbitron and Rajdhani fonts.

## 🚀 Features

- **Home Page**: Hero section with AI-generated profile image and introduction
- **Blog**: Write and edit blog posts with rich text content
- **Tech Stack**: Showcase your technical skills and proficiency levels
- **Creative Projects**: Display your hobbies, art, and creative work
- **Dark-Green Gaming Theme**: Custom color palette with gaming-inspired typography
- **Sanity CMS**: Easy content management with visual editor

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Sanity
- **Fonts**: Orbitron (headings), Rajdhani (body)

## 📦 Installation

1. Install dependencies:

```bash
npm install
```

2. Set up Sanity:

You need to create a Sanity project first:
- Go to [sanity.io](https://www.sanity.io/) and create a free account
- Create a new project in the Sanity dashboard
- Copy your Project ID

3. Configure environment variables:

Update `.env.local` with your Sanity project details:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
```

## 🏃 Running the Project

### Development Mode

Run the Next.js development server:

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Run Sanity Studio

To edit content, run the Sanity Studio:

```bash
npm run sanity
```

The Sanity Studio will be available at [http://localhost:3333](http://localhost:3333)

## 📝 Content Management

### Adding Content via Sanity Studio

1. Start Sanity Studio: `npm run sanity`
2. Log in with your Sanity account
3. Add content:
   - **Profile**: Add your name, role, bio, hero image, and social links
   - **Blog Posts**: Create blog posts with title, content, images, and tags
   - **Tech Skills**: Add your technical skills with categories and proficiency levels
   - **Creative Projects**: Showcase your hobbies and creative work

### Content Types

#### Profile
- Name, role, bio
- Hero image (upload your AI-generated image here)
- Social links (GitHub, LinkedIn, Email)

#### Blog Post
- Title, slug, excerpt
- Cover image
- Rich text content with images
- Tags, publish date

#### Tech Skill
- Name, category (frontend/backend/database/devops/tools/languages)
- Proficiency level (beginner/intermediate/advanced/expert)
- Icon/logo
- Description

#### Creative Project
- Title, description
- Category (digital-art/photography/music/design/gaming/other)
- Multiple images
- External link

## 🎨 Customization

### Colors

The color scheme is defined in `app/globals.css`:
- Background: `#0a0f0a` (dark green-black)
- Primary: `#00ff41` (bright green)
- Accent: `#39ff14` (neon green)

### Fonts

Gaming-inspired fonts:
- **Orbitron**: Used for headings
- **Rajdhani**: Used for body text

## 📁 Project Structure

```
mardini/
├── app/                    # Next.js pages
│   ├── blog/              # Blog pages
│   ├── tech/              # Tech skills page
│   ├── creative/          # Creative projects page
│   └── page.tsx           # Home page
├── components/            # React components
│   └── Navigation.tsx     # Navigation bar
├── lib/                   # Utilities
│   └── sanity.ts          # Sanity client
└── sanity/                # Sanity CMS
    ├── schemas/           # Content schemas
    └── sanity.config.ts   # Sanity config
```

## 🚢 Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

---

Built with ❤️ using Next.js and Sanity

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
