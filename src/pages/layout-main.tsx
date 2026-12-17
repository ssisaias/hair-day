import { Outlet } from "react-router";
import Sidebar from "../core-components/sidebar";
import MainContent from "../core-components/main-content";
import Logo from "../assets/images/logo.svg?react";

export default function LayoutMain() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-4 px-4 py-6 md:gap-6">
      <Logo className="max-w-54" />
      <div className="flex flex-col items-stretch gap-4 md:flex-row md:items-start md:gap-6">
        <Sidebar />
        <MainContent>
          <Outlet />
        </MainContent>
      </div>
    </div>
  );
}
