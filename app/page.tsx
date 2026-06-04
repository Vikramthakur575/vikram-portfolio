"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Home() {
  const skills = [
    "Python",
    "SQL",
    "Machine Learning",
    "Power BI",
    "R",
    "Git",
    "Data Science",
    "Generative AI",
  ];

  const projects = [
  {
    title: "Movie Recommendation System",
    desc: "Built a recommendation engine using machine learning algorithms and user preference analysis.",
    tech: "Python, Pandas, Scikit-learn",
    github: "https://github.com/Vikramthakur575",
    live:"https://lnkd.in/g9XpX4Hx"
  },
  {
    title: "AI Data Analyst",
    desc: "AI-powered analytics assistant that generates insights and summaries from datasets.",
    tech: "Python, OpenAI, Streamlit",
    github: "https://github.com/Vikramthakur575",
     live: "https://lnkd.in/gDEh_PHq"
  },
  {
    title: "Power BI Dashboard",
    desc: "Interactive business intelligence dashboard with KPI tracking and visualization.",
    tech: "Power BI, Excel",
    github: "https://github.com/Vikramthakur575"
  },
  {
    title: "R Analytics Project",
    desc: "Statistical analysis and visualization project built using R.",
    tech: "R, ggplot2",
    github: "https://github.com/Vikramthakur575",
    live:"https://lnkd.in/g8htdpef"
  }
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
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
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
          AI & Data Science Engineer
          <p className="text-cyan-400 mt-2">
  Seeking AI, Data Science & Software Engineering Internships
</p>
        </h2>

        <p className="max-w-2xl text-slate-400 text-lg">
          Final-year Computer Science Engineering student specializing in
          Data Science. Passionate about AI, Machine Learning, Analytics,
          and building intelligent systems.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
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
          I am a final-year Data Science student with interests in
          Machine Learning, Generative AI, Data Analytics and software
          development. I enjoy building practical solutions using data
          and AI technologies.
        </p>
      </section>
<section className="max-w-6xl mx-auto py-16 px-6">
  <div className="grid md:grid-cols-4 gap-6">

    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
      <h3 className="text-4xl font-bold text-cyan-400">4+</h3>
      <p className="text-slate-400 mt-2">Projects</p>
    </div>

    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
      <h3 className="text-4xl font-bold text-cyan-400">6+</h3>
      <p className="text-slate-400 mt-2">Certifications</p>
    </div>

    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
      <h3 className="text-4xl font-bold text-cyan-400">10+</h3>
      <p className="text-slate-400 mt-2">Technologies</p>
    </div>

    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
      <h3 className="text-4xl font-bold text-cyan-400">2027</h3>
      <p className="text-slate-400 mt-2">Graduation</p>
    </div>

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
<section id="certifications" className="max-w-6xl mx-auto py-24 px-6">
  <h2 className="text-4xl font-bold mb-10">Certifications</h2>

  <div className="grid md:grid-cols-2 gap-6">

    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      Python Programming - Coursera
    </div>

    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      Data Analysis - Coursera
    </div>

    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      SQL for Data Science - Coursera
    </div>

    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      Development with Python - Coursera
    </div>

    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      Basics of Data Science - Coursera
    </div>

    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      NPTEL Database Management Systems
    </div>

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
              <h3 className="text-xl font-bold mb-3">
  {project.title}
</h3>

<p className="text-slate-300 mb-4">
  {project.desc}
</p>

<p className="text-cyan-400 mb-4">
  {project.tech}
</p>

<div className="flex gap-4 mt-4">

  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="text-cyan-400 hover:underline"
  >
    GitHub
  </a>

  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="text-green-400 hover:underline"
  >
    Live Demo
  </a>

</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>

        <p className="text-slate-300 mb-8">
          Feel free to connect with me for internships,
          collaborations, AI projects, or opportunities in
          Data Science and Software Development.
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
            href="mailto:vt21928@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>

        </div>

        <div className="mt-8 text-slate-400">
          <p>Vikram Thakur</p>
          <p>vt21928@gmail.com</p>
        </div>
      </section>
<footer className="border-t border-slate-800 py-8 text-center text-slate-500">
  © 2026 Vikram Thakur | AI & Data Science Engineer
</footer>
    </main>
  );
}