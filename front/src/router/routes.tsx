import { createBrowserRouter } from "react-router-dom";
import { Login } from "../pages/auth/Login";
import { Register } from "../pages/auth/Register";
import { AdminLayout } from "../pages/admin/components/AdminLayout";
import { Admin } from "../pages/admin/components/admin";
import { AddMovie } from "../pages/admin/components/addMovie/AddMovie";
import { ProtectedRoute } from "./protectedRoute";
import { Movies } from "../pages/admin/components/movies/Movies";
import { Users } from "../pages/admin/components/users/Users";
import { Cinemas } from "../pages/admin/components/cinemas/Cinemas";
import { AddCinema } from "../pages/admin/components/addCinema/AddCinema";
import { Screenings } from "../pages/admin/components/screenings/Screenings";
import { AddScreening } from "../pages/admin/components/screenings/components/AddScreening";
import { NotFound } from "../pages/not-found";
import Home from "../pages/home";
import { MovieList } from "../pages/movies";
import { CinemasList } from "../pages/cinemas";
import { Tickets } from "../pages/tickets";
import { MyTickets } from "../pages/my-tickets";
import Checkout from "../pages/checkout";
import { MyFavorites } from "../pages/favorites";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    element: <ProtectedRoute role="ADMIN" />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <Admin /> },
          { path: "movies/add", element: <AddMovie /> },
          {
            path: "movies",
            element: <Movies />,
          },
          {
            path: "users",
            element: <Users />,
          },
          {
            path: "cinemas",
            element: <Cinemas />,
          },
          {
            path: "cinemas/add",
            element: <AddCinema />,
          },
          {
            path: "screenings",
            element: <Screenings />,
          },
          {
            path: "screenings/add",
            element: <AddScreening />,
          },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute role="USER" />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "movies",
        element: <MovieList />,
      },
      {
        path: "cinemas",
        element: <CinemasList />,
      },
      {
        path: "book-tickets",
        element: <Tickets />,
      },
      {
        path: "tickets",
        element: <MyTickets />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "favorites",
        element: <MyFavorites/>
      }
    ],
  },
]);
