import { createContext} from 'react';
type ModalName = 'login' | 'createBook' | 'register' | 'settings' | null;

interface ModalContextType {
  currentModal: ModalName;
  openModal: (modalName: ModalName) => void;
  closeModal: () => void;
}

export const ModalContext = createContext<ModalContextType | undefined>(undefined);


