import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import B2_Student from "../components/B2_Student";
import B1_Product from "../components/B1_Product";
import B3_StudentDetail from "../components/B3_StudentDetail";
import B4_studentDetails from "../components/B4_studentDetails";
import B5_PrivateRouter from "../components/B5_PrivateRouter";
import B5_Login from "../components/B5_Login";
import B5_Account from "../components/B5_Account";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/product/:id", element: <B1_Product /> },
  { path: "/student/:name", element: <B2_Student /> },
  { path: "/studentDetail", element: <B3_StudentDetail /> },
  { path: "/b4_studentDetails", element: <B4_studentDetails /> },

  { path: "/login", element: <B5_Login /> },

  {
    element: <B5_PrivateRouter/>,
    children: [
      {
        path: "/account",
        element: <B5_Account />,
      },
    ],
  },
]);
