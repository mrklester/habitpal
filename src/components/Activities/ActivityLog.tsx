import { Badge, Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";
import AddActivityDialog from "./AddActivityDialog";
import { loadSavedActivities, saveActivity } from "./savedActivities";
import type { ActivitiesSource, Activity } from "./types";

const formatDate = (date: string) => new Date(`${date}T00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

const ActivityLog = ({ source }: { source: ActivitiesSource }) => {
      const [savedActivities, setSavedActivities] = useState(() => loadSavedActivities(source.slug));
      const activities = [...savedActivities, ...(source.activities ?? [])].sort((a, b) => b.date.localeCompare(a.date));

      const handleAdd = (activity: Activity) => setSavedActivities(saveActivity(source.slug, activity));

      return (
            <Box as="section" aria-labelledby="activities-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="activities-heading" size="xl">
                              My activities
                        </Heading>
                        <AddActivityDialog types={source.activityTypes ?? []} field={source.activityField} onAdd={handleAdd} colorPalette={source.colorPalette} />
                  </Flex>
                  <Stack as="ul" listStyleType="none" mt="4" gap="3">
                        {activities.map((activity, index) => (
                              <Box as="li" key={index} p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl" overflowWrap="anywhere">
                                    <Flex align="center" justify="space-between" gap="3">
                                          <Badge borderRadius="full" px="2.5">
                                                {activity.type}
                                          </Badge>
                                          <Text textStyle="sm" color="fg.muted">
                                                {formatDate(activity.date)}
                                          </Text>
                                    </Flex>
                                    <Heading as="h3" size="md" mt="2">
                                          {activity.drill}
                                    </Heading>
                              </Box>
                        ))}
                  </Stack>
            </Box>
      );
};

export default ActivityLog;
