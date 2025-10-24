import React, { createContext, useContext, useState } from 'react';

export type ModalType = "registration" | "login" | "profile" | null;

interface ModalContextType {
  currentModal: ModalType;
  openModal: (type: ModalType) => void;
  closeModal: () => void;
  isOpen: (type: ModalType) => boolean;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentModal, setCurrentModal] = useState<ModalType>(null);

  const openModal = (type: ModalType) => {
    setCurrentModal(type);
  };

  const closeModal = () => {
    setCurrentModal(null);
  };

  const isOpen = (type: ModalType) => currentModal === type;

  return (
    <ModalContext.Provider value={{
      currentModal,
      openModal,
      closeModal,
      isOpen
    }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
};