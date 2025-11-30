import React from 'react';
import { useModal } from '../../hooks/useModal';
import { LoginModal } from './LoginModal'; 
import { RegistrationModal } from './RegistrationModal';

export const AuthModalsManager: React.FC = () => {
  const { currentModal, openModal, closeModal } = useModal();

  return (
    <>
      <LoginModal
        isOpen={currentModal === 'login'}
        onClose={closeModal}
        onSwitchToRegister={() => openModal('register')}
      />
      <RegistrationModal
        isOpen={currentModal === 'register'}
        onClose={closeModal}
        onSwitchToLogin={() => openModal('login')}
      />
    </>
  );
};