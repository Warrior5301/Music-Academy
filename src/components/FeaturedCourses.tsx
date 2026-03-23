"use client"

import courseData from "../data/music_courses.json";
import Link from "next/link";
import { BackgroundGradient } from "./ui/background-gradient";

// TypeScript interface for course data structure
interface Course{
    id:number,
    title: string,
    slug: string,
    description: string,
    price:number,
    instructor:string,
    isFeatured:boolean,
}

/**
 * FeaturedCourses component
 * Displays a selection of featured music courses in a grid layout
 * Uses background gradient cards for visual appeal
 */
function FeaturedCourses() {
    // Filter courses to show only featured ones
    const featuredCourses = courseData.courses.filter((course:Course)=> course.isFeatured)

  return (
    // Section container with dark background
    <div className="py-12 bg-gray-900">
      {/* Section header */}
      <div>
        <div className="text-center">
          {/* Section label */}
          <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
            FEATURED COURSES
          </h2>
          {/* Section title */}
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Learn With the Best
          </p>
        </div>
      </div>

      {/* Courses grid container */}
      <div className="mt-10 ">
        {/* Responsive grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {featuredCourses.map((course:Course)=>(
                // Individual course card wrapper
                <div key={course.id} className="flex justify-center">
                    {/* Background gradient card component */}
                    <BackgroundGradient className="rounded-[22px] max-w-md p-4 sm:p-10 bg-white dark:bg-zinc-900">
                        {/* Course content */}
                        <div className="p-4 sm:p-6 flex flex-col items-center text-center grow">
                            {/* Course title */}
                            <p className="text-lg sm:text-xl text-white mt-4 mb-2 dark:text-netural-200">{course.title}</p>
                            {/* Course description */}
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 grow">{course.description}</p>
                            {/* Link to detailed course page */}
                            <Link href={`/courses/${course.slug}`}>Learn More</Link>
                        </div>
                    </BackgroundGradient>
                </div>
            ))}
        </div>
      </div>

      {/* Call-to-action button to view all courses */}
      <div className="mt-20 text-center">
        <Link
          className="px-4 py-2 text-black rounded border border-neutral-600 text-netural-700 bg-white hover:bg-gray-100 transition duration-200"
          href={"/courses"}
        >
          View All Courses
        </Link>
      </div>
    </div>
  );
}

export default FeaturedCourses;
