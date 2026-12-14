import { Outlet } from "react-router";
import Sidebar from "../core-components/sidebar";
import MainContent from "../core-components/main-content";
import Logo from "../assets/images/logo.svg?react";

export default function LayoutMain() {
  return (
    <>
      <Logo className="max-w-54" />
      <Sidebar />
      <MainContent>
        <Outlet />
      </MainContent>
    </>
  );
}
