# PrintForge

A modern platform for discovering and sharing 3D printing models. Browse a curated library of community-created STL files across categories like Art, Fashion, Tools, Miniatures, and more.

## Screenshots
<img width="1710" height="984" alt="Screenshot 2026-02-24 at 8 09 54 PM" src="https://github.com/user-attachments/assets/ec7fb104-b2cd-4088-b515-2713891103d1" />

<img width="1710" height="984" alt="Screenshot 2026-02-24 at 8 10 02 PM" src="https://github.com/user-attachments/assets/138344db-1047-4dee-a065-2c7b8764a23c" />


## Features

- Browse 3D models across multiple categories
- Search models by name or description
- View detailed model pages with likes, category, and date added
- Responsive layout with a sticky category sidebar
- Active category tracking when navigating between models and categories

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **React Icons**

## Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/your-username/printforge.git
cd printforge
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── components/        # Reusable UI components (Navbar, ModelCard, etc.)
├── lib/               # Data fetching utilities (models, categories)
├── data/              # JSON data for models and categories
├── types/             # Shared TypeScript types
├── 3d-models/         # Models listing, category, and detail pages
├── about/             # About page
└── globals.css        # Global styles and Tailwind theme
```

## License

MIT
