import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../CSS/about.module.css';

const About = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {/* Left Column: Image & Brand Element */}
        <div className={styles.imageColumn}>
          <div className={styles.containerImage}>
            {/* Swapped backslash to forward slash for clean web routing */}
            <img
              src="/Images/Photography/profile-portrait-camera.jpg"
              alt="Michael VanderLoon, owner of VanderLoon Media"
              className={styles.profileImage}
            />
          </div>
        </div>

        {/* Right Column: Bio Content */}
        <div
          className={`${styles.textColumn} animate__animated animate__slideInDown`}
        >
          <h1 className={styles.header}>About VanderLoon Media</h1>
          <div className={styles.accentLine} />

          <p className={styles.bioText}>
            Hi, I’m Michael VanderLoon, the owner of VanderLoon Media in Davie, Florida. I&apos;ve always had a love for movies, and in 2023 I started my own YouTube channel. That&apos;s where I really got into filming and editing and discovered how much I enjoyed the production side of things. Eventually, I decided to turn that passion into a business.
          </p>

          <p className={styles.bioText}>
            Today, I work with businesses, real estate agents and individuals throughout South Florida, offering both videography and photography. I&apos;ve had the opportunity to work on everything from real estate walkthroughs to interviews, events and promotional videos.
          </p>

          <p className={styles.bioText}>
            One of my favorite things about doing this is that every project is a little different. I enjoy getting to know the people I&apos;m working with, hearing their ideas and figuring out how to bring those ideas to life on camera.
          </p>

          <div className={styles.contactBox}>
            <h2>Have a project in mind?</h2>
            <p>Let&apos;s talk about how we can bring it to life.</p>
            <Link to="/contact" className={styles.contactButton}>Start Your Project</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
