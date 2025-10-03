import AppLoader from "./app/components/ui/hoc/appLoader";
import MiddleSidebar from "./app/components/ui/middleSidebar";
import MainPage from "./app/pages/mainPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <AppLoader>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="chat/:chatId" element={<MainPage />} />
          <Route path="/home" element={<MiddleSidebar />} />
        </Routes>
      </AppLoader>
    </BrowserRouter>
  );
}

export default App;
