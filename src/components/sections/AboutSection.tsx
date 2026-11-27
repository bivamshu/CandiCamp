
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import type { Candidate } from "../../data/candidates/demoCandidate";
import "./AboutSection.css";

interface AboutSectionProps {
  candidate: Candidate;
}

export default function AboutSection({
  candidate,
}: AboutSectionProps) {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Section heading */}
        <div className="about-heading">
          <div className="about-eyebrow">
            <span />
            ABOUT THE CANDIDATE
          </div>

          <h2>
            Getting to know{" "}
            <span>{candidate.name}</span>
          </h2>

          <p>
            Background, experience and professional journey.
          </p>
        </div>

        {/* Biography */}
        <div className="about-main">
          <div className="about-biography">
            <h3>Biography</h3>

            <p>{candidate.biography}</p>

            <div className="about-party">
              <span className="about-party-label">
                PARTY AFFILIATION
              </span>

              <strong>{candidate.party}</strong>
            </div>
          </div>

          {/* Experience */}
          <div className="about-experience">
            <div className="experience-heading">
              <BriefcaseBusiness size={20} />
              <h3>Experience & Background</h3>
            </div>

            <div className="experience-list">
              {candidate.experience.map((item, index) => (
                <div
                  className="experience-item"
                  key={`${item.role}-${index}`}
                >
                  <div className="experience-marker" />

                  <div className="experience-details">
                    <span className="experience-period">
                      {item.period}
                    </span>

                    <h4>{item.role}</h4>

                    <p>{item.organization}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom information */}
        <div className="about-footer">
          <span>
            {candidate.title} · {candidate.constituency}
          </span>

          <a href="#contact">
            Get in touch
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
