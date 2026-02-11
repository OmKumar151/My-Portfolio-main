import { BookCheck, Workflow } from "lucide-react";

export const Certificates = () => (
    <section
        id="certificates"
        className="py-20 bg-gradient-to-b from-blue-50 to-white dark:from-blue-950 dark:to-gray-900 transition-colors duration-300"
        data-aos="fade-up"
    >
        <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-blue-900 dark:text-blue-100 mb-12">
                Certificates
            </h2>

            <div className="grid gap-8 md:grid-cols-2">

                {/* Unity 3D Essential Training */}
                <div className="flex items-start gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full text-blue-700 dark:text-blue-300">
                        <BookCheck size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-2">
                            Unity 3D 2021 Essential Training
                        </h3>
                        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 text-sm space-y-1">
                            <li>Completed LinkedIn Learning course focused on Unity fundamentals.</li>
                            <li>Covered game object management, scenes, assets, and basic scripting concepts.</li>
                            <li>Built a strong foundation in Unity-based workflows.</li>
                        </ul>
                        <span className="inline-block mt-4 px-3 py-1 text-xs bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-blue-100 rounded-full">
                            Unity / Game Development
                        </span>
                    </div>
                </div>

                {/* Game Development with Unity */}
                <div className="flex items-start gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full text-blue-700 dark:text-blue-300">
                        <Workflow size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-2">
                            Game Development with Unity
                        </h3>
                        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 text-sm space-y-1">
                            <li>Completed professional training at 10Pearls University.</li>
                            <li>Worked on gameplay mechanics and asset integration.</li>
                            <li>Demonstrated strong practical Unity development skills.</li>
                        </ul>
                        <span className="inline-block mt-4 px-3 py-1 text-xs bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-blue-100 rounded-full">
                            Unity / Practical Training
                        </span>
                    </div>
                </div>

                {/* 2D Game Design and Development */}
                <div className="flex items-start gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full text-blue-700 dark:text-blue-300">
                        <BookCheck size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-2">
                            2D Game Design and Development – Essential Training
                        </h3>
                        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 text-sm space-y-1">
                            <li>Completed LinkedIn Learning certification.</li>
                            <li>Learned core 2D game design concepts and development workflows.</li>
                            <li>Focused on mechanics, structure, and player experience.</li>
                        </ul>
                        <span className="inline-block mt-4 px-3 py-1 text-xs bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-blue-100 rounded-full">
                            2D Game Design
                        </span>
                    </div>
                </div>

                {/* Learning Unity 2D Sprites */}
                <div className="flex items-start gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full text-blue-700 dark:text-blue-300">
                        <Workflow size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-2">
                            Learning Unity 2D Sprites
                        </h3>
                        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 text-sm space-y-1">
                            <li>Completed LinkedIn Learning course.</li>
                            <li>Worked with 2D sprites, animations, and asset pipelines.</li>
                            <li>Improved understanding of Unity’s 2D rendering system.</li>
                        </ul>
                        <span className="inline-block mt-4 px-3 py-1 text-xs bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-blue-100 rounded-full">
                            Unity / 2D Development
                        </span>
                    </div>
                </div>

                {/* Introduction to C# with Unity */}
                <div className="flex items-start gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all md:col-span-2">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full text-blue-700 dark:text-blue-300">
                        <BookCheck size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-2">
                            Introduction to C# with Unity
                        </h3>
                        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 text-sm space-y-1">
                            <li>Completed foundational C# course for Unity development.</li>
                            <li>Learned scripting basics, variables, methods, and logic.</li>
                            <li>Strengthened programming fundamentals for game development.</li>
                        </ul>
                        <span className="inline-block mt-4 px-3 py-1 text-xs bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-blue-100 rounded-full">
                            C# / Unity Scripting
                        </span>
                    </div>
                </div>

            </div>
        </div>
    </section>
);
