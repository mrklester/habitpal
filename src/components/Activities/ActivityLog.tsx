import { useState } from "react";
import ActivitiesSection from "./ActivitiesSection";
import { loadSavedActivities, saveActivity } from "./savedActivities";
import type { ActivitiesSource, Activity } from "./types";

/** Activities saved in this browser. */
const ActivityLog = ({ source }: { source: ActivitiesSource }) => {
      const [savedActivities, setSavedActivities] = useState(() => loadSavedActivities(source.slug));

      const handleAdd = async (activity: Activity) => {
            setSavedActivities(saveActivity(source.slug, activity));
      };

      return <ActivitiesSection source={source} activities={[...savedActivities, ...(source.activities ?? [])]} onAdd={handleAdd} />;
};

export default ActivityLog;
