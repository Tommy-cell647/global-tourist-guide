import { useForm } from "react-hook-form";
import PageTransition from "../components/common/PageTransition";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { register, handleSubmit } = useForm({ defaultValues: user || {} });

  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">Profile</p>
      <h1 className="mt-2 text-4xl font-black">Your travel preferences and account settings.</h1>
      <form onSubmit={handleSubmit(updateProfile)} className="glass mt-8 max-w-2xl rounded-[2rem] p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label><span className="text-sm font-semibold">Name</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("name")} /></label>
          <label><span className="text-sm font-semibold">Email</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" type="email" {...register("email")} /></label>
          <label><span className="text-sm font-semibold">Home country</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("homeCountry")} /></label>
          <label><span className="text-sm font-semibold">Travel style</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("travelStyle")} /></label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white dark:bg-white dark:text-slate-950">Save profile</button>
          <button type="button" onClick={logout} className="rounded-full border border-slate-200 px-5 py-3 font-semibold dark:border-slate-700">Logout</button>
        </div>
      </form>
    </PageTransition>
  );
}
