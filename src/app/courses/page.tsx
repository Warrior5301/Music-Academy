"use client";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import courseData from "@/data/music_courses.json";
import Image from "next/image";

/**
 * Courses page component
 * Displays all available music courses in an interactive 3D card layout
 * Uses client-side rendering for interactive card animations
 */
function page() {
  return (
    // Main container with dark background and top padding to account for navbar
    <div className="min-h-screen bg-black py-12 pt-36">
      {/* Page title showing total number of courses */}
      <h1 className="text-lg md:text-7xl text-center font-sans font-bold mb-8 text-white">
        All courses({courseData.courses.length})
      </h1>

      {/* Responsive grid layout for course cards */}
      <div className="flex flex-wrap justify-center">
        {courseData.courses.map((course)=>(
            // 3D card container with hover animations
            <CardContainer className="inter-var m-4" key={course.id}>
                <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
                    {/* Course title with 3D translation effect */}
                    <CardItem
                    translateZ="50"
                    className="text-xl font-bold text-neutral-600 dark:text-white"
                    >
                    {course.title}
                    </CardItem>

                    {/* Course description with subtle 3D effect */}
                    <CardItem
                    as="p"
                    translateZ="60"
                    className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
                    >
                    {course.description}
                    </CardItem>

                    {/* Course image with hover shadow effect */}
                    <CardItem translateZ="100" className="w-full mt-4">
                    <Image
                        src={course.image}
                        height="1000"
                        width="1000"
                        className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                        alt={course.title}
                    />
                    </CardItem>

                    {/* Action buttons at the bottom of the card */}
                    <div className="flex justify-between items-center mt-20">
                    {/* External link button (currently links to Twitter placeholder) */}
                    <CardItem
                        translateZ={20}
                        as="a"
                        href="https://twitter.com/mannupaaji"
                        target="__blank"
                        className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                    >
                        Try now →
                    </CardItem>

                    {/* Sign up button with contrasting colors */}
                    <CardItem
                        translateZ={20}
                        as="button"
                        className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
                    >
                        Sign up
                    </CardItem>
                    </div>
                </CardBody>
            </CardContainer>
        ))}
      </div>
    </div>
  );
}

export default page;
