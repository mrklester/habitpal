import type { IconType } from "react-icons";
import type { NotesSource } from "../../components/Notes/types";
import type { Activity } from "./Basketball/types";
import type { Book } from "./Reading/types";

export interface Habit extends NotesSource {
      title: string;
      description: string;
      introduction: string;
      icon: IconType;
      books?: Book[];
      activities?: Activity[];
      activityTypes?: string[];
}
