import { useState } from "react";
import ActivitiesSection from "../../../components/Activities/ActivitiesSection";
import { loadSavedActivities } from "../../../components/Activities/savedActivities";
import type { ActivitiesSource, Activity, SavedActivity } from "../../../components/Activities/types";
import { useAddBasketballActivity, useBasketballActivities, useUpdateBasketballActivity } from "../../../hooks/BasketballRepository";

/** The Basketball habit's activities, saved in the database. */
const BasketballActivities = ({ source }: { source: ActivitiesSource }) => {
      const { data = [], isPending, isLoadingError } = useBasketballActivities();
      const { mutateAsync: addActivity } = useAddBasketballActivity();
      const { mutateAsync: updateActivity } = useUpdateBasketballActivity();
      // Activities saved in this browser before they were stored in the database.
      const [olderActivities] = useState(() => loadSavedActivities(source.slug));

      const handleAdd = async (activity: Activity) => {
            await addActivity(activity);
      };

      const handleEdit = async (activity: SavedActivity) => {
            await updateActivity(activity);
      };

      return <ActivitiesSection source={source} activities={[...data, ...olderActivities]} onAdd={handleAdd} onEdit={handleEdit} loading={isPending} loadFailed={isLoadingError} />;
};

export default BasketballActivities;
