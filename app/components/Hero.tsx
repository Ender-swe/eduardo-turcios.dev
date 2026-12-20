/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useEffect, useState } from "react";
import type { Profile } from "~/load-context";
import { GitHubIcon, LinkedInIcon, MailIcon, Pixel } from "./Icons";
import { SoundToggle } from "./SoundToggle";

function HoustonTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "numeric",
      minute: "2-digit",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000 * 10);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="location">
      <Pixel icon="pin" /> Houston, TX
      {time && <span>{time}</span>}
    </div>
  );
}

export function SocialLinks({ profile }: { profile: Profile }) {
  return (
    <div className="socials">
      <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
      {profile.email && (
        <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
      )}
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const [firstName, ...rest] = profile.name.split(" ");
  return (
    <section id="hero" aria-label="Introduction">
      <div className="sky" aria-hidden="true">
        <img src="/images/rooftop.webp" width="1672" height="941" alt="" fetchPriority="high" />
      </div>
      <div className="constellation" aria-hidden="true">
        <Pixel icon="sparkle" /><Pixel icon="sparkle" /><Pixel icon="sparkle" />
        <Pixel icon="sparkle" /><Pixel icon="sparkle" /><Pixel icon="sparkle" />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><Pixel icon="terminal" /> Software engineer</p>
          <h1>
            <span className="name-line"><span>{firstName}</span></span>{" "}
            <span className="name-line"><span>{rest.join(" ")}</span></span>
          </h1>
          <p className="intro">
            Full-stack developer and Marine Corps veteran building web apps with React, TypeScript, and .NET.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects"><Pixel icon="folder" />View projects</a>
            {profile.resumeUrl && (
              <a className="button secondary" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                <Pixel icon="document" />Resume
              </a>
            )}
          </div>
        </div>
        <div className="hero-base">
          <SocialLinks profile={profile} />
          <HoustonTime />
          <a href="#projects" aria-label="Scroll to projects" className="scroll-link"><Pixel icon="scroll" /></a>
          <SoundToggle />
        </div>
      </div>
    </section>
  );
}
