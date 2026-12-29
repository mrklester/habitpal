import { Badge, Box, Button, Flex, Heading, IconButton, Stack, Text } from "@chakra-ui/react";
import { LuPencil, LuPlus } from "react-icons/lu";
import ActivityDialog from "./ActivityDialog";
import ImpactBadge from "../Impact/ImpactBadge";
import ListSkeleton from "../ListSkeleton";
import type { ActivitiesSource, Activity, SavedActivity } from "./types";

const formatDate = (date: string) => new Date(`${date}T00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

interface ActivitiesSectionProps {
      source: ActivitiesSource;
      activities: Activity[];
      onAdd: (activity: Activity) => Promise<void>;
      /** Activities saved in the database get an edit button. */
      onEdit: (activity: SavedActivity) => Promise<void>;
      loading?: boolean;
      loadFailed?: boolean;
}

/** Shows a list of activities with a form to add one. Where the activities are saved is up to the parent. */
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
                  <Stack as="ul" listStyleType="none" mt="4" gap="3">
                        {activities.map((activity, index) => {
                              const { id } = activity;

                              return (
                                    <Box as="li" key={id ?? `browser-${activities.length - index}`} colorPalette={source.colorPalette} p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl" overflowWrap="anywhere">
                                          <Flex align="center" justify="space-between" gap="3">
                                                <Badge borderRadius="full" px="2.5">
                                                      {activity.type}
                                                </Badge>
                                                <Text textStyle="sm" color="fg.muted">
                                                      {formatDate(activity.date)}
                                                </Text>
                                          </Flex>
                                          <Flex align="flex-start" justify="space-between" gap="3" mt="2">
                                                <Heading as="h3" size="md" minW="0">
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
                                    </Box>
                              );
                        })}
                  </Stack>
            </Box>
      );
};

export default ActivitiesSection;
