import { Code2, Database, Globe2, MessageSquareCode, UploadCloud } from 'lucide-react';
import { projects } from '../data/mockData';
import { ProjectCard } from '../components/ProjectCard';

const devCards = [
  { title: 'Coffee Atlas Google Login', icon: Globe2, summary: 'Authentication UX and redirect behavior design review.' },
  { title: 'Coffee Atlas photo upload', icon: UploadCloud, summary: 'Image selection, upload state, moderation, and storage path flow.' },
  { title: 'Insurance policy PDF search MVP', icon: Database, summary: 'Searchable ingestion and retrieval concept for policy documents.' },
  { title: 'BankDiary partnership landing page', icon: Code2, summary: 'Conversion-focused page for institutional lead capture and trust.' },
  { title: 'AI consultation chatbot', icon: MessageSquareCode, summary: 'Conversational guidance surface for lead qualification and support.' },
];

export function RndPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Engineering & Systems</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">R&D / CTO</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Development priorities across web apps, automation systems, search tools, and AI interfaces.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {devCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
              <div className="rounded-2xl bg-navy-50 p-3 text-navy-700 w-fit">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.summary}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {projects.filter((project) => ['Coffee Atlas photo upload feature', 'Insurance policy PDF search MVP'].includes(project.name)).map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}
