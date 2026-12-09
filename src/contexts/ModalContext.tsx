import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Project } from '../types';
import type { ReactNode } from 'react';

type ModalKind = null | { type: 'portrait'; trigger: Element | null } | { type: 'project'; project: Project; trigger: Element | null };

interface ModalContextType {
  modal: ModalKind;
  openPortraitModal: (trigger: Element | null) => void;
  openProjectModal: (project: Project, trigger: Element | null) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalKind>(null);

  const openPortraitModal = useCallback((trigger: Element | null) => {
    setModal({ type: 'portrait', trigger });
  }, []);

  const openProjectModal = useCallback((project: Project, trigger: Element | null) => {
    setModal({ type: 'project', project, trigger });
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  const value = useMemo<ModalContextType>(
    () => ({ modal, openPortraitModal, openProjectModal, closeModal }),
    [modal]
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within ModalProvider');
  return ctx;
}
