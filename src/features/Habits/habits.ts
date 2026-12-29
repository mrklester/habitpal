import { ai } from "./AI/ai";
import { basketball } from "./Basketball/basketball";
import { modeling } from "./Modeling/modeling";
import { reading } from "./Reading/reading";
import { spiritual } from "./Spiritual/spiritual";
import type { Habit } from "./types";

/** All habits, in the order they appear in the menu. */
export const habits: Habit[] = [ai, modeling, reading, spiritual, basketball];
