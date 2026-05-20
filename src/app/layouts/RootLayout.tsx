import { Outlet } from "react-router";
import Toast from "../components/Toast";

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white dark">
      <Toast />
      <Outlet />
    </div>
  );
}
