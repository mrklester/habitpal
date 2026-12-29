import type { ComponentType } from "react";
import type { IconType } from "react-icons";
import type { ActivitiesSource } from "../../components/Activities/types";
import type { NotesSource } from "../../components/Notes/types";

export interface Habit extends NotesSource, ActivitiesSource {
      title: string;
      description: string;
      introduction: string;
      icon: IconType;
      /** Shows the habit's books. Leave out for habits without books. */
      booksComponent?: ComponentType<{ habit: Habit }>;
      /** Shows the habit's activities. Leave out for habits without activities. */
      activitiesComponent?: ComponentType<{ source: ActivitiesSource }>;
      /** Shows the habit's notes. Leave out for habits without notes. */
      notesComponent?: ComponentType<{ source: NotesSource }>;
}
