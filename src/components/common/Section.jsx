import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <motion.section
      id={id}
      className={`mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5 }}
    >
      {(eyebrow || title) && (
        <div className="mb-8 max-w-3xl">
          {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">{eyebrow}</p>}
          {title && <h2 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">{title}</h2>}
        </div>
      )}
      {children}
    </motion.section>
  );
}
