// Single source of truth for all portfolio content.
// Used by the backend (/api/profile) and bundled into the frontend as a fallback.
// Edit this file to update the site — no other code changes needed.

export const profile = {
  name: "Mahisha K",
  firstName: "Mahisha",
  role: "Generative AI & Full-Stack Developer",
  tagline: "Curious mind. Creative spirit.",
  location: "Chennai, Tamil Nadu, India",
  email: "mahishakannan2007@gmail.com",
  phone: "+91 75503 20003",
  phoneHref: "+917550320003",
  available: "Open to software engineering internships",
  intro:
    "B.Tech Information Technology student building Generative AI tools and full-stack web apps — from responsive front ends to Gemini-powered pipelines tested end to end.",
  about: [
    "I'm Mahisha K, a B.Tech Information Technology student at St. Joseph's College of Engineering, Chennai, with a CGPA of 9.20. I love learning by building — turning ideas into products people can actually use.",
    "I work across Python, Java, C++, data structures and full-stack web development with HTML5, CSS3, JavaScript, MySQL and MongoDB. My flagship project, Resumeora, is a deployed Generative AI career platform built on the Google Gemini API and backed by 319 automated tests.",
    "I've completed internships in web development and cloud computing, and I hold certifications from AWS Academy, Cisco, Infosys Springboard and NPTEL. I also value communication, teamwork and the creativity that comes from working with people."
  ],
  links: {
    github: "https://github.com/MahishaKannan",
    linkedin: "https://www.linkedin.com/in/mahisha-kannan-b86954381/",
    leetcode: "https://leetcode.com/u/Mahisha2007/"
  },
  stats: [
    { value: 9.2, decimals: 2, suffix: "", label: "CGPA" },
    { value: 1000, suffix: "+", label: "SkillRack problems solved" },
    { value: 150, suffix: "+", label: "LeetCode problems solved" },
    { value: 319, suffix: "", label: "Automated tests in Resumeora" }
  ],
  skills: [
    { group: "Programming Languages", items: ["Python", "Java", "C", "C++"] },
    { group: "Web Development", items: ["HTML5", "CSS3", "JavaScript", "Responsive Design"] },
    { group: "Databases", items: ["MySQL", "MongoDB", "DBMS"] },
    { group: "AI & Generative AI", items: ["Generative AI", "Prompt Engineering", "Google Gemini API"] },
    { group: "Cloud & Developer Tools", items: ["AWS", "Cloud Computing", "Git", "GitHub", "VS Code", "Streamlit", "pytest"] },
    { group: "Core Concepts", items: ["Object-Oriented Programming", "Data Structures"] },
    { group: "Professional", items: ["Communication", "Leadership", "Teamwork", "Problem Solving"] }
  ],
  experience: [
    {
      role: "Web Development Intern",
      company: "SkillCraft Technology",
      mode: "Remote",
      date: "Dec 2025",
      points: [
        "Developed responsive web pages using HTML5, CSS3 and JavaScript with consistent layouts across desktop, tablet and mobile.",
        "Built reusable UI components such as navigation bars, forms and cards to reduce duplicated front-end code.",
        "Optimised images, stylesheets and scripts to improve page performance and cross-device compatibility."
      ]
    },
    {
      role: "Cloud Computing Intern",
      company: "BIG-SI-BUCKS Innovation Pvt. Ltd.",
      mode: "Internship",
      date: "Jun 2025",
      points: [
        "Configured virtual machines, cloud storage and virtual networks in hands-on cloud labs.",
        "Practised deploying and testing applications on cloud instances, applying scalability and access-control concepts.",
        "Earned the Cloud Computing certification on completion."
      ],
      link: "https://drive.google.com/file/d/1pJht0qcsmnkTsL6wVKsFWSznf-sWht1o/view?usp=drive_link"
    }
  ],
  projects: [
    {
      name: "Resumeora",
      subtitle: "AI Resume & Cover Letter Generator",
      featured: true,
      art: "resume",
      stack: ["Python", "Streamlit", "Google Gemini API", "HTML/CSS", "pytest"],
      github: "https://github.com/MahishaKannan/Resumeora",
      points: [
        "Built and deployed a full-stack Generative AI career platform on Streamlit Cloud with 15+ modules, including a resume builder, AI cover letter generator, ATS scoring, job match and interview coach.",
        "Integrated the Google Gemini API through prompt-engineered pipelines with a custom fact-checker to prevent hallucinated content, plus 4 ATS-friendly templates with one-click PDF and Word export.",
        "Architected a modular, secure codebase (29 services, 16 views, .env key protection) validated by 319 automated pytest tests and 85/85 end-to-end browser checks across desktop and mobile."
      ],
      metrics: [
        { value: "15+", label: "modules" },
        { value: "319", label: "pytest tests" },
        { value: "85/85", label: "E2E checks" }
      ]
    },
    {
      name: "ABHAYA",
      subtitle: "Women Safety Web Application",
      art: "safety",
      stack: ["HTML", "CSS", "JavaScript", "WhatsApp & Email alerts"],
      github: "https://github.com/MahishaKannan/abhaya-safety-app",
      points: [
        "One-tap SOS alerts that instantly notify emergency contacts through WhatsApp and email.",
        "Discreet safety features: fake mode, secret code activation, fake calls and silent selfie capture.",
        "Scheduled safety check-ins designed for privacy, accessibility and ease of use under stress."
      ]
    },
    {
      name: "NEXTASTRO",
      subtitle: "Food Delivery Web Application",
      art: "food",
      stack: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/MahishaKannan/FoodDelivery",
      points: [
        "Responsive front end with menu filtering, cart management, checkout simulation and live DOM updates.",
        "Modern UI with CSS animations and responsive layouts for desktop and mobile devices."
      ]
    }
  ],
  certifications: [
    { name: "AWS Academy Graduate — Machine Learning for Natural Language Processing", issuer: "AWS Academy", url: "https://drive.google.com/file/d/1E3-QhfC78LlWoXOJCBECa3YZbSOOOQtl/view?usp=drive_link" },
    { name: "Prompt Engineering", issuer: "Infosys Springboard", url: "https://drive.google.com/file/d/1a2n1YZX-5Z_Iq8PAw9faavrbongSlRzS/view?usp=drive_link" },
    { name: "Principles of Generative AI", issuer: "Infosys Springboard", url: "https://drive.google.com/file/d/1jnyDeoMF4iH89EcWy0i3qRpce6qBBM38/view?usp=drive_link" },
    { name: "Networking Essentials", issuer: "Cisco Networking Academy", url: "https://drive.google.com/file/d/136v2EFZZuXwT7r4Ed06JryvKP2VDI4p6/view?usp=drive_link" },
    { name: "Python for Data Science", issuer: "NPTEL", url: "https://drive.google.com/file/d/1V5tzRyfRa2L-2ZV0clxx0U4GVCyf-3Yx/view?usp=drive_link" },
    { name: "Cloud Computing", issuer: "BIG-SI-BUCKS Innovation", url: "https://drive.google.com/file/d/1pJht0qcsmnkTsL6wVKsFWSznf-sWht1o/view?usp=drive_link" }
  ],
  achievements: [
    { title: "Competitive coding", text: "Solved 1000+ problems on SkillRack and 150+ on LeetCode." },
    { title: "Open source", text: "Made 5+ open-source contributions on GitHub." },
    { title: "Workshops & community", text: "Took part in AI/ML, Cloud Computing and Full-Stack workshops; active member of the college English Club." }
  ],
  education: [
    { school: "St. Joseph's College of Engineering, Chennai", degree: "B.Tech in Information Technology", years: "2025 – 2029", score: "9.20", scoreLabel: "CGPA" },
    { school: "Sri Sakthi Vinayagar Matric Hr. Sec. School, Theni", degree: "Higher Secondary Education", years: "2023 – 2025", score: "95%", scoreLabel: "Percentage" }
  ],
  services: [
    { title: "Portfolio & websites", text: "Personal websites and clean, responsive web experiences." },
    { title: "Generative AI tools", text: "Prompt-engineered apps built on APIs like Google Gemini." },
    { title: "Presentation & visual design", text: "Thoughtful presentations, documentation and creative layouts." }
  ]
};

export default profile;
