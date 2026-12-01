import { Navigate, useRoutes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import HomeLayout from "./components/Layout/HomeLayout";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import RegisterDetailsPage from "./pages/auth/RegisterDetailsPage";
import WelcomePage from "./pages/home/WelcomePage";
import InfoModal from "./pages/home/InfoModal";
import TodosPage from "./pages/todos/TodosPage";
import PostsPage from "./pages/posts/PostsPage";
import AlbumsPage from "./pages/albums/AlbumsPage";
import AlbumPhotosPage from "./pages/albums/AlbumPhotosPage";
import NotFoundPage from "./pages/NotFoundPage";


const routes = [
  { path: "/", element: <Navigate to="/login" replace /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/register/details", element: <RegisterDetailsPage /> },
  {
    path: "/users/:username",
    element: <ProtectedRoute />,
    children: [
      {
        element: <HomeLayout />,
        children: [
          { index: true, element: <WelcomePage /> },
          {
            path: "info",
            element: (
              <>
                <WelcomePage />
                <InfoModal />
              </>
            ),
          },
          { path: "todos", element: <TodosPage /> },
          { path: "posts", element: <PostsPage key="mine" scope="mine" /> },
          { path: "posts/all", element: <PostsPage key="all" scope="all" /> },
          { path: "albums", element: <AlbumsPage /> },
          { path: "albums/:albumId", element: <AlbumPhotosPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
];

export default function App() {
  return useRoutes(routes);
}