import type { ComponentType } from "react";
import type { IconType } from "react-icons";
import type { ActivitiesSource } from "../../components/Activities/types";
import type { NotesSource } from "../../components/Notes/types";
import type { Book } from "./Reading/types";

export interface Habit extends NotesSource, ActivitiesSource {
      title: string;
      description: string;
      introduction: string;
      icon: IconType;
      books?: Book[];
      /** Replaces the default activities section, for habits that don't save their activities in this browser. */
      activitiesComponent?: ComponentType<{ source: ActivitiesSource }>;
      /** Replaces the default notes section, for habits that don't save their notes in this browser. */
      notesComponent?: ComponentType<{ source: NotesSource }>;
}
