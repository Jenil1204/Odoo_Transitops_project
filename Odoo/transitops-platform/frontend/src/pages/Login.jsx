import { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Check,
  ChevronRight,
  CircleAlert,
  Eye,
  EyeOff,
  Github,
  Mail,
  MapPinned,
  PackageCheck,
  Route,
  ShieldCheck,
  Truck,
  UsersRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: MapPinned, title: 'Live Shipment Tracking', detail: 'Keep every delivery visible from dispatch to doorstep.' },
  { icon: Truck, title: 'Fleet Management', detail: 'Coordinate vehicles, drivers, and maintenance in one view.' },
  { icon: Route, title: 'Route Optimization', detail: 'Plan more efficient routes with confident ETAs.' },
  { icon: BarChart3, title: 'Analytics Dashboard', detail: 'Turn fleet performance into clear, timely decisions.' },
];

const initialSignUp = { name: '', company: '', email: '', password: '', confirmPassword: '', terms: false };

export const FeatureCard = ({ icon: Icon, title, detail }) => (
  <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/[0.14]">
    <Icon className="mb-3 h-5 w-5 text-blue-200" aria-hidden="true" />
    <p className="text-sm font-semibold text-white">{title}</p>
    <p className="mt-1 text-xs leading-5 text-blue-100/75">{detail}</p>
  </div>
);

export const InputField = ({ label, icon: Icon, error, className = '', ...props }) => {
  const [visible, setVisible] = useState(false);
  const isPassword = props.type === 'password';

  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <span className="relative block">
        {Icon ? <Icon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" aria-hidden="true" /> : null}
        <input
          {...props}
          type={isPassword && visible ? 'text' : props.type}
          aria-invalid={Boolean(error)}
          className={`h-12 w-full rounded-[14px] border bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 ${Icon ? 'pl-11' : ''} ${isPassword ? 'pr-11' : ''} ${error ? 'border-rose-400' : 'border-slate-200'} ${props.className || ''}`}
        />
        {isPassword ? (
          <button type="button" onClick={() => setVisible(!visible)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 outline-none hover:text-slate-600 focus-visible:ring-2 focus-visible:ring-blue-500" aria-label={visible ? 'Hide password' : 'Show password'}>
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        ) : null}
      </span>
      {error ? <span className="mt-1.5 block text-xs font-medium text-rose-600" role="alert">{error}</span> : null}
    </label>
  );
};

export const PasswordStrength = ({ password }) => {
  const score = useMemo(() => [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length, [password]);
  const labels = ['Choose a password', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-slate-200', 'bg-rose-400', 'bg-amber-400', 'bg-blue-500', 'bg-emerald-500'];

  return <div aria-live="polite" className="mt-2">
    <div className="flex gap-1.5">{[1, 2, 3, 4].map((step) => <span key={step} className={`h-1 flex-1 rounded-full ${step <= score ? colors[score] : 'bg-slate-200'}`} />)}</div>
    <p className="mt-1.5 text-xs text-slate-500">{labels[score]} {password && '— use 8+ characters with a number and symbol.'}</p>
  </div>;
};

const GoogleMark = () => <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-sm font-bold text-[#4285F4]">G</span>;
const MicrosoftMark = () => <span className="grid h-4 w-4 grid-cols-2 gap-px"><i className="bg-[#f25022]" /><i className="bg-[#7fba00]" /><i className="bg-[#00a4ef]" /><i className="bg-[#ffb900]" /></span>;

export const SocialButton = ({ provider, icon, onClick }) => (
  <button type="button" onClick={onClick} className="flex h-12 w-full items-center justify-center gap-2.5 rounded-[14px] border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20 active:scale-[0.98]" aria-label={`Continue with ${provider}`}>
    {icon}<span>Continue with {provider}</span>
  </button>
);

export const AuthCard = ({ children }) => (
  <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} className="w-full max-w-[440px] rounded-[24px] bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-8">
    {children}
  </motion.section>
);

const Login = () => {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('signin');
  const [signin, setSignin] = useState({ email: '', password: '', remember: true });
  const [signup, setSignup] = useState(initialSignUp);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const announce = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 4200);
  };

  const submitSignIn = async (event) => {
    event.preventDefault();
    setLoading(true);
    const role = signin.email.startsWith('user@') ? 'user' : signin.email.startsWith('agent@') ? 'agent' : 'admin';
    const result = await login({ ...signin, role });
    setLoading(false);
    if (!result || result.error) return announce(result?.error || 'We couldn’t verify those credentials. Check your email and password.', 'error');
    setSuccess(true);
    announce('Signed in successfully. Opening your operations workspace.');
    window.setTimeout(() => navigate('/'), 750);
  };

  const submitSignUp = async (event) => {
    event.preventDefault();
    if (signup.password !== signup.confirmPassword) return announce('Passwords do not match. Please try again.', 'error');
    if (!signup.terms) return announce('Please accept the Terms and Privacy Policy to continue.', 'error');
    setLoading(true);
    const result = await register({ fullName: signup.name, company: signup.company, email: signup.email, password: signup.password });
    setLoading(false);
    if (result.error) return announce(result.error, 'error');
    setSignin({ email: signup.email, password: '', remember: true });
    setSignup(initialSignUp);
    setTab('signin');
    announce('Account created. Please sign in with your new credentials.');
  };

  const socialAuth = (provider) => announce(`${provider} sign-in is ready to connect to your identity provider.`);
  const updateSignIn = (key, value) => setSignin((current) => ({ ...current, [key]: value }));
  const updateSignUp = (key, value) => setSignup((current) => ({ ...current, [key]: value }));

  return (
    <main className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 lg:grid lg:grid-cols-[45%_55%]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#132b62] to-[#1E3A8A] px-6 py-8 text-white sm:px-10 lg:flex lg:min-h-screen lg:flex-col lg:px-[clamp(2.5rem,5vw,6rem)] lg:py-10">
        <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,.26)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.26)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="relative mx-auto flex w-full max-w-xl items-center justify-between lg:mx-0">
          <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-blue-700 shadow-lg"><Truck className="h-5 w-5" /></div><span className="text-lg font-bold tracking-tight">TransitOps</span></div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-50"><ShieldCheck className="h-3.5 w-3.5" />Enterprise Ready</span>
        </div>
        <div className="relative mx-auto mt-14 w-full max-w-xl lg:mx-0 lg:mt-auto lg:pb-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">Operations, in motion</p>
          <h1 className="max-w-lg text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Move Freight Smarter</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-blue-100/80">Real-time fleet operations, route optimization, and shipment tracking from a single platform.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">{features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}</div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-slate-950/20 p-4 backdrop-blur-sm"><p className="text-2xl font-semibold">98.4%</p><p className="mt-1 text-xs text-blue-100/70">On-time delivery rate</p></div>
            <div className="rounded-2xl border border-white/15 bg-slate-950/20 p-4 backdrop-blur-sm"><p className="text-2xl font-semibold">24/7</p><p className="mt-1 flex items-center gap-1 text-xs text-blue-100/70"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Last synced 2 min ago</p></div>
          </div>
        </div>
        <p className="relative mx-auto mt-10 w-full max-w-xl text-xs text-blue-100/60 lg:mx-0 lg:mt-auto">Trusted by modern logistics teams</p>
      </section>

      <section className="flex min-h-[680px] items-center justify-center px-4 py-10 sm:px-8 lg:min-h-screen lg:px-10">
        <AuthCard>
          <div className="mb-7"><h2 className="text-2xl font-semibold tracking-tight">{tab === 'signin' ? 'Welcome back' : 'Create your workspace'}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{tab === 'signin' ? 'Sign in to manage every move with confidence.' : 'Start building a more connected operation today.'}</p></div>
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Authentication options">
            {['signin', 'signup'].map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => setTab(item)} className={`relative rounded-lg px-3 py-2.5 text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-blue-500 ${tab === item ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{item === 'signin' ? 'Sign In' : 'Create Account'}</button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}>
              {tab === 'signin' ? <form className="space-y-4" onSubmit={submitSignIn}>
                <InputField label="Company Email" icon={Mail} type="email" value={signin.email} onChange={(e) => updateSignIn('email', e.target.value)} placeholder="you@company.com" aria-label="Company email" autoComplete="email" required />
                <InputField label="Password" type="password" value={signin.password} onChange={(e) => updateSignIn('password', e.target.value)} placeholder="Enter your password" aria-label="Password" autoComplete="current-password" required />
                <div className="flex items-center justify-between gap-3 text-sm"><label className="flex cursor-pointer items-center gap-2 text-slate-600"><input type="checkbox" checked={signin.remember} onChange={(e) => updateSignIn('remember', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />Remember me</label><button type="button" onClick={() => announce('Password reset instructions would be sent to your company email.')} className="font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Forgot password?</button></div>
                <SubmitButton loading={loading} success={success} label="Access Dashboard" />
              </form> : <form className="space-y-3.5" onSubmit={submitSignUp}>
                <InputField label="Full Name" value={signup.name} onChange={(e) => updateSignUp('name', e.target.value)} placeholder="Alex Morgan" aria-label="Full name" autoComplete="name" required />
                <InputField label="Company Name" value={signup.company} onChange={(e) => updateSignUp('company', e.target.value)} placeholder="Northstar Logistics" aria-label="Company name" autoComplete="organization" required />
                <InputField label="Business Email" icon={Mail} type="email" value={signup.email} onChange={(e) => updateSignUp('email', e.target.value)} placeholder="alex@northstar.com" aria-label="Business email" autoComplete="email" required />
                <InputField label="Password" type="password" value={signup.password} onChange={(e) => updateSignUp('password', e.target.value)} placeholder="Create a secure password" aria-label="Create password" autoComplete="new-password" required /><PasswordStrength password={signup.password} />
                <InputField label="Confirm Password" type="password" value={signup.confirmPassword} onChange={(e) => updateSignUp('confirmPassword', e.target.value)} placeholder="Confirm your password" aria-label="Confirm password" autoComplete="new-password" required />
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-600"><input type="checkbox" checked={signup.terms} onChange={(e) => updateSignUp('terms', e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />I agree to the <a href="#terms" className="font-semibold text-blue-600">Terms</a> and <a href="#privacy" className="font-semibold text-blue-600">Privacy Policy</a>.</label>
                <SubmitButton loading={loading} label="Create TransitOps Account" />
              </form>}
            </motion.div>
          </AnimatePresence>
          <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-slate-200" /><span className="text-xs font-medium text-slate-400">OR CONTINUE WITH</span><span className="h-px flex-1 bg-slate-200" /></div>
          <div className="grid gap-2.5"><SocialButton provider="Google" icon={<GoogleMark />} onClick={() => socialAuth('Google')} /><SocialButton provider="Microsoft" icon={<MicrosoftMark />} onClick={() => socialAuth('Microsoft')} /><SocialButton provider="GitHub" icon={<Github className="h-5 w-5" />} onClick={() => socialAuth('GitHub')} /></div>
          {tab === 'signin' ? <p className="mt-5 text-center text-xs text-slate-400">Demo admin: admin@transitops.com / admin123</p> : null}
        </AuthCard>
      </section>
      <AnimatePresence>{toast ? <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }} role="status" className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl ${toast.type === 'error' ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-emerald-200 bg-white text-slate-700'}`}>{toast.type === 'error' ? <CircleAlert className="h-5 w-5 text-rose-500" /> : <PackageCheck className="h-5 w-5 text-emerald-500" />}{toast.message}</motion.div> : null}</AnimatePresence>
    </main>
  );
};

const SubmitButton = ({ loading, success, label }) => <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={loading || success} className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/25 disabled:cursor-not-allowed disabled:opacity-80">{loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />Working securely…</> : success ? <><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-blue-600"><Check className="h-3.5 w-3.5" /></span>Welcome aboard</> : <>{label}<ChevronRight className="h-4 w-4" /></>}</motion.button>;

export default Login;
