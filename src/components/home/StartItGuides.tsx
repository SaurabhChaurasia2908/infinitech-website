import { ArrowRight } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";

export default function StartItGuides() {
  return (
    <section className="it-guide-section">
      <div className="it-guide-card">
        <h2 className="it-guide-title">
          Start Your <span className="it-guide-title-accent">IT Guides</span>{" "}
          Today.
        </h2>
        <SmartImage
          src="/images/HomePage/ItGuide.webp"
          alt="Infinitech students and mentors"
          className="it-guide-image"
          sizes="(max-width: 768px) 92vw, 720px"
        />
        <p className="it-guide-body">
          Join thousands of students who have already transformed their careers
          with Infinitech Training Institute.
        </p>
        <div className="it-guide-actions">
          <a href="#courses" className="it-guide-btn it-guide-btn-primary">
            Explore Courses
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="/contact/" className="it-guide-btn it-guide-btn-secondary">
            Talk To An Advisor- Free
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
