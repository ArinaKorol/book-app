import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ModalProvider } from "./components/modals/ModalProvider";
import { HomePage } from './pages/HomePage';
import { ProfilePage } from "./pages/ProfilePage";

function App() {
  return (
    <ModalProvider>
      <BrowserRouter>
        <Routes >
          <Route path="/" element={<HomePage/>}/>
          <Route path="profile" element={<ProfilePage/>}/>
        </Routes>
      </BrowserRouter>
     </ModalProvider>
  );
}

export default App;
