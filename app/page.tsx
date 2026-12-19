"use client";
import { motion } from "motion/react"
import { contactInfo } from "./data/contact";
import { useDescriptiveText, useEducationInfo, usePersonalProjectsInfo, usePresentationText, useWorkExperienceInfo } from "./data/useTranslation";
import "./home.css";
import GithubIcon from "./icons/github";
import LinkedinIcon from "./icons/linkedin";
import { useLanguageStore } from "./stores/languageStore";

export default function Home() {
  const presentationText = usePresentationText();
  const educationInfo = useEducationInfo();
  const workExperienceInfo = useWorkExperienceInfo();
  const personalProjectsInfo = usePersonalProjectsInfo();

  const {
    company,
    role,
    location,
    degree,
    description,
    duration,
    institution,
    name,
    repository,
    website
  } = useDescriptiveText();

  const language = useLanguageStore((state) => state.language);

  const setLanguage = useLanguageStore(
    (state) => state.setLanguage
  );

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-[var(--background)] p-4">
      <header className="flex items-center mb-4">
        <nav>
          <ul className="flex gap-4 items-center">
            <li>
              <h1 className="text-2xl font-bold">Brandon Aray | Portfolio</h1>
            </li>
            <li>
              <button
                className="cursor-pointer px-2 py-1 bg-[var(--cta-color)] text-black rounded-lg"
                onClick={() => setLanguage("es")}
              >
                Es
              </button>
              |
              <button
                className="cursor-pointer px-2 py-1 bg-[var(--cta-color)] text-black rounded-lg"
                onClick={() => setLanguage("en")}
              >
                En
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <motion.main initial={{
        opacity: 0,
        translateX: "-25%"
      }} animate={{
        opacity: 1,
        translateX: 0
      }} key={language} className="w-full max-w-[40rem] flex flex-col gap-4">
        <section>
          <article>
            <p className="text-lg font-semibold underline">Sobre mi | About me</p>
            <h2>
              {presentationText}
            </h2>

          </article>

        </section>

        <hr />

        <section>
          <article>
            <p className="text-lg font-semibold underline">Educación | Education</p>

            {
              educationInfo.map((education, index) => (
                <div key={index}>
                  <h3 className="underline decoration-3 decoration-[var(--badge-background)]"><span className="capitalize">{institution}</span>: {education.institution}</h3>
                  <p><span className="capitalize">{degree}</span>: {education.degree}</p>
                  <p><span className="capitalize">{location}</span>: {education.location}</p>
                  <p><span className="capitalize">{duration}</span>: {education.duration}</p>
                  {education.description && <p><span className="capitalize">{description}</span>: {education.description}</p>}
                </div>
              ))
            }

          </article>

        </section>

        <hr />

        <section>
          <article>
            <p className="text-lg font-semibold underline">Experiencia laboral | Work experience</p>

            {
              workExperienceInfo.map((we, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <h3 className="underline decoration-3 decoration-[var(--badge-background)]"><span className="capitalize">{company}</span>: {we.company}</h3>
                  <p><span className="capitalize">{role}</span>: {we.role}</p>
                  <p><span className="capitalize">{location}</span>: {we.location}</p>
                  <p><span className="capitalize">{duration}</span>: {we.duration}</p>
                  {
                    we.tasks.length > 0 && (
                      <ul className="flex flex-col gap-1">
                        {we.tasks.map((task, taskIndex) => (
                          <div key={taskIndex}>
                            <li className="pl-4">- {task}</li>
                          </div>
                        ))}
                      </ul>
                    )
                  }
                </div>
              ))
            }

          </article>

        </section>

        <hr />

        <section>
          <article>
            <p className="text-lg font-semibold underline mb-1">Proyectos personales | Personal projects</p>

            {
              personalProjectsInfo.map((pp, index) => (
                <div key={index} className="flex flex-col gap-2 mb-2">
                  <h3 className="underline decoration-3 decoration-[var(--badge-background)]"><span className="capitalize">{name}</span>: {pp.name}</h3>
                  <p><span className="capitalize">{description}</span>: <br /> {pp.description}</p>
                  <p><span className="capitalize">{duration}</span>: {pp.duration}</p>
                  <p><span className="capitalize">{repository}</span>: <a href={pp.repoLink} target="_blank" rel="noopener noreferrer" className="text-[var(--cta-color)] underline">
                    {pp.repoLink}
                  </a></p>
                  {
                    pp.siteUrl && (
                      <p><span className="capitalize">{website}</span>: <a href={pp.siteUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--cta-color)] underline">
                        {pp.siteUrl}
                      </a></p>
                    )
                  }
                  {
                    pp.skillsRequired.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {pp.skillsRequired.map((sr, taskIndex) => (
                          <span key={taskIndex} className="px-2 bg-[var(--badge-background)] text-black rounded-lg inline-block">
                            {sr}
                          </span>
                        ))}
                      </div>
                    )
                  }
                </div>
              ))
            }

          </article>

        </section>

        <footer>
          <ul className="flex gap-4 items-center">
            <li>
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon />
              </a>
            </li>
            <li>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon props={
                  {height: "1.5rem"}
                } />
              </a>
            </li>
          </ul>
        </footer>
      </motion.main>
    </div>
  );
}
