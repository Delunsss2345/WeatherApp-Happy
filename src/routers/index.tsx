import Weather from "@/pages/Weather";
import type { RouteObject } from "react-router-dom";
const routes: RouteObject[] = [
  {
    path: "/",
    element: <Weather />,
  },
];
export default routes;
