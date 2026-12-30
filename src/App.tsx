import { createBrowserRouter, RouterProvider } from "react-router";
import { useIsLoggedIn } from "./api/session";
import Layout from "./components/Layout";
import NotFoundPage from "./components/NotFoundPage";
import LoginPage from "./features/Auth/LoginPage";
import HabitDetailPage from "./features/Habits/HabitDetailPage";
import HabitsPage from "./features/Habits/HabitsPage";
import BookPage from "./features/Habits/Reading/BookPage";
import TodayPage from "./features/Today/TodayPage";

const router = createBrowserRouter(
      [
            {
                  element: <Layout />,
                  children: [
                        { index: true, element: <HabitsPage /> },
                        { path: "today", element: <TodayPage /> },
                        { path: "habits/:slug", element: <HabitDetailPage /> },
                        { path: "habits/:slug/books/:bookId", element: <BookPage /> },
                        { path: "*", element: <NotFoundPage /> },
                  ],
            },
      ],
      // The folder the site is served from, such as /habitpal/ on GitHub Pages.
      { basename: import.meta.env.BASE_URL },
);

const App = () => {
      const isLoggedIn = useIsLoggedIn();

      return isLoggedIn ? <RouterProvider router={router} /> : <LoginPage />;
};

export default App;
