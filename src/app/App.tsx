import { RouterProvider } from "react-router-dom";
import "./App.css";
import { router } from "@/appRoutes/routes";
import { AppProvider } from "@/providers/AppProvider";

function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

export default App;
