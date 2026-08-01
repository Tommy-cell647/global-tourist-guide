import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiLogIn, FiUserPlus } from "react-icons/fi";

const pins = [
  { label: "Japan", top: "32%", left: "67%" },
  { label: "France", top: "39%", left: "46%" },
  { label: "Kenya", top: "58%", left: "52%" },
  { label: "Brazil", top: "67%", left: "34%" },
];

export default function GlobeHero() {
  return (
    <section className="star-field relative isolate min-h-[92vh] overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(20,184,166,0.26),transparent_34%)]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-200">World Explorer</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight text-balance sm:text-6xl lg:text-7xl">Discover Your Next Adventure</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Compare countries by climate, safety, budget, culture, food, visa rules, and seasonal travel fit in one polished tourism platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">
              <FiLogIn aria-hidden="true" /> Login
            </Link>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-100">
              <FiUserPlus aria-hidden="true" /> Register
            </Link>
            <a href="#explore" className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-orange-500">
              Explore <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </motion.div>
        <motion.div className="relative mx-auto" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <div className="globe" aria-label="Rotating 3D globe with glowing countries">
            {pins.map((pin) => (
              <button key={pin.label} className="globe-pin" style={{ top: pin.top, left: pin.left }} title={pin.label} aria-label={`${pin.label} travel preview`} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
