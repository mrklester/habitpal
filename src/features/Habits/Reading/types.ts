import type { HabitNote } from "../../../components/Notes/types";

export interface Book {
      slug: string;
      title: string;
      author: string;
      lastPage: number;
      notes: HabitNote[];
}
