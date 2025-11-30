// import { BookCard } from "../components/Book";
import { Header } from "../components/Header";
import { RegistrationModal } from "../components/modals/RegistrationModal";
import { ModalProvider } from "../components/modals/ModalProvider";
import { useModal } from "../hooks/useModal";
import "../App.css";
import { AuthModalsManager } from "../components/modals/AutoModalManager";
import { BookList } from "../components/BookList";


export const HomePage = () => {
  const { currentModal, openModal, closeModal } = useModal();
  return (
    <>
      <ModalProvider>
        <Header/>
       <AuthModalsManager />
        <main>
          <section className="book-cards">
            <BookList/>
          </section>
        </main>
        <RegistrationModal
          isOpen={currentModal === "register"}
          onClose={closeModal}
        />
        <button onClick={() => openModal("register")}>Регистрация</button>
      </ModalProvider>
      
      </>
  );
};
