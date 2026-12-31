// Everything the site says about Mohit lives here. Edit this file to update the page.
export const profile = {
  name: "Mohit Kumar",
  role: "Software Developer",
  email: "mohitsingla.site@gmail.com",
  whatsapp: "https://wa.me/919463058291",
  github: "https://github.com/mohitsingla898",
  linkedin: "https://www.linkedin.com/in/mohit-singla-3ab9ab265/",
  resume: "/Mohit_Kumar_Resume.pdf",
  location: "Mohali, Punjab",
  intro:
    "I build web applications with React.js, Node.js and Python. Currently a MERN Stack Intern at Bexo.ai in Mohali.",
  about: [
    "I'm a Computer Science Engineering graduate who enjoys taking an idea from a simple interface to a working API and database.",
    "I pick up new tools quickly and like solving practical problems. Away from code, I'm usually playing video games.",
  ],
};

// The hero cycles through these. `shape` picks the particle figure, see src/three/shapes.js.
export const stages = [
  { shape: "atom", word: "React interfaces", label: "Frontend", detail: "React.js, HTML, CSS" },
  { shape: "database", word: "Node.js APIs", label: "Backend", detail: "Node.js, Express.js, MongoDB" },
  { shape: "python", word: "Python web apps", label: "Python", detail: "Django, Flask" },
  { shape: "globe", word: "apps that go live", label: "Hosting", detail: "Vercel, Render" },
];

export const projects = [
  {
    name: "Outlease",
    kind: "Rental marketplace",
    text: "A marketplace for renting things from people nearby, from cameras and power tools to bicycles.",
    points: [
      "Shows only items within 10 km",
      "Payments through Stripe",
      "Real-time chat between renter and owner",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    tint: "#0f766e",
    image: "/projects/outlease.webp",
    alt: "Outlease home page with a search bar and photos of a camera, a drill, a tent and a bicycle",
    link: { label: "Visit Outlease", href: "https://outlease-mriu.vercel.app/" },
  },
  {
    name: "Ondrilla",
    kind: "Local marketplace",
    text: "A place to deal with people in your own city, for everything from books to a room.",
    points: [
      "Buy, sell, rent and exchange",
      "Find a PG or a tiffin service nearby",
      "On the web and on Android",
    ],
    stack: ["Web", "Android"],
    tint: "#5546e0",
    image: "/projects/ondrilla.webp",
    alt: "Ondrilla home page with category icons and a banner that says buy, sell and rent things near you",
    link: { label: "Visit Ondrilla", href: "https://www.ondrilla.in/" },
  },
  {
    name: "ShopEase",
    kind: "Online store",
    text: "A full online store, from browsing by category to paying and following the order.",
    points: ["Cart that respects the stock left", "Razorpay with signed webhooks", "Order tracking"],
    stack: ["Python", "Django", "Razorpay"],
    tint: "#1e3a8a",
    image: "/projects/shopease.webp",
    alt: "ShopEase home page with a large banner that says discover more, shop better",
    link: { label: "Read the code", href: "https://github.com/mohitsingla898/ShopEase" },
  },
  {
    name: "Job Portal",
    kind: "Job board",
    text: "A job board where people post openings, search through them and apply.",
    points: [
      "Post, edit and search jobs",
      "One application per person per job",
      "Only the person who posted can edit",
    ],
    stack: ["Python", "Django", "PostgreSQL"],
    tint: "#2563eb",
    image: "/projects/jobportal.webp",
    alt: "Job portal home page with a job search bar above a list of openings",
    link: { label: "Read the code", href: "https://github.com/mohitsingla898/Django-Job-Portal" },
  },
  {
    name: "Kundli Prediction System",
    kind: "Astrology app",
    text: "Enter a birth date, time and place to get a kundli with a written reading.",
    points: [
      "Planet positions from Swiss Ephemeris",
      "Draws the kundli chart",
      "Writes a reading from the chart",
    ],
    stack: ["Python", "Flask", "Swiss Ephemeris"],
    tint: "#9a3412",
    link: { label: "Read the code", href: "https://github.com/mohitsingla898/AI-Kundli-Prediction-System" },
  },
];

// `logo` is a key in src/data/logos.js
export const skills = [
  {
    group: "Frontend",
    items: [
      { name: "React.js", logo: "react" },
      { name: "HTML", logo: "html" },
      { name: "CSS", logo: "css" },
      { name: "JSX", logo: "react" },
      { name: "React Router", logo: "router" },
      { name: "Axios", logo: "axios" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", logo: "node" },
      { name: "Express.js", logo: "express" },
      { name: "Django", logo: "django" },
      { name: "Flask", logo: "flask" },
      { name: "REST APIs" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "MongoDB", logo: "mongodb" },
      { name: "MySQL", logo: "db" },
      { name: "SQLite", logo: "sqlite" },
      { name: "Firebase", logo: "firebase" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "VS Code" },
      { name: "Android Studio", logo: "android" },
      { name: "Vercel", logo: "vercel" },
      { name: "Render", logo: "render" },
    ],
  },
];

export const timeline = [
  {
    when: "Jan 2026 to now",
    title: "MERN Stack Intern",
    where: "Bexo.ai, Mohali",
    points: [
      "Work on web application features with MongoDB, Express.js, React.js and Node.js.",
      "Build responsive interfaces in React.js and connect them to REST APIs with Axios.",
      "Help build APIs in Node.js and Express.js, and support the team with testing and bug fixes.",
    ],
  },
  {
    when: "45 days",
    title: "Android Development Training",
    where: "Solitaire Infosys, Mohali",
    points: ["Certified training in Android application development."],
  },
  {
    when: "45 days",
    title: "Software Testing Training",
    where: "Solitaire Infosys, Mohali",
    points: ["Certified training in software testing."],
  },
];

export const education = [
  {
    when: "2018",
    title: "10th",
    where: "Vidya Bharti School, Mansa, Punjab",
    points: ["Board: CBSE"],
  },
  {
    when: "2020",
    title: "12th",
    where: "Vidya Bharti School, Mansa, Punjab",
    points: ["Board: CBSE"],
  },
  {
    when: "2021–2025",
    title: "B.Tech",
    where: "Chandigarh Group of Colleges (CGC), Landran, Punjab",
    points: ["Branch: Computer Science Engineering", "CGPA: 7.8"],
  },
];

export const achievements = [
  {
    year: "2024",
    title: "Smart India Hackathon",
    detail: "Participated in the SIH 2024 internal round as part of Team Defence Warriors.",
  },
  {
    year: "Class 9",
    title: "IMO Gold Medal",
    detail: "Earned a Gold Medal in the International Mathematics Olympiad by SOF.",
  },
  {
    year: "Class 9",
    title: "NSO Silver Medal",
    detail: "Earned a Silver Medal in the National Science Olympiad by SOF.",
  },
  {
    year: "2022",
    title: "Teachnook Course Completion",
    detail: "Completed the Teachnook course and received a course completion certificate.",
  },
  {
    year: "Portfolio",
    title: "5 Full-Stack Projects",
    detail: "Built five full-stack projects, including Outlease with JWT authentication.",
  },
];
