import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Certification, Project } from '../types';
import type { ReactNode } from 'react';

type ModalKind =
  | null
  | { type: 'portrait'; trigger: Element | null }
  | { type: 'project'; project: Project; trigger: Element | null }
  | { type: 'certification'; certification: Certification; trigger: Element | null };

interface ModalContextType {
  modal: ModalKind;
  openPortraitModal: (trigger: Element | null) => void;
  openProjectModal: (project: Project, trigger: Element | null) => void;
  openCertificationModal: (certification: Certification, trigger: Element | null) => void;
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

  const openCertificationModal = useCallback(
    (certification: Certification, trigger: Element | null) => {
      setModal({ type: 'certification', certification, trigger });
    },
    []
  );

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  const value = useMemo<ModalContextType>(
    () => ({ modal, openPortraitModal, openProjectModal, openCertificationModal, closeModal }),
    [modal, openCertificationModal]
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within ModalProvider');
  return ctx;
}
