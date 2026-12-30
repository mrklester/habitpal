import { Box, Button, Flex, Heading, IconButton, Skeleton, Text } from "@chakra-ui/react";
import { LuPencil, LuTarget } from "react-icons/lu";
import { useHabitGoals, useSaveHabitGoal } from "../../hooks/GoalRepository";
import GoalDialog from "./GoalDialog";
import type { Habit } from "./types";

/** The habit's goal, with a button to set or change it. */
const HabitGoal = ({ habit }: { habit: Habit }) => {
      const { data: goals, isPending, isLoadingError } = useHabitGoals();
      const { mutateAsync: saveGoal } = useSaveHabitGoal(habit.slug);
      const goal = goals?.find((item) => item.habitSlug === habit.slug)?.goal;

      const handleSave = async (newGoal: string) => {
            await saveGoal(newGoal);
      };

      return (
            <Box as="section" aria-labelledby="goal-heading" mt="6" p={{ base: "4", md: "5" }} bg="colorPalette.subtle" borderRadius="2xl" overflowWrap="anywhere">
                  <Flex align="center" justify="space-between" gap="3">
                        <Flex align="center" gap="2" color="colorPalette.fg">
                              <LuTarget aria-hidden />
                              <Heading as="h2" id="goal-heading" size="sm">
                                    My goal
                              </Heading>
                        </Flex>
                        {goal && (
                              <GoalDialog
                                    heading="Edit goal"
                                    trigger={
                                          <IconButton variant="ghost" size="sm" my="-1.5" me="-2" aria-label="Edit goal" title="Edit goal">
                                                <LuPencil aria-hidden />
                                          </IconButton>
                                    }
                                    goal={goal}
                                    onSave={handleSave}
                                    colorPalette={habit.colorPalette}
                              />
                        )}
                  </Flex>
                  {isPending && <Skeleton mt="2" height="5" width="60%" />}
                  {isLoadingError && (
                        <Text role="alert" mt="2" color="fg.error">
                              We couldn't load your goal right now. Please try again in a few minutes.
                        </Text>
                  )}
                  {goal && (
                        <Text mt="2" fontWeight="medium" whiteSpace="pre-line">
                              {goal}
                        </Text>
                  )}
                  {goals && !goal && (
                        <>
                              <Text mt="2" color="fg.muted">
                                    What do you want to reach with this habit?
                              </Text>
                              <GoalDialog
                                    heading="Set a goal"
                                    trigger={
                                          <Button size="sm" mt="3">
                                                Set a goal
                                          </Button>
                                    }
                                    onSave={handleSave}
                                    colorPalette={habit.colorPalette}
                              />
                        </>
                  )}
            </Box>
      );
};

export default HabitGoal;
