import React from 'react';
import { FaGamepad, FaTools, FaCode } from 'react-icons/fa';

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-white dark:bg-[#0a2540]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        My <span className="text-blue-700 dark:text-blue-400">Skills</span>
                    </h2>
                    <div className="w-20 h-1 bg-blue-700 dark:bg-blue-400 mx-auto"></div>
                </div>

                {/* Skills Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Game Development */}
                    <div className="bg-[#f1f5f9] dark:bg-[#112d4e] rounded-lg shadow-md p-6 hover:-translate-y-2 transition duration-300">
                        <div className="flex items-center mb-6">
                            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 mr-4">
                                <FaGamepad className="text-xl" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Game Development
                            </h3>
                        </div>
                        <div className="space-y-3 text-gray-700 dark:text-gray-300">
                            <p>Unity Game Development</p>
                            <p>C# Scripting & Game Logic</p>
                            <p>Recreation of Existing Games</p>
                            <p>Game Mechanics Analysis</p>
                            <p>Game Testing & Pre-Launch Support</p>
                            <p>Market Research for Games</p>
                        </div>
                    </div>

                    {/* Software & Tools */}
                    <div className="bg-[#f1f5f9] dark:bg-[#112d4e] rounded-lg shadow-md p-6 hover:-translate-y-2 transition duration-300">
                        <div className="flex items-center mb-6">
                            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 mr-4">
                                <FaTools className="text-xl" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Software & Tools
                            </h3>
                        </div>
                        <div className="space-y-3 text-gray-700 dark:text-gray-300">
                            <p>Python Programming</p>
                            <p>SQL & Database Fundamentals</p>
                            <p>Version Control & Team Collaboration</p>
                            <p>MS Office & Technical Documentation</p>
                            <p>Project Coordination</p>
                        </div>
                    </div>

                    {/* Technical Skills */}
                    <div className="bg-[#f1f5f9] dark:bg-[#112d4e] rounded-lg shadow-md p-6 hover:-translate-y-2 transition duration-300">
                        <div className="flex items-center mb-6">
                            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 mr-4">
                                <FaCode className="text-xl" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Technical
                            </h3>
                        </div>
                        <div className="space-y-3 text-gray-700 dark:text-gray-300">
                            <p>HTML & CSS</p>
                            <p>Basic React</p>
                            <p>Figma (UI Design Basics)</p>
                            <p>Flutter (Basic)</p>
                            <p>IT Support & Troubleshooting</p>
                        </div>
                    </div>

                </div>

                {/* Professional Approach */}
                <div className="mt-20 bg-gradient-to-r from-blue-800 to-blue-900 text-white rounded-lg p-8 shadow-md">
                    <h3 className="text-3xl font-semibold mb-4">
                        My Professional Approach
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-2xl font-medium mb-3">
                                Development Mindset
                            </h4>
                            <p className="text-white/90 leading-relaxed">
                                I focus on building reliable, maintainable, and user-focused software.
                                My experience in game development has strengthened my problem-solving,
                                logical thinking, and attention to detail.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-2xl font-medium mb-3">
                                Team Collaboration
                            </h4>
                            <p className="text-white/90 leading-relaxed">
                                I work effectively in collaborative environments, balancing academic
                                responsibilities with professional commitments while communicating
                                clearly across technical and non-technical teams.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;
