import React from "react";
import { observer } from "mobx-react-lite";
import { useModal } from "../../../hooks/useModal";
import { RegistrationModal } from "../../modals/RegistrationModal";

export const RegisterForm: React.FC = observer(() => {
    const { currentModal, openModal, closeModal } = useModal();

    const handleSwitchToLogin = () => {
        openModal('login');
    };

    return (
        <>
            <RegistrationModal
                isOpen={currentModal === "register"}
                onClose={closeModal}
                onSwitchToLogin={handleSwitchToLogin}
            />
            
            <div className="authForm">
                <h2>Регистрация</h2>
                <p>Для регистрации нажмите кнопку ниже</p>
                <button 
                    className="authFormBtn" 
                    onClick={() => openModal("register")}
                >
                    Зарегистрироваться
                </button>
            </div>
        </>
    );
})