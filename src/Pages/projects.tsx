import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../CSS/projects.module.css';
import 'animate.css';

const bunny = 'https://vanderloonmedia.b-cdn.net/';

const projects = [
  {
    name: '1005 Ingraham Avenue Walkthrough',
    category: 'Real Estate',
    description: 'A real estate walkthrough showcasing the property at 1005 Ingraham Avenue.',
    file: '1005%20Ingram%20AVE%20Walkthrough%20v3.mp4',
    poster: 'Thumbnails/Ingramham%20Ave.png',
  },
  {
    name: 'Reflections Park Flooding',
    category: 'Drone & Aerial',
    description: 'Drone footage showing floodwater around the playground and across Reflections Park in Davie, Florida, after heavy rain.',
    file: 'Reflections%20Park%20Flooding.mp4',
    poster: 'Thumbnails/Screenshot%202026-11-20%20at%209.46.04%E2%80%AFAM.png',
  },
  {
    name: 'Rich Magazine Social Reel',
    category: 'Events · Social Media',
    description: 'A vertical video edit for Rich Magazine, formatted for mobile viewing and Facebook.',
    file: 'Rich%20Magazine%20Facebook%20Edit.mp4',
    poster: 'Thumbnails/Screenshot%202026-11-18%20at%204.01.18%E2%80%AFPM.png',
    orientation: 'portrait',
  },
  {
    name: 'Fort Lauderdale 90s Vibe',
    category: 'Lifestyle · Creative Editing',
    description: 'Fort Lauderdale Beach with a nostalgic 90s home-video look, featuring custom Apple Motion effects, analog texture, and classic 4:3 framing.',
    file: 'Fort%20Lauderdale%2090s%20Vibe.mp4',
    poster: 'Thumbnails/Screenshot%202026-11-02%20at%202.19.46%E2%80%AFPM.png',
  },
  {
    name: 'Drone Demo',
    category: 'Aerial · Demo',
    description: 'An aerial video demo exploring a different perspective through drone footage.',
    file: 'Drone%20Demo.mp4',
    poster: 'Thumbnails/Drone%20Demo%20Thumbnail.png',
  },
  {
    name: 'Real Estate Video Tour',
    category: 'Real Estate',
    description: 'A polished real estate film designed to showcase a home’s space, natural light, details, and atmosphere.',
    file: 'Real%20Estate%20Demo%202.mp4',
    poster: 'Thumbnails/Screenshot%202026-09-03%20at%207.28.43%E2%80%AFAM.png',
  },
  {
    name: 'Judy Paul Campaign Video',
    category: 'Political Campaign · Social Media',
    description: 'A campaign promotional video for Judy Paul, featuring on-camera presentation, supporting footage, and polished editing for social media.',
    file: 'Judy%20Paul%20Campaign%20Promo.mp4',
    poster: 'Thumbnails/Judy%20Paul%20Promo%20Thumbnail.png',
  },
  {
    name: 'Rhonda Eaton Campaign Video',
    category: 'Political Campaign · Social Media',
    description: 'A reelection campaign video for Rhonda Eaton, combining direct-to-camera messaging with community-focused visuals and polished editing for social media.',
    file: 'Rhonda%20Eaton%20Election%20Video.mp4',
    poster: 'Thumbnails/rhonda%20eaton%20video.png',
  },
  {
    name: 'Marlon Luis Campaign Video',
    category: 'Political Campaign · Social Media',
    description: 'A campaign video sharing Marlon Luis’s story, connection to the community, and message through on-camera storytelling and polished editing.',
    file: 'Marlon%20Luis%20Campaign%20Video.mp4',
    poster: 'Thumbnails/Marlon%20Luis%20Video.png',
  },
  {
    name: 'How We Spend Your Tax Dollars',
    category: 'Marlon Luis · Political Campaign',
    description: 'A campaign video for Marlon Luis focused on how tax dollars are spent and what responsible local leadership should prioritize.',
    file: 'Tax%20Dollars%20Campaign%20Video.mp4',
    poster: 'Thumbnails/marlon%20luis%20tax%20dollars.png',
  },
  {
    name: 'Pompano Beach Is Growing',
    category: 'Rhonda Eaton · Political Campaign',
    description: 'A campaign video for Rhonda Eaton about Pompano Beach’s growth and the importance of thoughtful leadership as the city moves forward.',
    file: 'Pompano%20is%20growing%20Campaign%20Video.mp4',
    poster: 'Thumbnails/pompano%20is%20growing.png',
  },
  {
    name: 'Long Key Nature Center',
    category: 'Commercial · Community',
    description: 'A promotional film capturing the people, natural setting, and welcoming character of Long Key Nature Center in Davie, Florida.',
    file: 'Long%20Key%20Nature%20Center.mp4',
    poster: 'Thumbnails/Screenshot%202026-08-18%20at%2012.22.40%E2%80%AFPM.png',
  },
  {
    name: 'Cars & Coffee with Cops',
    category: 'Automotive · Event Coverage',
    description: 'Event coverage highlighting the exotic cars, community atmosphere, and standout details at Cars & Coffee with Cops in Davie, Florida.',
    file: 'Coffee%20and%20Cars%20with%20Cops.mp4',
    poster: 'Thumbnails/Screenshot%202026-10-19%20at%2012.46.04%E2%80%AFPM.png',
  },
  {
    name: 'ArtsPark At Young Circle',
    category: 'Lifestyle · Travel',
    description: 'A cinematic tour of ArtsPark designed to make the audience feel as though they are walking through themselves.',
    file: 'ArtsPark%20at%20Young%20Cicrle.mp4',
    poster: 'Thumbnails/ArtsPark.png',
    orientation: 'portrait',
  },
  {
    name: 'Cadillac LYRIQ Showcase',
    category: 'Automotive',
    description: 'I put this together to show off the LYRIQ’s sleek details, lighting, and movement in a cinematic way.',
    file: 'Cadillac%20Broll.mp4',
    poster: 'Thumbnails/cadillac-broll.png',
  },
  {
    name: 'Cadillac Social Reel',
    category: 'Automotive · Social Media',
    description: 'A vertical version of the Cadillac video made to feel right at home on Instagram, Facebook, or TikTok.',
    file: 'Cadillac%20Vertical.mp4',
    poster: 'Thumbnails/cadillac-demo-mobile.png',
    orientation: 'portrait',
  },
  {
    name: 'Birthday Event Highlight',
    category: 'Events',
    description: 'A birthday highlight focused on the fun moments, the people, and the energy of the day.',
    file: 'Silas%20Birthday.mp4',
    poster: 'Thumbnails/birthday-demo.png',
  },
  {
    name: 'Morikami Japanese Garden',
    category: 'Lifestyle · Travel',
    description: 'A cinematic look at Morikami Japanese Garden, built around the atmosphere, scenery, and small details.',
    file: 'Morikami%20Japanese%20Garden.mp4',
    poster: 'Thumbnails/morikami-garden.png',
  },
  {
    name: 'Wolf Lake Park Social Reel',
    category: 'Social Media',
    description: 'A quick vertical outdoor reel showing how a simple location can feel more cinematic in a short social video.',
    file: 'Wolf%20Lake%20Park%20Mobile.mp4',
    poster: 'Thumbnails/wolf-lake-park.png',
    orientation: 'portrait',
  },
];

const Projects = () => {
  return (
    <main className={styles.wrapper}>
      <div className={styles.container}>
        <header className={`${styles.headerSection} animate__animated animate__fadeIn`}>
          <h1 className={styles.title}>Video Production Portfolio</h1>
          <p className={styles.subtitle}>
            A selection of aerial, automotive, real estate, campaign, event, social media, and motion graphics work.
          </p>
          <div className={styles.accentLine}></div>
        </header>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article
              key={project.name}
              className={`${styles.card} ${project.orientation === 'portrait' ? styles.portraitCard : ''} animate__animated animate__fadeInUp`}
              style={{ animationDelay: `${index * 0.03}s` }}
            >
              <div className={styles.videoWrapper}>
                <video
                  className={styles.video}
                  controls
                  preload="metadata"
                  playsInline
                  poster={`${bunny}${project.poster}`}
                >
                  <source src={`${bunny}${project.file}`} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className={styles.cardContent}>
                <p className={styles.category}>{project.category}</p>
                <h2 className={styles.cardTitle}>{project.name}</h2>
                <p className={styles.description}>{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        <section className={styles.ctaSection}>
          <h2>Have a project in mind?</h2>
          <p>Let&apos;s create visuals that help your business, brand, or event stand out.</p>
          <Link to="/contact" className={styles.ctaButton}>Start Your Project</Link>
        </section>
      </div>
    </main>
  );
};

export default Projects;
