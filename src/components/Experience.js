import React from "react";

const experiences = [
    {
        title: "Game Developer Intern",
        company: "Airidev, Karachi, Pakistan",
        period: "November 2023 – April 2024",
        responsibilities: [
            "Collaborated with development teams to design and implement games using Unity and C#.",
            "Recreated pre-existing games by analyzing mechanics, assets, and gameplay flow.",
            "Conducted market research to evaluate trends and player expectations within the gaming industry.",
            "Analyzed game assets and identified client-relevant mechanics to improve engagement.",
            "Performed game testing and assisted in pre-launch support by overloading and stress-testing builds.",
            "Worked closely with senior developers to refine gameplay logic and resolve technical issues.",
        ],
    },
    {
        title: "Tesco Colleague",
        company: "Tesco Superstore, Cheshunt, United Kingdom",
        period: "2024 – Present",
        responsibilities: [
            "Provided friendly and efficient customer service during high-traffic store hours.",
            "Maintained stock levels, shelf organization, and product rotation to company standards.",
            "Operated in-store systems and handled customer queries professionally.",
            "Ensured a clean, safe, and well-organized working environment.",
            "Developed strong time-management and communication skills while balancing academic commitments.",
        ],
    },
    {
        title: "Freelance Writer",
        company: "Fiverr (Remote)",
        period: "March 2023 – August 2023",
        responsibilities: [
            "Produced high-quality written content including reports and article summaries.",
            "Conducted research to support accurate and well-structured deliverables.",
            "Communicated with clients to understand requirements and meet deadlines effectively.",
            "Improved written communication, attention to detail, and independent work discipline.",
        ],
    },
];

export default function ProfessionalExperience() {
    return (
        <section
            id="experience"
            className="scroll-mt-24 max-w-7xl mx-auto p-8 bg-white dark:bg-gray-900 rounded-md shadow-md my-12"
        >
            <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white border-b border-gray-300 dark:border-gray-700 pb-3">
                Professional Experience
            </h2>

            <div className="relative pl-10 before:absolute before:top-0 before:left-4 before:h-full before:w-1 before:bg-blue-800 dark:before:bg-blue-900 before:rounded-full">
                {experiences.map(({ title, company, period, responsibilities }, idx) => (
                    <article
                        key={idx}
                        className="mb-12 relative group hover:bg-blue-50 dark:hover:bg-blue-900 p-6 rounded-md transition"
                    >
                        {/* Timeline Dot */}
                        <span className="absolute left-0 top-8 h-4 w-4 bg-blue-800 dark:bg-blue-900 rounded-full border-2 border-white dark:border-gray-900"></span>

                        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                            <h3 className="text-2xl font-semibold text-blue-800 dark:text-blue-400">
                                {title}
                            </h3>
                            <div className="mt-1 sm:mt-0 flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4">
                                <span className="text-blue-700 dark:text-blue-300 font-bold italic">
                                    {company}
                                </span>
                                <time className="text-gray-500 dark:text-gray-400 text-sm">
                                    {period}
                                </time>
                            </div>
                        </header>

                        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                            {responsibilities.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
