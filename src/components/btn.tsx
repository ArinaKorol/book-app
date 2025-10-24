import { useModal } from "../context";

export const SomeExistingComponent: React.FC = () => {
  const { openModal } = useModal();

  return (
    <div>
      {/* Другой контент */}
      <button 
        onClick={openModal}
        style={{
          padding: "10px 20px",
          backgroundColor: "#6f73c0",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Зарегистрироваться
      </button>
    </div>
  );
};