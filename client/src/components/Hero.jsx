import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import HeroImage from "../assets/hero-transparent.webp";
import EducationImage from "../assets/afriihero.webp";
import CommunityImage from "../assets/skills.webp";
import MentorshipImage from "../assets/sisters.webp";

export default function Hero() {
  return (
    <section id="home" data-navbar="dark" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true">
        <img src={MentorshipImage} alt="" fetchPriority="high" />
        {/* Hidden on mobile; lazy so phones never download them. */}
        <img src={EducationImage} alt="" loading="lazy" />
        <img src={CommunityImage} alt="" loading="lazy" />
      </div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span />
            Africa-Rural Interventions Initiative
          </p>
          <h1>
            Restoring dignity, <span>creating opportunity</span>
          </h1>
          <p className="hero-description">
            For more than a decade we have worked alongside rural communities
            in Nigeria, from our base in Ilora, Oyo State, on education, skills
            and health.
          </p>
          <div className="hero-actions">
            <Link to="/donate" className="button-primary">
              Support our work <ArrowUpRight size={18} />
            </Link>
            <Link to="/programs" className="button-outline">
              Explore our programs <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-line" />
            <div>
              <p>Community-led impact</p>
              <span>Education &bull; Empowerment &bull; Opportunity</span>
            </div>
          </div>
        </div>
        <div className="hero-visual hidden md:block">
          <span className="hero-dot hero-dot-first" />
          <span className="hero-dot hero-dot-second" />
          <img
            src={HeroImage}
            alt="Students and community members in Africa-RII programmes"
            width="640"
            height="640"
            loading="lazy"
          />
          <p>Rooted in community. Inspired by possibility.</p>
        </div>
      </div>
    </section>
  );
}
