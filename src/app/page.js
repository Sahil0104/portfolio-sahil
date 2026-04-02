"use client";
import styles from "./page.module.css";
import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.style.opacity = 0;
      el.style.transform = "translateY(20px)";
      el.style.transition = "all 0.8s ease-out";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        
        {/* HERO */}
        <section id="hero" className={styles.hero} data-reveal>
          <p className={styles.greeting}>Hi, my name is</p>
          <h1 className={styles.name}>Sahil Chilbule.</h1>
          <h2 className={styles.title}>I build server-side architectures.</h2>
          <p>
            I am a Laravel Developer based in Nagpur, specializing in building (and occasionally designing) 
            exceptional digital experiences. I architect server-side logic using Laravel 10, 
            focusing on clean code and robust APIs.
          </p>
          <a href="#projects" className={styles.cta}>Check out my work!</a>
        </section>

        {/* ABOUT */}
        <section id="about" data-reveal>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.aboutContent}>
            <div className={styles.bio}>
              <p>
                Hello! I&apos;m Sahil, a passionate Laravel developer who enjoys creating things that live on the internet.
                My interest in web development started back in 2022 when I completed my BCA. Since then, I have heavily focused 
                on crafting robust backend solutions.
              </p>
              <p>
                Fast-forward to today, I&apos;ve had the privilege of working at an agile development company, building 
                scalable APIs, managing complex MySQL schemas, and optimizing backend performance. I continuously 
                strive to write clean, SOLID code.
              </p>
              <p>
                I am also fluent in English, Marathi, and Hindi, bringing clear communication to any team I join!
              </p>
            </div>
            <div className={styles.skillsGroup}>
              <h4>Languages & Frameworks</h4>
              <ul className={styles.skillsList}>
                <li className={styles.skillBadge}>Laravel 10</li>
                <li className={styles.skillBadge}>PHP</li>
                <li className={styles.skillBadge}>MySQL</li>
                <li className={styles.skillBadge}>JavaScript</li>
                <li className={styles.skillBadge}>React</li>
                <li className={styles.skillBadge}>jQuery</li>
                <li className={styles.skillBadge}>HTML5 & CSS3</li>
                <li className={styles.skillBadge}>Bootstrap 5</li>
              </ul>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" data-reveal>
          <h2 className={styles.sectionTitle}>Where I&apos;ve Worked</h2>
          <div className={styles.timeline}>
            
            <div className={styles.timelineItem}>
              <div className={styles.itemHeader}>
                <div>
                  <h3>Laravel Developer</h3>
                  <p className={styles.company}>Plexasys Solutions Private Limited</p>
                </div>
                <span className={styles.date}>02/2025 - Present</span>
              </div>
              <p>
                Architected server-side logic using Laravel 10 ensuring clean code via SOLID principles and Service Patterns. 
                Designed and optimized complex MySQL schemas, implemented custom Middleware and Service Providers to handle 
                authentication. Managed role-based authentication and authorization for user access. Built APIs optimized with caching and eager loading.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.itemHeader}>
                <div>
                  <h3>PHP Laravel Developer</h3>
                  <p className={styles.company}>ICEICO technology Pvt Lmt</p>
                </div>
                <span className={styles.date}>12/2023 - 02/2025</span>
              </div>
              <p>
                Worked as both a frontend and backend PHP/Laravel developer. Ensured consistent user experiences 
                across browsers with responsive design using HTML5, CSS3, and modern tools like Bootstrap.
              </p>
            </div>

          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" data-reveal>
          <h2 className={styles.sectionTitle}>Some Things I&apos;ve Built</h2>
          <div className={styles.projectsGrid}>
            
            <div className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>THIRD CAR RENTAL LLC</h3>
                <p className={styles.projectDesc}>
                  A car rental platform using Laravel, separating complex business logic for vehicle management and bookings seamlessly.
                </p>
                <div className={styles.projectTags}>
                  <span>Laravel</span>
                  <span>MySQL</span>
                </div>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>alwijjha</h3>
                <p className={styles.projectDesc}>
                  alwijjha.com is a car rental website designed for short and long-term use, enabling seamless online booking for daily transport.
                </p>
                <div className={styles.projectTags}>
                  <span>PHP</span>
                  <span>Laravel</span>
                  <span>Responsive UI</span>
                </div>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>Innowa</h3>
                <p className={styles.projectDesc}>
                  A product management platform and dashboard that manages customer products and dealer allocations effortlessly.
                </p>
                <div className={styles.projectTags}>
                  <span>Laravel</span>
                  <span>Dashboard</span>
                </div>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>Apniprajahitparty</h3>
                <p className={styles.projectDesc}>
                  A PHP-based political party site with a full admin panel for dynamic info management, editing, and deleting without technical know-how.
                </p>
                <div className={styles.projectTags}>
                  <span>PHP</span>
                  <span>MySQL</span>
                </div>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>AccBhisi College</h3>
                <p className={styles.projectDesc}>
                  A fully responsive Laravel-7 site allowing staff to dynamically update images, videos, and news from a custom backend.
                </p>
                <div className={styles.projectTags}>
                  <span>Laravel 7</span>
                  <span>Bootstrap</span>
                </div>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>Cloud Container</h3>
                <p className={styles.projectDesc}>
                  A responsive frontend website showing information about the courses offered, built purely with HTML, CSS, and Bootstrap.
                </p>
                <div className={styles.projectTags}>
                  <span>HTML/CSS</span>
                  <span>Bootstrap</span>
                  <span>PHP</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" data-reveal>
          <h2 className={styles.sectionTitle}>Education</h2>
          <div className={styles.timeline}>
            
            <div className={styles.timelineItem}>
              <div className={styles.itemHeader}>
                <div>
                  <h3>Master in Computer</h3>
                  <p className={styles.company}>Rashtrasant tukadoji maharaj nagpur university</p>
                </div>
                <span className={styles.date}>2023 - 2025</span>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.itemHeader}>
                <div>
                  <h3>Bachelor of Computer Applications (BCA)</h3>
                  <p className={styles.company}>Kavikulguru Kalidas Sanskrit University</p>
                </div>
                <span className={styles.date}>2022</span>
              </div>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className={styles.contact} data-reveal>
          <h2 className={styles.sectionTitle} style={{ justifyContent: 'center' }}>Get In Touch</h2>
          <p>
            I&apos;m currently open for new opportunities. Whether you have a question, want to collaborate on a backend architecture,
            or just want to say hi, my inbox is always open!
          </p>
          <a href="mailto:sahilchilbule02@gmail.com" className={styles.cta}>Say Hello</a>
          
          <div className={styles.contactLinks}>
            <a href="mailto:sahilchilbule02@gmail.com" className={styles.socialBtn} aria-label="Email">
              📧
            </a>
            <a href="tel:8530727449" className={styles.socialBtn} aria-label="Phone">
              📞
            </a>
          </div>
        </section>

      </main>

      <footer className={styles.footer}>
        <p>Built with Next.js • Designed for Sahil Chilbule</p>
      </footer>
    </div>
  );
}
