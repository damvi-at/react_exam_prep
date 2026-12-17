import { type RouteObject, useRoutes } from "react-router-dom";
import MenuBar from "./MenuBar";
import Library from "../exercicis/1/Library";
import Stopwatch from "../exercicis/2/Stopwatch";
import Exercici3 from "../exercicis/3/Exercici3";
import UserDirectory from "../exercicis/4/UserDirectory";
import TicketShop from "../exercicis/5/TicketShop";
import PostManager from "../exercicis/6/PostManager";
const routesConfig: RouteObject[] = [
  {
    path: "/",
    element: <MenuBar />,
    children: [
      {
        index: true,
        element: <Library />,
      },
      {
        path: "/ex2",
        element: <Stopwatch />,
      },
      {
        path: "/ex3",
        element: <Exercici3 />,
      },
      {
        path: "/ex4",
        element: <UserDirectory />,
      },
      {
        path: "/ex5",
        element: <TicketShop />,
      },
      {
        path: "/ex6",
        element: <PostManager />,
      },
    ],
  },
];
function Routes() {
  const element = useRoutes(routesConfig);
  return element;
}
export default Routes;
