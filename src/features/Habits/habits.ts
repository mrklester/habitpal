import { ai } from "./AI/ai";
import { basketball } from "./Basketball/basketball";
import { eggPoultry } from "./EggPoultry/eggPoultry";
import { elder } from "./Elder/elder";
import { games } from "./Games/games";
import { modeling } from "./Modeling/modeling";
import { motor } from "./Motor/motor";
import { music } from "./Music/music";
import { programming } from "./Programming/programming";
import { reading } from "./Reading/reading";
import { spiritual } from "./Spiritual/spiritual";
import { wtw } from "./Wtw/wtw";
import type { Habit } from "./types";

/** All habits, in the order they appear in the menu. */
export const habits: Habit[] = [wtw, elder, spiritual, ai, programming, eggPoultry, modeling, motor, basketball, games, reading, music];
