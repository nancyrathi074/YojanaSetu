
import "./Home.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";


// ANIMATED LAVENDER SHAPE DIVIDER

function ShapeDivider({ variant = "lavender" }) {
  const frontColor =
    variant === "white" ? "#FFFFFF" : "#F1EAF9";

  return (
    <div
      className={`ys-shape-divider ys-shape-divider--${variant}`}
      aria-hidden="true"
      style={{
        width: "100%",
        height: "clamp(80px, 10vw, 150px)",
        overflow: "hidden",
        pointerEvents: "none",
        lineHeight: 0,
      }}
    >
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        {/* BACK WAVE - Slow movement */}
        <path fill="#DCCBED" opacity="0.65">
          <animate
            attributeName="d"
            dur="11s"
            repeatCount="indefinite"
            values="
              M0 70 C180 10 340 135 540 70 S900 10 1100 75 S1320 130 1440 65 L1440 180 L0 180 Z;
              M0 90 C180 145 340 5 540 85 S900 145 1100 55 S1320 10 1440 90 L1440 180 L0 180 Z;
              M0 70 C180 10 340 135 540 70 S900 10 1100 75 S1320 130 1440 65 L1440 180 L0 180 Z
            "
          />
        </path>

        {/* MIDDLE WAVE - Medium movement */}
        <path fill="#E9DDF5" opacity="0.85">
          <animate
            attributeName="d"
            dur="8s"
            repeatCount="indefinite"
            values="
              M0 100 C190 145 350 40 560 95 S900 145 1100 85 S1300 35 1440 105 L1440 180 L0 180 Z;
              M0 65 C190 15 350 145 560 70 S900 20 1100 115 S1300 145 1440 70 L1440 180 L0 180 Z;
              M0 100 C190 145 350 40 560 95 S900 145 1100 85 S1300 35 1440 105 L1440 180 L0 180 Z
            "
          />
        </path>

        {/* FRONT WAVE - Faster movement */}
        <path fill={frontColor} opacity="0.98">
          <animate
            attributeName="d"
            dur="6s"
            repeatCount="indefinite"
            values="
              M0 125 C180 75 360 155 560 115 S900 70 1100 125 S1320 155 1440 110 L1440 180 L0 180 Z;
              M0 105 C180 155 360 65 560 120 S900 155 1100 95 S1320 65 1440 125 L1440 180 L0 180 Z;
              M0 125 C180 75 360 155 560 115 S900 70 1100 125 S1320 155 1440 110 L1440 180 L0 180 Z
            "
          />
        </path>
      </svg>
    </div>
  );
}


// MAIN HOME COMPONENT
function Home() {
  return (
    <>
      {/* HERO SECTION */}

      <section className="container py-5 ys-hero-section">
        <div className="row align-items-center">

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="badge bg-primary fs-6 mb-3">
              🇮🇳 Smart Welfare Recommendation Platform
            </span>

            <h1 className="display-4 fw-bold">
              <span className="brand-dark">Yojana</span>
              <span className="brand-gold">Setu</span>
            </h1>

            <p className="lead mt-4">
              Find the most suitable Government welfare schemes using
              smart eligibility matching based on your profile.
            </p>

            <Link to="/schemes">
              <button className="btn btn-primary btn-lg rounded-pill px-5 mt-3">
                Find My Eligible Schemes →
              </button>
            </Link>
          </motion.div>

          

{/* HERO IMAGE COLLAGE */}

<motion.div
  className="col-lg-6 text-center"
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
>
  <div className="hero-collage">

    {/* Agriculture - Main image */}
    <motion.img
       src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
  alt="Agricultural fields"
  className="collage-img collage-main"
      animate={{ y: [0, -9, 0] }}
      transition={{ duration: 6, repeat: Infinity }}
    />

    {/* Education */}
    <motion.img
      src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500"
  alt="Classroom learning"
  className="collage-img collage-education"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 7, repeat: Infinity }}
    />

    {/* Healthcare */}
    <motion.img
        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500"
  alt="Medical healthcare"
  className="collage-img collage-health"

      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 6, repeat: Infinity }}
    />

    {/* Women empowerment */}
    <motion.img
      src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=500"
  alt="Creative community work"
  className="collage-img collage-women"
      animate={{ y: [0, 9, 0] }}
      transition={{ duration: 7, repeat: Infinity }}
    />

    {/* Community welfare */}
    <motion.img
      src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500"
  alt="Community development"
  className="collage-img collage-community"
      animate={{ y: [0, -9, 0] }}
      transition={{ duration: 8, repeat: Infinity }}
    />

    {/* Rural development */}
    <motion.img
    src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&auto=format&fit=crop"
  alt="Agricultural development"
  className="collage-img collage-rural"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 6.5, repeat: Infinity }}
    />

    {/* Scholarship and learning */}
    <motion.img
       src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500"
  alt="Library and books"
  className="collage-img collage-students"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 7.5, repeat: Infinity }}
    />

    <div className="collage-glass-orb"></div>

  </div>
</motion.div>



        </div>
      </section>

      {/* FIRST ANIMATED WAVE DIVIDER */}

      <ShapeDivider variant="lavender" />

      {/* STATISTICS SECTION */}

      <section className="container py-5 ys-statistics-section">

        <motion.div
          className="row text-center g-4"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >

          <div className="col-md-4">
            <motion.div
              className="card shadow border-0 p-4 ys-glass-card h-100"
              whileHover={{ y: -8 }}
            >
              <h2 className="text-primary fw-bold">12+</h2>
              <p>Government Schemes</p>
            </motion.div>
          </div>

          <div className="col-md-4">
            <motion.div
              className="card shadow border-0 p-4 ys-glass-card h-100"
              whileHover={{ y: -8 }}
            >
              <h2 className="text-success fw-bold">8+</h2>
              <p>Categories</p>
            </motion.div>
          </div>

          <div className="col-md-4">
            <motion.div
              className="card shadow border-0 p-4 ys-glass-card h-100"
              whileHover={{ y: -8 }}
            >
              <h2 className="text-danger fw-bold">100%</h2>
              <p>Eligibility Accuracy</p>
            </motion.div>
          </div>

        </motion.div>

      </section>

      {/* SECOND ANIMATED WAVE DIVIDER */}

      <ShapeDivider variant="white" />

      {/* FEATURES SECTION */}

      <section className="container py-5 ys-features-section">

        <motion.h2
          className="text-center fw-bold mb-5"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Why Choose YojanaSetu?
        </motion.h2>

        <div className="row g-4">

          {/* SMART SEARCH */}

          <div className="col-md-6 col-lg-3">
            <motion.div
              className="card shadow border-0 h-100 ys-glass-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="card-body text-center">
                <h1>🔍</h1>
                <h4 className="mt-3">Smart Search</h4>
                <p>Find government schemes instantly.</p>
              </div>
            </motion.div>
          </div>

          {/* ELIGIBILITY CHECK */}

          <div className="col-md-6 col-lg-3">
            <motion.div
              className="card shadow border-0 h-100 ys-glass-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="card-body text-center">
                <h1>✅</h1>
                <h4 className="mt-3">Eligibility Check</h4>
                <p>AI-based profile matching.</p>
              </div>
            </motion.div>
          </div>

          {/* AI ASSISTANT */}

          <div className="col-md-6 col-lg-3">
            <motion.div
              className="card shadow border-0 h-100 ys-glass-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="card-body text-center">
                <h1>🤖</h1>
                <h4 className="mt-3">AI Assistant</h4>
                <p>Personalized recommendations.</p>
              </div>
            </motion.div>
          </div>

          {/* TRUSTED INFORMATION */}

          <div className="col-md-6 col-lg-3">
            <motion.div
              className="card shadow border-0 h-100 ys-glass-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="card-body text-center">
                <h1>🏛️</h1>
                <h4 className="mt-3">Trusted Information</h4>
                <p>Verified Government Schemes.</p>
              </div>
            </motion.div>
          </div>

        </div>

      </section>
    </>
  );
}

export default Home;
