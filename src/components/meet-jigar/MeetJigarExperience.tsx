const PARAGRAPHS = [
  "A Technical Mentor, and IT Consultant with expertise in delivering industry-oriented training, professional mentoring, and real-time project guidance to students, professionals, startups, and corporate teams. Possesses strong technical and teaching knowledge in modern web technologies including HTML, CSS, JavaScript, jQuery, AJAX, JSON, React JS, Angular, Python, PHP, MySQL, Node.js, MongoDB, Django, CodeIgniter, Tailwind CSS, and Python with LLM (Large Language Models).",
  "Successfully trained more than 7,000 candidates and helped place 500+ students in the IT industry. Widely recognized for simplifying complex technical concepts through practical examples, real-time applications, project-based learning, and career-oriented training methodologies.",
  "Conducted technical training programs, seminars, workshops, faculty development programs, and corporate sessions for engineering colleges, training institutes, startups, and organizations across Mumbai and Maharashtra. Has extensive experience in mentoring candidates in Full Stack Development, MERN Stack, MEAN Stack, Python Development, UI/UX concepts, cloud-integrated applications, and AI-powered web solutions.",
  "Actively associated with C-DAC Training Centers at Mumbai (Bandra) and Nashik as a Web Department Module Lead, contributing to curriculum development, module planning, technical evaluations, and industry-oriented learning strategies.",
  "Apart from technical training, actively mentoring multiple startups and young entrepreneurs in their technology journey by helping them with product development strategies, team guidance, architecture planning, project execution, digital transformation, and scalable web application development. Passionate about building future IT professionals by focusing on technical excellence, problem-solving skills, interview preparation, communication development, and long-term career growth in the software industry.",
];

const HIGHLIGHTS = [
  "18+ years in software engineering & technical training",
  "Personally mentored 7,000+ students and working professionals into developer careers",
  "Curriculum architect for Full Stack Programme, MERN Stack, MEAN Stack and Python Full Stack, Python With LLM",
  "Frequent speaker at Mumbai & Maharashtra college campuses & at C-DAC",
  "Founder of Infinitech Labs and PHP Labs, Mentor at Cloudesign Technology Solutions LLP",
];

function GreenCheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="meet-jigar-highlight-check"
    >
      <path
        d="M20 6L9 17L4 12"
        stroke="#24835B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuoteMarkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="meet-jigar-quote-mark"
    >
      <path
        d="M12.5689 6.07887C7.54847 9.30303 4.75942 13.0557 4.20171 17.3368C3.33347 24.0016 9.2936 27.2638 12.3135 24.3327C15.3335 21.4016 13.5232 17.6813 11.3365 16.6644C9.14973 15.6474 7.81247 16.0016 8.04573 14.6426C8.279 13.2836 11.3901 9.51576 14.1233 7.76103C14.3046 7.60683 14.3736 7.30763 14.199 7.08063C14.0841 6.93136 13.8589 6.63859 13.5232 6.20231C13.2297 5.82079 12.9485 5.83507 12.5689 6.07887Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#E9A600"
      />
      <path
        d="M25.7861 6.07887C20.7658 9.30303 17.9767 13.0557 17.419 17.3368C16.5508 24.0016 22.5109 27.2638 25.5309 24.3327C28.5508 21.4016 26.7405 17.6813 24.5538 16.6644C22.3671 15.6474 21.0297 16.0016 21.2631 14.6426C21.4963 13.2836 24.6074 9.51576 27.3406 7.76103C27.5219 7.60683 27.5909 7.30763 27.4163 7.08063C27.3015 6.93136 27.0762 6.63859 26.7405 6.20231C26.447 5.82079 26.1658 5.83507 25.7861 6.07887Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#E9A600"
      />
    </svg>
  );
}

export default function MeetJigarExperience() {
  return (
    <section className="meet-jigar-experience page-gutter">
      <div className="meet-jigar-experience-inner">
        <div className="meet-jigar-experience-copy">
          <h2 className="meet-jigar-experience-title">
            Experience that turns learning into careers
          </h2>
          <div className="meet-jigar-experience-paras">
            {PARAGRAPHS.map((text) => (
              <p key={text.slice(0, 48)} className="meet-jigar-experience-para">
                {text}
              </p>
            ))}
          </div>
        </div>

        <aside className="meet-jigar-experience-aside">
          <div className="meet-jigar-highlights">
            <h3 className="meet-jigar-highlights-title">Career highlights</h3>
            <ul className="meet-jigar-highlights-list">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="meet-jigar-highlight-item">
                  <GreenCheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="meet-jigar-quote">
            <QuoteMarkIcon />
            <div className="meet-jigar-quote-body">
              <p className="meet-jigar-quote-text">
                Education is not about syllabus completion — it&apos;s about
                confidence, projects, and your first offer letter. That has been
                our promise for years.
              </p>
              <footer className="meet-jigar-quote-author">
                — Jigar Pandya
              </footer>
            </div>
          </blockquote>
        </aside>
      </div>
    </section>
  );
}
