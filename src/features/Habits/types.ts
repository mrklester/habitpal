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
}
