import Content from "@/components/Content";
import React from "react";
import { Outlet } from "react-router-dom";

interface DefaultLayoutProps {
  children?: React.ReactNode;
}

const DefaultLayout = ({ children }: DefaultLayoutProps = {}) => {
  return (
    <div>
      <Content className="flex-1 w-[700px] mx-auto my-10">
        <Outlet />
        {children}
      </Content>
    </div>
  );
};

export default DefaultLayout;
