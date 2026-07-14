import { ToastContainer } from "react-toastify";
import { Home } from "./pages/home";

export default function App() {
  return (
    <>
      <Home />
      <ToastContainer
        position="top-right"
        autoClose={3500}
        theme="dark"
        toastClassName="custom-toast"
        progressClassName="custom-toast-progress"
      />
    </>
  );
}
