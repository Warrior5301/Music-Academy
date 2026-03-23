# Music Academy

A modern, responsive website for a music academy built with Next.js, featuring beautiful UI components and smooth animations. This project showcases the transition from React.js to Next.js, utilizing Tailwind CSS for styling and Aceternity-inspired UI components for an enhanced user experience.

## 🚀 Features

- **Modern UI Design**: Sleek dark theme with animated components
- **Responsive Layout**: Optimized for all device sizes
- **Interactive Components**: Hover effects, 3D cards, and smooth animations
- **Course Management**: Display featured and all available music courses
- **Contact Form**: Simple contact functionality
- **SEO Optimized**: Built with Next.js for better performance and SEO
- **TypeScript Support**: Full TypeScript implementation for type safety

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **UI Components**: Custom Aceternity-inspired components
- **Font**: Geist Sans & Geist Mono
- **Icons**: Custom SVG icons and images

## 🔥 Project is Live...

- **Vercel-Link**: https://music-academy-q6ai-a09u15qrn-abhishek-vermas-projects-dcb24053.vercel.app/

## 📁 Project Structure

```
music-academy/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with navbar
│   │   ├── page.tsx           # Home page
│   │   ├── contact/           # Contact page
│   │   └── courses/           # Courses listing page
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # Aceternity UI components
│   │   ├── HeroSection.tsx   # Landing hero section
│   │   ├── FeaturedCourses.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── TestimonialCards.tsx
│   │   ├── UpcomingWebinars.tsx
│   │   ├── Instructors.tsx
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── data/                 # Static data
│   │   └── music_courses.json
│   └── lib/                  # Utility functions
├── public/                   # Static assets
│   └── courses/             # Course images
└── package.json
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd music-academy
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎵 Pages & Features

### Home Page (`/`)
- Hero section with animated background
- Featured courses showcase
- Why choose us section
- Student testimonials
- Upcoming webinars
- Instructor profiles
- Footer with links

### Courses Page (`/courses`)
- Complete list of all music courses
- 3D card animations
- Course details (title, description, instructor, price)
- Responsive grid layout

### Contact Page (`/contact`)
- Contact form with email and message fields
- Animated meteors background effect
- Form validation

## 🎨 UI Components

The project uses custom UI components inspired by Aceternity:

- **3D Cards**: Interactive cards with hover effects
- **Animated Tooltips**: Smooth tooltip animations
- **Background Gradients**: Dynamic gradient backgrounds
- **Infinite Moving Cards**: Continuous scrolling card animations
- **Meteors**: Animated particle effects
- **Moving Borders**: Animated border effects
- **Spotlight**: Dynamic lighting effects
- **Sticky Scroll Reveal**: Scroll-triggered animations
- **Wavy Background**: Animated wave patterns

## 📊 Data Structure

Course data is stored in `src/data/music_courses.json` with the following structure:

```json
{
  "courses": [
    {
      "id": number,
      "title": string,
      "slug": string,
      "description": string,
      "price": number,
      "instructor": string,
      "isFeatured": boolean,
      "image": string
    }
  ]
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👨‍💻 Author

**Abhishek Verma**

---

*Built with ❤️ using Next.js and Tailwind CSS*
