import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout";
import NotFoundPage from "./components/NotFoundPage";
import HabitDetailPage from "./features/Habits/HabitDetailPage";
import HabitsPage from "./features/Habits/HabitsPage";
import BookPage from "./features/Habits/Reading/BookPage";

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
