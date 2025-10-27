## Next.js Boiler Blog

![](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)

**Next.js Boiler Blog** is starter template built with Next.js, TypeScript, Tailwind CSS, MDX, and Velite. It’s designed to help you quickly set up your own blog or content site without extra setup or complexity.

## Folder Structure

```bash
├── app/
│   ├── (app)/                      # Main route group
│   │   ├── blog/                   # Post blog
│   │   │  └── [...slug]/           # Dynamic route for each post
│   │   │       └── page.tsx
│   │   ├── layout.tsx              # Layout for (app)
│   │   └── page.tsx                # Home page
│   │
│   └── layout.tsx                  # Root layout
│
├── components/                     # Reusable UI components
├── content/                        # Source content managed by Velite
│   └── blog/                       # Markdown/MDX posts
├── lib/                            # Utilities and helper functions
├── public/                         # Static assets (images, favicon, etc.)
│   └── favicon.ico
├── styles/                         # Global styles
│   └── globals.css
└── velite.config.ts                # Velite schema & config
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/leovin98/nextjs-boiler-blog.git
cd nextjs-boiler-blog
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the project.
