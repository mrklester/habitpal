import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout";
import BookPage from "./pages/BookPage";
import HabitDetailPage from "./pages/HabitDetailPage";
import HabitsPage from "./pages/HabitsPage";
import NotFoundPage from "./pages/NotFoundPage";

const router = createBrowserRouter([
      {
            element: <Layout />,
            children: [
                  { index: true, element: <HabitsPage /> },
                  { path: "habits/:slug", element: <HabitDetailPage /> },
                  { path: "habits/:slug/books/:bookSlug", element: <BookPage /> },
                  { path: "*", element: <NotFoundPage /> },
            ],
      },
]);

const App = () => {
      return <RouterProvider router={router} />;
};

export default App;
