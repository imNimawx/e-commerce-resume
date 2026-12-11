
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import profileImage from "../../assets/images/hero.PNG";

const GITHUB_URL = "https://github.com/imNimawx";
const INSTAGRAM_URL = "https://instagram.com/YOUR_USERNAME";

const resumeContent = {
  en: {
    name: "Nima Saghi",
    title: "Frontend Developer | React Developer",
    location: "Mashhad, Razavi Khorasan",
    email: "nimasaghi0@gmail.com",
    instagramLabel: "Instagram",
    switchButton: "فارسی",
    homeButton: "برگشت به صفحه اصلی",
    summaryTitle: "About Me",
    summary:
      "Frontend developer focused on React and a Bachelor's student in Computer Engineering (Software). Passionate about designing and building modern, responsive, and user-friendly interfaces. Proficient in JavaScript and React, and familiar with tools such as Redux Toolkit and React Router DOM.",
    skillsTitle: "Skills",
    skillGroups: [
      {
        title: "",
        items: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React.js",
          "Redux",
          "Tailwind CSS",
          "Git",
        ],
      },
    ],
  },
  fa: {
    name: "نیما ساقی",
    title: "توسعه‌دهنده فرانت‌اند | React Developer",
    location: "مشهد، خراسان رضوی",
    email: "nimasaghi0@gmail.com",
    instagramLabel: "اینستاگرام",
    switchButton: "English",
    homeButton: "بازگشت به خانه",
    summaryTitle: "درباره من",
    summary:
      "توسعه‌دهنده فرانت‌اند با تمرکز بر React و دانشجوی کارشناسی مهندسی کامپیوتر گرایش نرم‌افزار. علاقه‌مند به طراحی و پیاده‌سازی رابط‌های کاربری مدرن، واکنش‌گرا و کاربرپسند. مسلط به JavaScript و React و آشنا با ابزارهایی مانند Redux Toolkit و React Router DOM.",
    skillsTitle: "مهارت‌ها",
    skillGroups: [
      {
        title: "",
        items: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React.js",
          "Redux",
          "Tailwind CSS",
          "Git",
          "Next.js",
        ],
      },
    ],
  },
};

const About = () => {
  const [isPersian, setIsPersian] = useState(false);
  const navigate = useNavigate();

  const content = isPersian ? resumeContent.fa : resumeContent.en;
  const direction = isPersian ? "rtl" : "ltr";

  const handleLanguageChange = () => {
    setIsPersian(!isPersian);
  };

  const allSkills = content.skillGroups[0].items.map((skill) => (
    <li
      key={skill}
      className="rounded-full bg-primary-soft px-4 py-1.5 text-sm font-medium text-primary border border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 cursor-default"
    >
      {skill}
    </li>
  ));

  return (
    <section
      dir={direction}
      className="relative min-h-screen bg-background font-sans text-text flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-5xl">

        {/* Top Buttons */}
        <div className="mb-4 flex justify-between items-center w-full">
          <button
            onClick={() => navigate("/")}
            className="rounded-lg border border-border bg-surface/50 backdrop-blur-md px-5 py-2 text-sm font-medium text-text-muted hover:text-primary hover:border-primary transition-all shadow-sm cursor-pointer hover:shadow-md"
          >
            {content.homeButton}
          </button>

          <button
            onClick={handleLanguageChange}
            className="rounded-lg border border-border bg-surface/50 backdrop-blur-md px-5 py-2 text-sm font-medium text-text-muted hover:text-primary hover:border-primary transition-all shadow-sm cursor-pointer hover:shadow-md"
          >
            {content.switchButton}
          </button>
        </div>

        <div className="bg-surface/80 backdrop-blur-xl border border-primary/10 rounded-[2rem] p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(79,70,229,0.3)] dark:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.2)] flex flex-col md:flex-row gap-8 md:gap-12 relative overflow-hidden group">

          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"></div>

          <div className="w-full md:w-5/12 flex flex-col items-center text-center md:text-start border-b md:border-b-0 md:border-e border-primary/10 pb-8 md:pb-0 md:pe-10">
            <div className="relative mb-5">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-primary-hover opacity-30 blur-md group-hover:opacity-60 transition-opacity duration-500"></div>

              <img
                src={profileImage}
                alt={content.name}
                className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-full object-cover border-4 border-surface shadow-2xl"
              />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-text via-primary to-text">
              {content.name}
            </h1>

            <p className="text-base sm:text-lg font-medium text-primary mb-2">
              {content.title}
            </p>

            <p className="text-sm text-text-muted mb-6">
              {content.location}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 w-full">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex-1 md:flex-none rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/40 text-center"
              >
                GitHub
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex-1 md:flex-none rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/40 text-center"
              >
                {content.instagramLabel}
              </a>

              <a
                href={`mailto:${content.email}`}
                className="w-full rounded-xl bg-surface border border-border px-5 py-2.5 text-sm font-medium text-text hover:bg-primary-soft hover:text-primary hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 text-center"
                dir="ltr"
              >
                {content.email}
              </a>
            </div>
          </div>

          <div className="w-full md:w-7/12 flex flex-col justify-center">
            <div className="text-start mb-8">
              <h2 className="mb-4 text-xl font-bold text-text flex items-center gap-2">
                {content.summaryTitle}
              </h2>

              <p className="leading-loose text-text-muted text-justify text-sm sm:text-base">
                {content.summary}
              </p>
            </div>

            <div className="text-start">
              <h2 className="mb-4 text-xl font-bold text-text flex items-center gap-2">
                {content.skillsTitle}
              </h2>

              <ul className="flex flex-wrap gap-2.5">
                {allSkills}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
