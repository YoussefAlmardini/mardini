# ⚡ Quick Start

Get your portfolio running in 3 minutes!

## 1️⃣ Create Sanity Project

Go to https://www.sanity.io/
- Click "Sign up" (use Google for fastest setup)
- Click "Create new project"
- Name it: "Mardini Portfolio"
- Copy your **Project ID** (looks like: `abc12xyz`)

## 2️⃣ Add Project ID

Open `.env.local` and paste your Project ID:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc12xyz
NEXT_PUBLIC_SANITY_DATASET=production
```

## 3️⃣ Start Development

Open 2 terminals:

**Terminal 1: Next.js**
```bash
npm run dev
```
Open: http://localhost:3000

**Terminal 2: Sanity Studio**
```bash
npm run sanity
```
Open: http://localhost:3333

## 4️⃣ Add Content

In Sanity Studio (http://localhost:3333):

1. Click "Profile" → Add your name, role, bio
2. Click "Blog Post" → Write your first post
3. Click "Tech Skill" → Add your skills
4. Click "Creative Project" → Add your work

## 5️⃣ Upload Your Image

1. In Sanity Studio, go to "Profile"
2. Click "Hero Image" → Upload your AI-generated image
3. Save!

## 🎉 Done!

Your portfolio is live at http://localhost:3000

---

**Pro Tip:** You can also access Sanity Studio within your app at:
http://localhost:3000/studio

---

Need help? Check **SETUP.md** or **README.md**

