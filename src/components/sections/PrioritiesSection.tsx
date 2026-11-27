
import { ArrowUpRight, Check } from "lucide-react";
import type { SitePriority } from "../../data/siteConfig";
import "./PrioritiesSection.css";

interface PrioritiesSectionProps {
  priorities: SitePriority[];
}

export default function PrioritiesSection({
  priorities,
}: PrioritiesSectionProps) {
  return (
    <section className="priorities-section" id="priorities">
      <div className="priorities-container">

        <div className="priorities-heading">
          <div className="priorities-eyebrow">
            <span />
            POLICY & VISION
          </div>

          <h2>
            Priorities for a
            <span> Better Future</span>
          </h2>

          <p>
            An overview of the issues and areas of public
            service that deserve attention and action.
          </p>
        </div>

        <div className="priorities-grid">
          {priorities.map((priority) => (
            <article
              className="priority-card"
              key={priority.id}
            >
              <div className="priority-card-top">
                <span className="priority-number">
                  {priority.number}
                </span>

                <ArrowUpRight
                  size={20}
                  className="priority-icon"
                />
              </div>

              <h3>{priority.title}</h3>

              <p className="priority-description">
                {priority.description}
              </p>

              <div className="priority-divider" />

              <span className="priority-actions-label">
                PROPOSED AREAS OF ACTION
              </span>

              <ul className="priority-actions">
                {priority.proposedActions.map((action, index) => (
                  <li key={`${priority.id}-${index}`}>
                    <Check size={15} />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="priorities-footer">
          <div>
            <strong>Public priorities. Measurable progress.</strong>
            <p>
              Follow updates on proposals, progress and public activities.
            </p>
          </div>

          <a href="#updates">
            Follow our updates
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
