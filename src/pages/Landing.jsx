import { Link } from "react-router-dom";
import { FiArrowRight, FiCloudSun, FiDollarSign, FiMap, FiShield } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import GlobeHero from "../components/home/GlobeHero";
import Section from "../components/common/Section";
import CountryCard from "../components/country/CountryCard";
import WorldMap from "../components/maps/WorldMap";
import PageTransition from "../components/common/PageTransition";
import { countries, travelTips } from "../data/countries";

const pillars = [
  [FiShield, "Safety intelligence", "Compare risk, emergency basics, and official-advisory reminders."],
  [FiCloudSun, "Seasonal fit", "Find destinations for spring, summer, autumn, winter, and preferred weather."],
  [FiDollarSign, "Budget planning", "Estimate daily cost, hotel range, meals, and transport expectations."],
  [FiMap, "Interactive maps", "Preview country locations and open detailed destination profiles."],
];

export default function Landing() {
  return (
    <PageTransition>
      <GlobeHero />
      <Section id="explore" eyebrow="Destination intelligence" title="Built for curious travelers who compare before they book">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map(([Icon, title, text]) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <Icon className="h-7 w-7 text-ocean dark:text-teal-300" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Popular now" title="Premium travel ideas with culture, food, and safety context">
        <Swiper
          modules={[EffectCoverflow, Autoplay]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          coverflowEffect={{ rotate: 18, stretch: 0, depth: 130, modifier: 1, slideShadows: false }}
          className="pb-8"
        >
          {countries.map((country) => (
            <SwiperSlide key={country.id} className="max-w-sm">
              <CountryCard country={country} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Section>
      <Section eyebrow="World map" title="Hover and click destinations from a live map">
        <WorldMap countries={countries} />
      </Section>
      <section className="premium-gradient px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Travel planner</p>
            <h2 className="mt-3 text-4xl font-black">Mock AI recommendations for real planning workflows</h2>
            <Link className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950" to="/planner">
              Open planner <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {travelTips.map((tip) => (
              <div key={tip} className="rounded-2xl bg-white/14 p-5 backdrop-blur">
                {tip}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
