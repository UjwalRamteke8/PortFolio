/** Swap these four constants for your real profiles. Everything else reads from here. */
export const GITHUB_URL = "https://github.com/UjwalRamteke8";
export const LINKEDIN_URL = "https://www.linkedin.com/in/ujwal-ramteke-082209262/";
export const LEETCODE_URL = "https://leetcode.com/u/UjwalRamteke/";
export const Coding_Nunjas_URL = "https://www.naukri.com/code360/profile/d278d6d8-649d-42ae-b8ee-432735f01c90";
export const RESUME_PDF_URL = "/Ujwal_Ramteke_Resume.pdf";
export const RESUME_DOWNLOAD_NAME = "Ujwal_Ramteke_Resume.pdf";

export const profile = {
  name: "Ujwal Ramteke",
  role: "Software Developer",
  subtitle: "Software Developer • MERN & QA",
  bio: "Building scalable full-stack web apps, resilient end-to-end FastAPI's, and zero-drift automated testing pipelines.",
  location: "Nagpur, India",
  avatar: "/avatar.jpg",
  monogram: "UR",
} as const;

export const socialLinks = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "LeetCode", href: LEETCODE_URL },
  { label: "Coding Ninjas", href: Coding_Nunjas_URL },
] as const;

export const techCategories = [
  {
    title: "Languages & Web",
    accent: "#f5c16c",
    skills: ["Java", "Python", "SQL", "Node.js", "Express.js", "React.js", "HTML5", "CSS" , "JS"],
  },
  {
    title: "Data & Databases",
    accent: "#7dcea0",
    skills: ["MongoDB", "SQL Server", "NumPy", "Pandas"],
  },
  {
    title: "QA & Automation",
    accent: "#f0a3b5",
    skills: ["Selenium WebDriver", "TestNG", "Postman"],
  },
  {
    title: "DevOps & Cloud",
    accent: "#c4b5fd",
    skills: ["GitHub", "Docker", "Firebase", "AWS"],
  },
  {
    title: "AI & Developer Tools",
    accent: "#c4b5fd",
    skills: ["Pydantic", "FastAPI", "Cursor", "Claude Desktop","NVIDIA Nemotron 3 Ultra"],
  },
  {
    title: "Core CS Fundamentals",
    accent: "#c4b5fd",
    skills: ["OOP", "DSA", "OS", "Computer Netwoking","DBMS"],
  },
] as const;
