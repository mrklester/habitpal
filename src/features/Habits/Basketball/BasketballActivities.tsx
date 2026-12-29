import { useState } from "react";
import ActivitiesSection from "../../../components/Activities/ActivitiesSection";
import { loadSavedActivities } from "../../../components/Activities/savedActivities";
import type { ActivitiesSource, Activity } from "../../../components/Activities/types";
import { useAddBasketballActivity, useBasketballActivities } from "../../../hooks/BasketballRepository";

/** The Basketball habit's activities, saved in the database. */
const BasketballActivities = ({ source }: { source: ActivitiesSource }) => {
      const { data = [], isPending, isLoadingError } = useBasketballActivities();
      const { mutateAsync: addActivity } = useAddBasketballActivity();
      // Activities saved in this browser before they were stored in the database.
      const [olderActivities] = useState(() => loadSavedActivities(source.slug));

      const handleAdd = async (activity: Activity) => {
            await addActivity(activity);
      };

      return <ActivitiesSection source={source} activities={[...data, ...olderActivities]} onAdd={handleAdd} loading={isPending} loadFailed={isLoadingError} />;
};

export default BasketballActivities;
