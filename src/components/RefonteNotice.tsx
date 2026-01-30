import type { FC } from "react";

const RefonteNotice: FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md rounded-xl border border-slate-300/70 bg-white/85 px-6 py-8 text-center shadow-sm backdrop-blur-sm">
        <p className="text-xs font-semibold tracking-[0.25em] text-slate-500 mb-4">
          PORTFOLIO EN REFONTE
        </p>
        <h1 className="text-xl font-semibold text-slate-900 mb-3">
          Portfolio momentanément indisponible
        </h1>
        <p className="text-sm text-slate-600 mb-4">
          Je travaille activement sur une refonte complète de mon site pour
          mieux présenter mes projets et mon parcours. Il sera bientôt
          de nouveau disponible.
        </p>
        <p className="text-xs text-slate-500 mb-5">
          En attendant, vous pouvez me contacter directement :
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="mailto:rufinsylvan@outlook.fr"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/sylvan-rufin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-400/70 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default RefonteNotice;