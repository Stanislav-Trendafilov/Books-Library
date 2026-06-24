import { BrowserRouter, Route, Routes } from "react-router";
import { PageSidebar } from "./components/PageSidebar/pageSidebar";
import "./index.css";
import { BookLibrary } from "./components/BookLibrary/BookLibrary";
import { LoginPage } from "./components/LoginPage/loginPage";
import { useEffect, useState } from "react";
import { authService } from "./services/AuthService";
import { BookInfo } from "./components/BookInfo/BookInfo";
import { MyAccount } from "./components/MyAccount/MyAccount";
import { MyBooks } from "./components/MyBooks/MyBooks";
import { ThemeSelector } from "./components/ThemeSelector/themeSelector";
import { PageNotFound } from "./components/StatusPage/pageNotFound";
import { RegisterPage } from "./components/RegisterPage/RegisterPage";
import { PublicOutlet } from "./components/Outlets/PublicOutlet";
import { PrivateOutlet } from "./components/Outlets/PrivateOutlet";

export function App() {
  const [user, setUser] = useState(authService.getCurrentUser());

  useEffect(() => {
    authService.setHandler(setUser);
    const saved = localStorage.getItem("theme") || "basic";
    document.body.classList.add(saved);
  }, []);

  return (
    <BrowserRouter>
      <PageSidebar user={user} />
      <Routes>
        <Route element={<PublicOutlet user={user} />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route path="/" element={<BookLibrary />} />
        <Route path="/books" element={<BookLibrary />} />
        <Route path="/settings" element={<ThemeSelector />} />

        <Route element={<PrivateOutlet user={user} />}>
          <Route path="/myAccount" element={<MyAccount />} />
          <Route path="/myBooks" element={<MyBooks />} />
          <Route path="/books/:id" element={<BookInfo />} />
        </Route>

        <Route path="*" element={<PageNotFound error="Page Not Found" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
