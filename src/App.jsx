import { Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";  
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Write from "./pages/Write";
import Single from "./pages/Single";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import './style.scss';

const Layout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/edit/:id", element: <Write /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/write", element: <Write /> },
      { path: "/post/:id", element: <Single /> },
    ],
  },
  
]);

function App() {
  return (
    <div className="app">
      <div className="container">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}

export default App;
