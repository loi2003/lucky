import UserPage from "./pages/UserPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const isAdmin =
    new URLSearchParams(window.location.search).get("admin") === "true";

  return isAdmin ? <AdminPage /> : <UserPage />;
}