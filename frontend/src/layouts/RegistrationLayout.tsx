import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/volunteerconnect-logo.png";

type RegistrationLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  wide?: boolean;
  compact?: boolean;
};

export function RegistrationLayout({
  title,
  subtitle,
  children,
  wide = false,
  compact = false,
}: RegistrationLayoutProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 px-4 py-8 text-slate-900 sm:px-6">
      <div className={"mx-auto w-full " + (wide ? "max-w-5xl" : "max-w-2xl")}>
        <section
          className={
            "overflow-hidden rounded-2xl border border-blue-100 bg-white/95 shadow-xl shadow-blue-100/50 " +
            (wide ? "p-4 sm:p-6" : "p-6 sm:p-10")
          }
        >
          {!compact && (
            <div className="mb-8 text-center">
              <Link to="/" className="mx-auto mb-2 inline-block" aria-label="VolunteerConnect, accueil">
                <img src={logo} alt="VolunteerConnect"
                  className={(wide ? "w-72 sm:w-80" : "w-56 sm:w-64") + " h-auto object-contain mix-blend-multiply"} />
              </Link>
              <h1 className={(wide ? "text-3xl sm:text-4xl" : "text-3xl") + " font-extrabold tracking-tight text-slate-950"}>
                {title}
              </h1>
              <p className={(wide ? "mt-4 max-w-3xl text-lg" : "mt-3 max-w-lg text-sm") + " mx-auto leading-6 text-slate-600"}>
                {subtitle}
              </p>
            </div>
          )}
          {children}
        </section>
      </div>
    </main>
  );
}
