import ActivitiesSection from "../../components/Activities/ActivitiesSection";
import type { ActivitiesSource, Activity, SavedActivity } from "../../components/Activities/types";
import { useAddHabitActivity, useHabitActivities, useUpdateHabitActivity } from "../../hooks/HabitRepository";

/** The activities of any habit that uses the shared activities table. */
const HabitActivities = ({ source }: { source: ActivitiesSource }) => {
      const { data = [], isPending, isLoadingError } = useHabitActivities(source.slug);
      const { mutateAsync: addActivity } = useAddHabitActivity(source.slug);
      const { mutateAsync: updateActivity } = useUpdateHabitActivity(source.slug);

      const handleAdd = async (activity: Activity) => {
            await addActivity(activity);
      };

      const handleEdit = async (activity: SavedActivity) => {
            await updateActivity(activity);
      };

      return <ActivitiesSection source={source} activities={data} onAdd={handleAdd} onEdit={handleEdit} loading={isPending} loadFailed={isLoadingError} />;
};

export default HabitActivities;
