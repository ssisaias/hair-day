import { Outlet } from "react-router";
import Sidebar from "../core-components/sidebar";
import MainContent from "../core-components/main-content";
import LayoutSkeleton from "../core-components/layout-skeleton";
import Logo from "../assets/images/logo.svg?react";
import useFontsReady from "../hooks/use-fonts-ready";

export default function LayoutMain() {
  const fontsReady = useFontsReady();

  if (!fontsReady) {
    return <LayoutSkeleton />;
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <div className="flex w-full flex-col bg-gray-700 md:w-[min(100%,26rem)] md:shrink-0">
        <Logo className="w-[8.6875rem] shrink-0" />
        <Sidebar />
      </div>
      <MainContent>
        <Outlet />
      </MainContent>
    </div>
  );
}
