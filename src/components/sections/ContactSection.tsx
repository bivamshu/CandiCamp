
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import "./ContactSection.css";

interface ContactSectionProps {
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export default function ContactSection({
  contact,
}: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <div className="contact-eyebrow">
            <span />
            GET IN TOUCH
          </div>

          <h2>
            Your voice
            <span> matters.</span>
          </h2>

          <p>
            Have a question, suggestion or concern?
            Get in touch with the candidate's office.
          </p>
        </div>

        <div className="contact-layout">

          <div className="contact-information">
            <h3>Contact the Office</h3>

            <p>
              Reach out to share your thoughts or request
              information about public activities.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={19} />
              </div>
              <div>
                <span>EMAIL</span>
                <strong>{contact.email}</strong>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={19} />
              </div>
              <div>
                <span>PHONE</span>
                <strong>{contact.phone}</strong>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={19} />
              </div>
              <div>
                <span>OFFICE</span>
                <strong>{contact.address}</strong>
              </div>
            </div>

            <div className="contact-note">
              Contact details shown here are placeholders.
              Replace them with verified office information.
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <h3>Send a Message</h3>

            <div className="contact-form-row">
              <label>
                Your name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                required
              />
            </label>

            <label>
              Your message
              <textarea
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
              />
            </label>

            <button
              type="submit"
              className="contact-submit"
            >
              Send Message
              <Send size={16} />
            </button>

            {submitted && (
              <p className="contact-demo-message" role="status">
                This is a frontend demonstration. Message submission
                will be enabled when the form is connected to a backend.
              </p>
            )}
          </form>

        </div>

        <div className="contact-footer-line">
          <span>PUBLIC SERVICE · ACCESSIBILITY · ACCOUNTABILITY</span>
          <a href="#home">
            Back to top
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}
