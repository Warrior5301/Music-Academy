"use client"
import { Meteors } from "@/components/ui/meteors"
import React, { FormEvent, useState } from 'react';

/**
 * Contact page component
 * Provides a contact form for users to reach out to the music academy
 * Features animated meteors background and form validation
 */
function page() {
  // State for form inputs
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Handle form submission
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Submitted:', { email, message });
    // TODO: Implement actual form submission logic (API call, email service, etc.)
  };

  return (
    // Main container with dark background and meteors animation
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 pt-36 relative flex flex-col justify-center items-center">
      {/* Page title with large typography */}
      <h2 className="mt-[10rem] text-lg md:text-7xl max-w-3xl text-center font-sans font-bold mb-8 text-white">Contact Us</h2>

      {/* Subtitle explaining the purpose */}
      <p className="text-xl md:text-2xl text-center font-sans max-w-6xl font-bold mb-8 text-gray-300">We're here to help with any questions about our courses, programs, or events. Reach out and let us know how we can assist you in your musical journey</p>

      {/* Contact form with controlled inputs */}
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Email input field */}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-4 bg-neutral-950 placeholder:text-neutral-700"
            required
          />

          {/* Message textarea */}
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message"
            className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-4 bg-neutral-950 placeholder:text-neutral-700"
            rows={5}
            required
          ></textarea>

          {/* Submit button with hover effects */}
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-teal-500 text-white font-medium hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            Send Message
          </button>
        </form>

      {/* Animated meteors background effect */}
      <Meteors number={40} />
    </div>
  )
}

export default page