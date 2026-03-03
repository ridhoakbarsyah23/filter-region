import { createBrowserRouter } from "react-router-dom";
import RegionPage, { regionLoader } from "./pages/RegionPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RegionPage />,
    loader: regionLoader,
  },
]);

export default router;