import { FiAlertTriangle, FiCompass, FiMapPin, FiTrendingUp } from "react-icons/fi";
import PageTransition from "../components/common/PageTransition";
import Section from "../components/common/Section";
import CountryCard from "../components/country/CountryCard";
import StatCard from "../components/common/StatCard";
import { countries, travelTips, advisoryDisclaimer } from "../data/countries";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const recommended = countries.slice().sort((a, b) => b.safetyScore - a.safetyScore).slice(0, 3);
  const trending = countries.filter((country) => country.tags.some((tag) => ["Food", "Wildlife", "Beaches", "Culture"].includes(tag)));

  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] premium-gradient p-8 text-white shadow-glow">
        <p className="text-white/75">Welcome, {user?.name || "Explorer"}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-black">Your travel command center for discovery, comparison, and inspiration.</h1>
      </section>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <StatCard icon={FiCompass} value="195+" label="Country-ready architecture" />
        <StatCard icon={FiMapPin} value="7" label="Continents" tone="text-coral" />
        <StatCard icon={FiTrendingUp} value="24" label="Mock insights" tone="text-saffron" />
        <StatCard icon={FiAlertTriangle} value="Live" label="Advisory reminder" tone="text-amber-500" />
      </div>
      <Section eyebrow="Recommended destinations" title="High-confidence ideas for your next trip" className="px-0">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recommended.map((country) => <CountryCard key={country.id} country={country} />)}
        </div>
      </Section>
      <Section eyebrow="Trending places" title="Food, wildlife, culture, beaches, and seasonal travel" className="px-0">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {trending.map((country) => <CountryCard key={country.id} country={country} />)}
        </div>
      </Section>
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-2xl font-bold">Travel tips</h2>
          <div className="mt-5 space-y-3">
            {travelTips.map((tip) => <p key={tip} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">{tip}</p>)}
          </div>
        </section>
        <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
          <h2 className="text-2xl font-bold">Latest travel advisories</h2>
          <p className="mt-4">{advisoryDisclaimer}</p>
        </section>
      </div>
    </PageTransition>
  );
}
