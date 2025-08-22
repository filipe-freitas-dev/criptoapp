import { createBrowserRouter } from "react-router-dom";
import { Home } from "./pages/home";
import { Details } from "./pages/details/index ";
import { NotFound } from "./pages/notfound/index ";
import { Layout } from "./components/layout";

export const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
        path: '/',
        element: <Home/>
      },
      {
        path: '/details/:crypto',
        element: <Details/>
      },
      {
        path: '*',
        element: <NotFound/>
      },
    ]
  }
])