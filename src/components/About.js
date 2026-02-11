import React from "react";

export const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-blue-100 mb-4">
            About <span className="text-blue-600 dark:text-blue-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto"></div>
        </div>

        {/* Grid Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Experience Card */}
          <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400 mr-4">
                {/* Briefcase Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-briefcase"
                >
                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100">
                Experience
              </h3>
            </div>
            <p className="text-blue-700 dark:text-blue-300">
                 A passionate and detail-oriented Game Developer with hands-on experience in Unity and C#, focused on building core gameplay systems, analysing game mechanics, and contributing to collaborative, iterative development environments.
            </p>
          </div>

          {/* Education Card */}
          <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400 mr-4">
                {/* Graduation Cap Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-graduation-cap"
                >
                  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
                  <path d="M22 10v6"></path>
                  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100">
                Education
              </h3>
            </div>
            <div className="space-y-2 text-blue-700 dark:text-blue-300">
              <p className="font-medium">MS Computer Science</p>
                <p>
                    University of Hertfordshire, Hatfield, Hertfordshire, United Kingdom.
                </p>
              <p>Sept 2024 – Sept 2025</p>
            </div>
          </div>

          {/* Languages Card */}
          <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 shadow-md transition-transform duration-300 hover:-translate-y-2">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400 mr-4">
                {/* Languages Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-languages"
                >
                  <path d="m5 8 6 6"></path>
                  <path d="m4 14 6-6 2-3"></path>
                  <path d="M2 5h12"></path>
                  <path d="M7 2h1"></path>
                  <path d="m22 22-5-10-5 10"></path>
                  <path d="M14 18h6"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100">
                Languages
              </h3>
            </div>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>English (Fluent)</li>
              <li>Urdu (Fluent)</li>
              <li>Sindhi (Native)</li>
              <li>Hindi (Native)</li>
            </ul>
          </div>
        </div>

        {/* My Journey Section */}
        <div className="mt-16 bg-blue-50 dark:bg-blue-900 rounded-lg p-10 shadow-md">
          <h3 className="text-2xl font-semibold text-blue-900 dark:text-blue-100 mb-4">
            My Journey
          </h3>
          <p className="text-blue-700 dark:text-blue-300 leading-relaxed">
            My journey began after completing my Bachelor of Science in Computer Science from the National University of Computer and Emerging Sciences (FAST). With a strong interest in interactive systems and real-time applications, I chose to pursue game development, where creativity and technical problem-solving intersect.
          </p>
          <p className="text-blue-700 dark:text-blue-300 leading-relaxed mt-4">
            Through hands-on experience as a Game Developer Intern, I worked on recreating existing games, analysing core gameplay mechanics, and contributing to collaborative development efforts using Unity and C#. I gained practical exposure to the full development lifecycle, including gameplay implementation, asset analysis, market research, and supporting game testing prior to release. These experiences strengthened my understanding of how design decisions, performance, and player experience are tightly connected.
          </p>
          <p className="text-blue-700 dark:text-blue-300 leading-relaxed mt-4">
            I have worked closely with team members in collaborative environments, which helped me appreciate the importance of communication, iteration, and feedback in delivering engaging and polished games. My academic background in computer science, combined with practical game development experience, has allowed me to approach problems with both technical depth and creative thinking.
          </p>
          <p className="text-blue-700 dark:text-blue-300 leading-relaxed mt-4">
            I am passionate about continuously improving my skills in game development, exploring new mechanics, systems, and technologies, and contributing to meaningful and engaging interactive experiences. My journey so far has been both challenging and rewarding, and I am excited to grow further as a game developer in the industry.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
