export const GENERAL_INFO = {
    email: 'manivenu16@gmail.com',
    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Raghavendra Rahul, I have shared my GitHub link.',
    oldPortfolio: '',
    upworkProfile: '',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/raghav-ctrl' },
    { name: 'linkedin', url: 'https://in.linkedin.com/in/raghavendra-rahul-1b3b40283' },
    { name: 'credly', url: 'https://www.credly.com/users/thagarampudi-raghavendra-rahul' },
];

export const MY_STACK = {
    cloud: [
        { name: 'AWS Cloud', icon: '/logo/aws.png' },
    ],
    database: [
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'MongoDB', icon: '/logo/mongodb.svg' },
    ],
    frontend: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'React JS', icon: '/logo/react.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
        { name: 'Framer Motion', icon: '/logo/framer-motion.png' },
        { name: 'Bootstrap', icon: '/logo/bootstrap.svg' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
    ],
    tools: [
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'GitHub', icon: '/logo/github.png' },
        { name: 'Docker', icon: '/logo/docker.svg' },
    ],
};

export const PROJECTS = [
    {
        title: 'LedgerMatch AI',
        slug: 'ledgermatch-ai',
        year: 2026,
        subtitle: 'Financial reconciliation and anomaly screening for audit teams',
        description:
            'LedgerMatch AI connects purchase orders, goods receipts, invoices and payments to find billing and payment exceptions, and helps reviewers investigate and record decisions.',
        roleTitle: 'Key features',
        role: `<p>Designed and built a full-stack financial reconciliation and anomaly screening application for audit teams.</p>
            <ul>
                <li>Five SQL-based controls for duplicate invoice numbers, quantity and price mismatches, excess payments and early payments</li>
                <li>Isolation Forest, written in pure Python, to rank unusual invoices</li>
                <li>CSV/XLSX import, evidence views, audit workflow and report export</li>
                <li>Login with admin and auditor roles</li>
                <li>Procurement process analysis on BPI Challenge 2019 data (local version)</li>
            </ul>`,
        results:
            'Results on synthetic data: the rules detected all 100 planted control failures with no false positives. The ML model reached 70% precision and 30% recall on a test split.',
        techStack: [
            'Python',
            'FastAPI',
            'SQLite',
            'Next.js',
            'React',
            'TypeScript',
            'Render',
        ],
        liveUrl: 'https://ledgermatch-ai-demo.onrender.com/',
        sourceCode: 'https://github.com/raghav-ctrl/LedgerMatch-AI',
        demoLoginNote:
            'Demo login available on request. The demo may take a moment to wake up.',
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
    {
        title: 'MarginLab',
        slug: 'marginlab',
        year: 2026,
        subtitle: 'Profit, pricing and risk analysis for AI-assisted IT services',
        description:
            "MarginLab helps estimate how AI assistance affects a project's costs, profit and pricing across different contract types.",
        roleTitle: 'Key features',
        role: `<p>Local-first financial decision-support terminal for estimating AI-assisted IT services economics.</p>
            <ul>
                <li>Cost and profit calculator with a step-by-step breakdown</li>
                <li>Comparison of time and materials, fixed price and per accepted outcome contracts</li>
                <li>Stress test with 2,000 simulated scenarios and risk-adjusted price quotes</li>
                <li>Pull request data import from public GitHub repositories</li>
                <li>Saved scenarios with comparison and export</li>
                <li>Light and dark themes with workspace search</li>
            </ul>`,
        techStack: [
            'Python (standard library)',
            'SQLite',
            'JavaScript',
            'CSS',
            'SVG',
        ],
        liveUrl: '',
        sourceCode: '',
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
    {
        title: 'AI-Powered Resume Screener',
        slug: 'ai-resume-screener',
        year: 2025,
        description: 'Serverless event-driven pipeline that auto-extracts structured data from resumes and applies NLP keyword-matching for automated candidate ranking. REST API endpoints for frontend integration.',
        role: 'Designed secure data handling via IAM/S3 policies and published as a Scopus-indexed research project.',
        techStack: ['Python', 'AWS Lambda', 'S3', 'API Gateway', 'NLP'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
    {
        title: 'Smart Waste Segregator',
        slug: 'smart-waste-segregator',
        year: 2024,
        description: 'IoT device using computer vision and sensor arrays to classify waste into 4 categories (Wet, Dry, Metal, Plastic) via servo motors and rotary components.',
        role: 'Developed computer vision model, integrated hardware components, and authored a Scopus-indexed paper.',
        techStack: ['Computer Vision', 'Arduino', 'Sensors', 'Embedded C'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
    {
        title: 'Portable Smart Water Cooler v1 & v2',
        slug: 'smart-water-cooler',
        year: 2024,
        description: 'Thermoelectric cooler using Arduino Uno, Peltier Modules, and DC fans. Version 2 includes PWM-based adaptive temperature control to automatically cool or heat based on ambient temperature.',
        role: 'Built hardware, configured embedded C logic, and optimized thermal efficiency.',
        techStack: ['Arduino Uno', 'Peltier Module', 'PWM', 'Embedded C'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
    {
        title: 'My Wardrobe',
        slug: 'my-wardrobe',
        year: 2024,
        description: 'A personal fashion catalogue website showcasing curated clothing pieces—with individual brand reviews, styling notes, and direct affiliate purchase links for monetization.',
        role: 'Combined frontend web development with real-world affiliate marketing, generating passive income.',
        techStack: ['React', 'HTML/CSS', 'Affiliate API', 'Canva'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
    {
        title: 'Jai Sree Events — Design Website',
        slug: 'jai-sree-events',
        year: 2024,
        description: 'A real enterprise website for a local event business. Features transparent pricing and gallery modules that reduced prospect decision-making time by 25%.',
        role: 'Developed UI/UX, integrated affiliate links, and increased client inquiries by 20%+. Built using React.',
        techStack: ['React', 'CSS', 'Canva', 'Vercel', 'Affiliate Integration'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Graduate Apprentice Trainee — Telecommunication & Instrumentation',
        company: 'RINL (Vizag Steel), Visakhapatnam',
        duration: 'Mar 2026 - Present',
    },
    {
        title: 'Business Operations Intern',
        company: 'Confidential Organisation',
        duration: 'Aug 2025 - Dec 2025',
    },
    {
        title: 'AI & Cloud Virtual Intern',
        company: 'Edunet Foundation / IBM SkillsBuild',
        duration: 'Jul 2025 - Aug 2025',
    },
    {
        title: 'Data Engineering Virtual Intern',
        company: 'AWS Academy / EduSkills',
        duration: 'Jan 2025 - Mar 2025',
    },
    {
        title: 'Cloud Practitioner — AWS re/START',
        company: 'TECH Mahindra Smart Academy',
        duration: 'Jan 2025 - Apr 2025',
    },
    {
        title: 'Front-End Developer Intern',
        company: 'Lead Hector',
        duration: 'Apr 2024 - May 2024',
    },
    {
        title: 'Software Development Intern',
        company: 'Vincense Software Solutions',
        duration: 'May 2023',
    },
    {
        title: 'Independent Trader & Portfolio Advisor',
        company: 'Self-directed',
        duration: '2022 - Present',
    },
    {
        title: 'Graphic Designer & Visual Content Creator',
        company: 'Freelance / Internship',
        duration: '2021 - Present',
    },
];

export const MY_EDUCATION = [
    {
        degree: 'B.Tech — Electronics and Computer Engineering',
        institution: 'Vignan Institute of Information Technology, Visakhapatnam',
        location: 'Visakhapatnam',
        duration: 'Dec 2021 - May 2025',
        grade: 'GPA: 8.5 / 10',
    },
    {
        degree: 'Intermediate (MPC) — Class XII',
        institution: 'Sri Chaitanya Bharathi Bhavan',
        location: 'Visakhapatnam',
        duration: '2019 - 2021',
        grade: '75%',
    },
    {
        degree: 'Secondary School — Class X',
        institution: 'Pollock\'s Lotus School',
        location: 'Visakhapatnam',
        duration: 'Passed 2019',
        grade: 'CGPA: 8.5',
    },
];

export const MY_CERTIFICATIONS = [
    { name: 'AWS re/START Graduate', issuer: 'Amazon Web Services', year: 'Apr 2025' },
    { name: 'Certificate in AWS re/START', issuer: 'TECH Mahindra Smart Academy', year: 'May 2025' },
    { name: 'AWS Academy Graduate — Data Engineering', issuer: 'AWS Academy', year: 'Aug 2025' },
    { name: 'AWS Academy Graduate — Cloud Foundations', issuer: 'AWS Academy', year: 'Aug 2025' },
    { name: 'Getting Started with Artificial Intelligence', issuer: 'IBM SkillsBuild', year: 'Jul 2025' },
    { name: 'Journey to Cloud: Envisioning Your Solution', issuer: 'IBM SkillsBuild', year: 'Jul 2025' },
    { name: 'Project Management Fundamentals', issuer: 'IBM SkillsBuild / IPMA', year: 'Aug 2025' },
    { name: 'Web Development Fundamentals', issuer: 'IBM SkillsBuild', year: 'Nov 2025' },
    { name: 'NoSQL Database Essentials', issuer: 'IBM / edX', year: '2024' },
    { name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: 'Jul 2024' },
    { name: 'NPTEL Software Engineering', issuer: 'NPTEL / IIT', year: 'Oct 2024' },
    { name: 'MATLAB Onramp', issuer: 'MathWorks', year: 'Jun 2023' },
];
