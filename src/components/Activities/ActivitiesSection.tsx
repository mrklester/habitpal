import { Badge, Box, Button, Flex, Heading, IconButton, Text } from "@chakra-ui/react";
import { LuPencil, LuPlus } from "react-icons/lu";
import ActivityDialog from "./ActivityDialog";
import ImpactBadge from "../Impact/ImpactBadge";
import DayGroups from "../DayGroups";
import ListSkeleton from "../ListSkeleton";
import type { ActivitiesSource, Activity, SavedActivity } from "./types";

interface ActivitiesSectionProps {
      source: ActivitiesSource;
      activities: Activity[];
      onAdd: (activity: Activity) => Promise<void>;
      /** Activities saved in the database get an edit button. */
      onEdit: (activity: SavedActivity) => Promise<void>;
      loading?: boolean;
      loadFailed?: boolean;
}

/** Shows activities grouped by day, with a form to add one. Where the activities are saved is up to the parent. */
const ActivitiesSection = ({ source, activities: allActivities, onAdd, onEdit, loading = false, loadFailed = false }: ActivitiesSectionProps) => {
      const activities = [...allActivities].sort((a, b) => b.date.localeCompare(a.date));

      const formProps = { types: source.activityTypes ?? [], field: source.activityField, colorPalette: source.colorPalette };

      return (
            <Box as="section" aria-labelledby="activities-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="activities-heading" size="xl">
                              My activities
                        </Heading>
                        <ActivityDialog
                              {...formProps}
                              heading="Add an activity"
                              trigger={
                                    <Button colorPalette={source.colorPalette}>
                                          <LuPlus aria-hidden /> Add activity
                                    </Button>
                              }
                              onSave={onAdd}
                        />
                  </Flex>
                  {loading && <ListSkeleton label="Loading your activities" />}
                  {loadFailed && (
                        <Text role="alert" mt="4" color="fg.error">
                              We couldn't load your activities right now. Please try again in a few minutes.
                        </Text>
                  )}
                  {activities.length === 0 && !loading && !loadFailed && (
                        <Text mt="6" color="fg.muted">
                              No activities yet.
                        </Text>
                  )}
                  <DayGroups items={activities} getItemDay={(activity) => activity.date} colorPalette={source.colorPalette}>
                        {(activity) => {
                              const { id } = activity;

                              return (
                                    <>
                                          <Badge borderRadius="full" px="2.5">
                                                {activity.type}
                                          </Badge>
                                          <Flex align="flex-start" justify="space-between" gap="3" mt="2">
                                                <Heading as="h4" size="md" minW="0">
                                                      {activity.drill}
                                                </Heading>
                                                {id !== undefined && (
                                                      <ActivityDialog
                                                            {...formProps}
                                                            heading="Edit activity"
                                                            trigger={
                                                                  <IconButton variant="ghost" size="sm" mt="-1.5" me="-2" flexShrink="0" aria-label={`Edit ${activity.drill}`} title="Edit activity">
                                                                        <LuPencil aria-hidden />
                                                                  </IconButton>
                                                            }
                                                            activity={activity}
                                                            onSave={(changes) => onEdit({ ...changes, id })}
                                                      />
                                                )}
                                          </Flex>
                                          <ImpactBadge impact={activity.impact} />
                                    </>
                              );
                        }}
                  </DayGroups>
            </Box>
      );
};

export default ActivitiesSection;
