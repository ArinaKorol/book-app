import React, { useState } from 'react';
import { ModalContext } from '../../context/ModalContext';

type ModalName = 'createBook' | 'register' | 'settings' | 'login' | null;

interface ModalProviderProps {
  children: React.ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [currentModal, setCurrentModal] = useState<ModalName>(null);

  const openModal = (modalName: ModalName) => setCurrentModal(modalName);
  const closeModal = () => setCurrentModal(null);

  return (
    <ModalContext.Provider value={{ currentModal, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
};