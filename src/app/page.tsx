import { main } from "motion/react-client";
import HeroSection from "@/components/HeroSection";
import FeaturedCourses from "@/components/FeaturedCourses";
import WhyChooseUs from "@/components/WhyChooseUs";
import MusicSchoolTestimonials from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";

/**
 * Home page component for the Music Academy website
 * This is the main landing page that displays all major sections
 * Uses a dark theme with grid background pattern
 */
export default function Home() {
  return (
    // Main container with dark background and subtle grid pattern
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      {/* Hero section - main landing area with call-to-action */}
      <HeroSection></HeroSection>

      {/* Featured courses section - highlights popular courses */}
      <FeaturedCourses></FeaturedCourses>

      {/* Why choose us section - explains benefits of the academy */}
      <WhyChooseUs></WhyChooseUs>

      {/* Testimonials from students */}
      <MusicSchoolTestimonials ></MusicSchoolTestimonials>

      {/* Upcoming webinars and events */}
      <UpcomingWebinars></UpcomingWebinars>

      {/* Instructor profiles and information */}
      <Instructors></Instructors>

      {/* Footer with links and contact information */}
      <Footer></Footer>
    </main>
  );
}
