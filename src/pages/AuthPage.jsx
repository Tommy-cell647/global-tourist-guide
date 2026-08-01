import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FiArrowRight, FiGithub, FiMail } from "react-icons/fi";
import PageTransition from "../components/common/PageTransition";
import { useAuth } from "../context/AuthContext";

const copy = {
  login: ["Welcome back", "Login to continue exploring smarter trips.", "Login"],
  register: ["Create account", "Start saving countries, meals, attractions, and trip ideas.", "Register"],
  forgot: ["Reset password", "Enter your email and we will send recovery instructions.", "Send reset link"],
  verification: ["Verify account", "Enter the six digit code sent to your email.", "Verify"],
};

function PasswordStrength({ value = "" }) {
  const score = [value.length > 7, /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length;
  return (
    <div className="mt-2">
      <div className="grid grid-cols-4 gap-1">
        {[0, 1, 2, 3].map((item) => (
          <span key={item} className={`h-2 rounded-full ${item < score ? "bg-ocean" : "bg-slate-200 dark:bg-slate-700"}`} />
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Password strength: {["Weak", "Fair", "Good", "Strong"][Math.max(score - 1, 0)]}</p>
    </div>
  );
}

export default function AuthPage({ mode }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, watch } = useForm({ defaultValues: { email: "", password: "", name: "" } });
  const [title, subtitle, action] = copy[mode] || copy.login;
  const password = watch("password");

  const submit = (data) => {
    login(data);
    navigate(mode === "forgot" ? "/verification" : "/dashboard");
  };

  return (
    <PageTransition className="star-field flex min-h-screen items-center justify-center bg-slate-950 px-4 py-28 text-white">
      <form onSubmit={handleSubmit(submit)} className="glass w-full max-w-md rounded-[2rem] p-7 text-slate-950 dark:text-white" aria-label={title}>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">World Explorer</p>
        <h1 className="mt-3 text-3xl font-black">{title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{subtitle}</p>
        <div className="mt-7 space-y-4">
          {mode === "register" && (
            <label className="block">
              <span className="text-sm font-semibold">Name</span>
              <input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("name")} placeholder="Ada Traveler" />
            </label>
          )}
          <label className="block">
            <span className="text-sm font-semibold">Email</span>
            <input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" type="email" {...register("email")} placeholder="you@example.com" />
          </label>
          {mode !== "forgot" && mode !== "verification" && (
            <label className="block">
              <span className="text-sm font-semibold">Password</span>
              <input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" type="password" {...register("password")} placeholder="Create a secure password" />
              <PasswordStrength value={password} />
            </label>
          )}
          {mode === "verification" && (
            <label className="block">
              <span className="text-sm font-semibold">Verification code</span>
              <input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 text-center text-lg tracking-[0.5em] dark:border-slate-700 dark:bg-slate-950/70" {...register("code")} placeholder="123456" />
            </label>
          )}
        </div>
        <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-ocean dark:bg-white dark:text-slate-950" type="submit">
          {action} <FiArrowRight aria-hidden="true" />
        </button>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold dark:border-slate-700"><FiGithub aria-hidden="true" /> GitHub</button>
          <button type="button" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold dark:border-slate-700"><FiMail aria-hidden="true" /> Google</button>
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm">
          <Link to="/forgot-password" className="text-ocean dark:text-teal-300">Forgot password?</Link>
          <Link to={mode === "register" ? "/login" : "/register"} className="text-ocean dark:text-teal-300">{mode === "register" ? "Login instead" : "Create account"}</Link>
        </div>
      </form>
    </PageTransition>
  );
}
