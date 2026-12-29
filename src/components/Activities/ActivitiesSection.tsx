import { Badge, Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import AddActivityDialog from "./AddActivityDialog";
import ListSkeleton from "../ListSkeleton";
import type { ActivitiesSource, Activity } from "./types";

const formatDate = (date: string) => new Date(`${date}T00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

interface ActivitiesSectionProps {
      source: ActivitiesSource;
      activities: Activity[];
      onAdd: (activity: Activity) => Promise<void>;
      loading?: boolean;
      loadFailed?: boolean;
}

/** Shows a list of activities with a form to add one. Where the activities are saved is up to the parent. */
const ActivitiesSection = ({ source, activities: allActivities, onAdd, loading = false, loadFailed = false }: ActivitiesSectionProps) => {
      const activities = [...allActivities].sort((a, b) => b.date.localeCompare(a.date));

      return (
            <Box as="section" aria-labelledby="activities-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="activities-heading" size="xl">
                              My activities
                        </Heading>
                        <AddActivityDialog types={source.activityTypes ?? []} field={source.activityField} onAdd={onAdd} colorPalette={source.colorPalette} />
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

export default ActivitiesSection;
