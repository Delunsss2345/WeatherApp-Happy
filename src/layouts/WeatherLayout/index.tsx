import Content from "@/components/Content";
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import React from "react";

interface WeatherLayoutProps {
  location?: string;
  headerProps?: {
    showTime?: boolean;
    showDate?: boolean;
    className?: string;
  };
  contentProps?: {
    temp?: number | string;
    feelsLike?: number | string;
    summary?: string;
    wind?: string;
    humidity?: string;
    daily?: Array<{
      day: string;
      temp: number | string;
      note: string;
    }>;
    className?: string;
  };
  sideBarProps?: {
    temp?: number | string;
    summary?: string;
    wind?: string;
    humidity?: string;
    hourly?: Array<{
      time: string;
      temp: number | string;
      note: string;
    }>;
    className?: string;
  };
  children?: React.ReactNode;
}

const WeatherLayout = ({
  location,
  headerProps = {},
  contentProps = {},
  sideBarProps = {},
  children,
}: WeatherLayoutProps) => {
  return (
    <div className="flex h-screen w-screen items-center bg-gradient-to-br from-bgLight via-bgDark to-bgDark">
      <div className="flex mx-auto sm:w-[1280px] h-fit gap-12 bg-white p-6 rounded-xl">
        <div className="flex-1 sm:flex flex-col content-between hidden ">
          <Header location={location} {...headerProps} />
          <Content
            className="flex-1 flex flex-col justify-center"
            {...contentProps}
          >
            {children}
          </Content>
        </div>

        <div className="w-80 p-6 sm:border-l border-border">
          <SideBar {...sideBarProps} />
        </div>
      </div>
    </div>
  );
};

export default WeatherLayout;
