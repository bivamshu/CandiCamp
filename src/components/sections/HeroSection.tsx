
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import type { Candidate } from "../../data/candidates/demoCandidate";
import "./HeroSection.css";

interface HeroSectionProps {
  candidate: Candidate;
}

export default function HeroSection({
  candidate,
}: HeroSectionProps) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* Candidate introduction */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            {candidate.party} · {candidate.constituency}
          </div>

          <h1 className="hero-title">
            {candidate.name}
          </h1>

          <h2 className="hero-role">
            {candidate.title}
          </h2>

          <p className="hero-description">
            {candidate.introduction}
          </p>

          <div className="hero-actions">
            <Button
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              About the Candidate
              <ArrowUpRight size={17} />
            </Button>

            <a href="#updates" className="hero-secondary-link">
              Explore Updates
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="hero-location">
            <span className="hero-location-dot" />
            Representing {candidate.constituency}
          </div>
        </div>

        {/* Candidate portrait */}
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={candidate.portrait}
              alt={`Portrait of ${candidate.name}`}
              className="hero-image"
            />
          </div>

          <div className="hero-image-caption">
            <span>PUBLIC SERVICE</span>
            <span>·</span>
            <span>ACCOUNTABILITY</span>
          </div>
        </div>

      </div>

      {/* Decorative bottom accent */}
      <div className="hero-bottom-accent" />
    </section>
  );
}
