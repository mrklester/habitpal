import { LuBookOpen } from "react-icons/lu";
import type { Habit } from "../types";
import BookList from "./BookList";

export const reading: Habit = {
      slug: "reading",
      title: "Reading",
      description: "Make time for a good book",
      introduction: "Set aside a quiet moment for a good book, even just a few pages a day.",
      icon: LuBookOpen,
      colorPalette: "blue",
      booksComponent: BookList,
};
