"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { SiHackerrank, SiLeetcode } from "react-icons/si";

export default function Home() {
  const skills = [
    "Python",
    "SQL",
    "R",
    "JavaScript",
    "Machine Learning",
    "Predictive Modeling",
    "NLP",
    "Generative AI",
    "Power BI",
    "Tableau",
    "Streamlit",
    "Git",
  ];

  const experience = [
    {
      role: "Project Intern",
      org: "RTMNU Incubein Foundation",
      period: "July 2026 – Present",
      points: [],
    },
    {
      role: "Data Analytics Intern",
      org: "Google Cloud (AICTE-EdSkills Program)",
      period: "2025 – Present",
      location: "Online | Government-recognized AICTE internship in partnership with Google Cloud",
      points: [
        "Working on cloud-based data analytics workflows using Google Cloud Platform tools",
        "Completing structured modules covering BigQuery, Looker Studio, and data pipeline concepts",
        "Applying data analytics techniques to real-world datasets as part of project-based learning",
      ],
    },
    {
      role: "Data Science Virtual Experience",
      org: "British Airways (Forage)",
      period: "2024",
      points: [
        "Analyzed customer review data and built a predictive model for booking behavior",
        "Performed web scraping, data cleaning, and sentiment analysis on unstructured text data",
      ],
    },
    {
      role: "Data Analytics Virtual Experience",
      org: "Deloitte (Forage)",
      period: "2024",
      points: [
        "Completed a data analysis simulation involving data interpretation and dashboard creation",
        "Built analytical reports translating data findings into actionable business recommendations",
      ],
    },
  ];

  const projects = [
    {
      title: "AI SQL Query Generator",
      desc: "AI-powered natural language to SQL query generator using large language model APIs, enabling non-technical users to query databases conversationally.",
      tech: "Python, LLM API, Streamlit, SQL",
      github: "https://github.com/Vikramthakur575",
    },
    {
      title: "AI Data Analyst Platform",
      desc: "AI-powered platform for automated EDA, visualization, and predictive modeling with SHAP-based explainable AI and natural language dataset interaction.",
      tech: "Python, Streamlit, XGBoost, SHAP, Plotly, Pandas",
      github: "https://github.com/Vikramthakur575",
      live: "https://lnkd.in/gDEh_PHq",
    },
    {
      title: "Customer Intelligence Engine",
      desc: "End-to-end customer analytics system using RFM analysis and K-Means clustering, with churn prediction (Random Forest) and market basket analysis (Apriori).",
      tech: "Python, Scikit-learn, Power BI, Pandas",
      github: "https://github.com/Vikramthakur575",
    },
    {
      title: "Movie Recommendation System",
      desc: "Recommendation engine using machine learning algorithms and user preference analysis.",
      tech: "Python, Pandas, Scikit-learn",
      github: "https://github.com/Vikramthakur575",
      live: "https://lnkd.in/g9XpX4Hx",
    },
    {
      title: "Power BI Dashboard",
      desc: "Interactive business intelligence dashboard with KPI tracking and visualization.",
      tech: "Power BI, Excel",
      github: "https://github.com/Vikramthakur575",
    },
    {
      title: "R Analytics Project",
      desc: "Statistical analysis and visualization project built using R.",
      tech: "R, ggplot2",
      github: "https://github.com/Vikramthakur575",
      live: "https://lnkd.in/g8htdpef",
    },
  ];

  const certifications = [
    "Data Analysis with Python — Coursera",
    "Databases and SQL for Data Science with Python — Coursera",
    "Python for Data Science, AI and Development — Coursera",
    "SQL Advanced Certification — HackerRank",
    "British Airways Data Science Job Simulation — Forage",
    "Deloitte Data Analytics Job Simulation — Forage",
    "Disaster Risk Reduction — IIRS ISRO (A+ Grade)",
    "Google Cloud Data Analytics — AICTE EdSkills (In Progress)",
  ];

  const achievements = [
    "IIRS ISRO Disaster Risk Reduction Certificate — A+ Grade",
    "1st Prize — Intra-College Chess Tournament 2026",
  ];

  return (
    <main className="bg-slate-950 text-white min-h-screen">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur border-b border-slate-800 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
          <h1 className="font-bold text-xl">Vikram Thakur</h1>

          <div className="flex gap-6 text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#experience" className="hover:text-cyan-400 transition">Experience</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <h1 className="text-7xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Vikram Thakur
        </h1>

        <h2 className="text-2xl md:text-3xl text-slate-300 mb-6">
          Data Science | Data Analytics | Machine Learning | AI
          <p className="text-cyan-400 mt-2">
            Seeking Data Science, Data Analyst & AI Internships
          </p>
        </h2>

        <p className="max-w-2xl text-slate-400 text-lg">
          Final-year B.Tech CSE (Data Science) student at S.B. Jain Institute
          of Technology, Nagpur (CGPA: 8.09). Hands-on experience in Machine
          Learning, Data Analytics, Business Intelligence, and Predictive
          Modeling through 6 end-to-end deployed projects.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition"
          >
            View Projects
          </a>

          <a
            href="/Resume.pdf"
            target="_blank"
            className="border border-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-500/10 transition"
          >
            Resume
          </a>
        </div>
      </motion.section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>

        <p className="text-slate-300 text-lg leading-relaxed">
          I'm a final-year B.Tech CSE (Data Science) student at S.B. Jain
          Institute of Technology Management and Research, Nagpur, with a
          CGPA of 8.09. I'm passionate about Machine Learning, Generative AI,
          Data Analytics, and Business Intelligence, and I enjoy turning data
          into practical, deployed solutions.
        </p>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-cyan-400">6+</h3>
            <p className="text-slate-400 mt-2">Projects</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-cyan-400">8+</h3>
            <p className="text-slate-400 mt-2">Certifications</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-cyan-400">12+</h3>
            <p className="text-slate-400 mt-2">Technologies</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-cyan-400">2027</h3>
            <p className="text-slate-400 mt-2">Graduation</p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-6xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-10">Experience</h2>

        <div className="space-y-6">
          {experience.map((job) => (
            <motion.div
              key={job.role + job.org}
              whileHover={{ scale: 1.01 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
            >
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2">
                <h3 className="text-xl font-bold">{job.role}</h3>
                <span className="text-cyan-400 text-sm">{job.period}</span>
              </div>
              <p className="text-slate-300 mb-1">{job.org}</p>
              {job.location && (
                <p className="text-slate-500 text-sm mb-3">{job.location}</p>
              )}
              {job.points.length > 0 && (
                <ul className="list-disc list-inside text-slate-400 space-y-1">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="grid md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900 border border-slate-800 p-5 rounded-xl"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="max-w-6xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-10">Certifications</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="bg-slate-900 border border-slate-800 p-5 rounded-xl"
            >
              {cert}
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="max-w-6xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-10">Achievements</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item) => (
            <div
              key={item}
              className="bg-slate-900 border border-slate-800 p-5 rounded-xl"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{
                scale: 1.03,
                y: -5,
              }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
            >
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>

              <p className="text-slate-300 mb-4">{project.desc}</p>

              <p className="text-cyan-400 mb-4">{project.tech}</p>

              <div className="flex gap-4 mt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 hover:underline"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>

        <p className="text-slate-300 mb-8">
          Feel free to connect with me for internships, collaborations, AI
          projects, or opportunities in Data Science and Data Analytics.
        </p>

        <div className="flex gap-8 text-4xl">
          <a
            href="https://github.com/Vikramthakur575"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/vikram-thakur-77aa62289/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.hackerrank.com/VT2928"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <SiHackerrank />
          </a>

          <a
            href="https://leetcode.com/u/CodewithT/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <SiLeetcode />
          </a>

          <a
            href="mailto:vt21928@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>

          <a
            href="tel:+919975024676"
            className="hover:text-cyan-400 transition"
          >
            <FaPhone />
          </a>
        </div>

        <div className="mt-8 text-slate-400">
          <p>Vikram Thakur</p>
          <p>vt21928@gmail.com</p>
          <p>+91 9975024676</p>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 Vikram Thakur | Data Science & AI
      </footer>
    </main>
  );
}