import { Link } from "react-router-dom";
import * as R from "@/constants/routes";

export default function AuthShell({
  role,
  title,
  subtitle,
  accent = "primary",
  children,
  sideTitle,
  sideDescription,
}) {
  const accentMap = {
    primary: "from-primary-700 to-primary-900",
    teal: "from-teal-600 to-primary-900",
    dark: "from-neutral-800 to-black",
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-card-lg lg:grid-cols-2">
        <div
          className={`hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br text-white ${accentMap[accent] || accentMap.primary}`}
        >
          <div>
            <p className="inline-block rounded-full border border-white/30 px-3 py-1 text-xs uppercase tracking-wider">
              CareMate {role}
            </p>
            <h2 className="mt-4 text-3xl font-bold">{sideTitle}</h2>
            <p className="mt-3 text-sm text-white/80">{sideDescription}</p>
          </div>
          <div className="space-y-2 text-sm text-white/85">
            <p>Secure role-based access</p>
            <p>Workflow-driven healthcare operations</p>
            <p>Trusted patient and nurse coordination</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <Link to={R.LANDING} className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-primary-700 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                <rect x="10" y="3" width="4" height="18" rx="1" fill="white" />
                <rect x="3" y="10" width="18" height="4" rx="1" fill="white" />
              </svg>
            </div>
            <span className="text-lg font-bold text-primary-800">CareMate</span>
          </Link>
          <h1 className="text-3xl font-bold text-neutral-900">{title}</h1>
          <p className="mt-2 text-sm text-neutral-500">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
}
