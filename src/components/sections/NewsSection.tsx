
import {
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
  } from "lucide-react";
  
  import type { SiteUpdate } from "../../data/siteConfig";
  import "./NewsSection.css";
  
  interface NewsSectionProps {
    updates: SiteUpdate[];
  }
  
  export default function NewsSection({
    updates,
  }: NewsSectionProps) {
    return (
      <section className="news-section" id="updates">
        <div className="news-container">
  
          <div className="news-heading">
            <div>
              <div className="news-eyebrow">
                <span />
                LATEST NEWS & ACTIVITIES
              </div>
  
              <h2>Updates from the Community</h2>
  
              <p>
                Announcements, public activities and updates
                from the candidate's office.
              </p>
            </div>
  
            <a href="#updates" className="news-view-all">
              View all updates
              <ArrowUpRight size={17} />
            </a>
          </div>
  
          <div className="news-grid">
            {updates.map((update) => (
              <article className="news-card" key={update.id}>
                <div className="news-image-wrapper">
                  <img
                    src={update.image}
                    alt=""
                    className="news-image"
                    loading="lazy"
                  />
  
                  <span className="news-category">
                    {update.category}
                  </span>
                </div>
  
                <div className="news-card-content">
                  <div className="news-date">
                    <CalendarDays size={14} />
                    {update.date}
                  </div>
  
                  <h3>{update.title}</h3>
                  <p>{update.excerpt}</p>
  
                  <a href="#contact" className="news-read-more">
                    Read more
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
  
          <div className="news-bottom">
            <span>
              Stay informed about public activities and announcements.
            </span>
  
            <a href="#contact">
              Connect with us
              <ArrowUpRight size={16} />
            </a>
          </div>
  
        </div>
      </section>
    );
  }
  