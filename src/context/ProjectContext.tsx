import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { ProjectId } from '../types';

interface ProjectContextValue {
  selectedProjectId: ProjectId;
  setSelectedProjectId: (projectId: ProjectId) => void;
}

const ProjectContext = createContext<ProjectContextValue | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId>('coffee-atlas-commercialization');

  const value = useMemo(
    () => ({ selectedProjectId, setSelectedProjectId }),
    [selectedProjectId],
  );

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProject() {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error('useProject must be used within ProjectProvider');
  }

  return context;
}
