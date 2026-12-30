import { Badge, Box, Button, Center, Flex, Heading, Icon, Stack, Text } from "@chakra-ui/react";
import { useEffect, useState, type ReactNode } from "react";
import { LuArrowLeft, LuChevronRight } from "react-icons/lu";
import { Link } from "react-router";
import ImpactBadge from "../../components/Impact/ImpactBadge";
import ListSkeleton from "../../components/ListSkeleton";
import { useHabitGoals } from "../../hooks/GoalRepository";
import { useTodayItems } from "../../hooks/TodayRepository";
import { formatDate, getToday } from "../../utils/days";
import { habits } from "../Habits/habits";

/** Today as YYYY-MM-DD. Checked again when the user returns, in case the page was left open overnight. */
const useToday = () => {
      const [today, setToday] = useState(getToday);

      useEffect(() => {
            const checkDay = () => setToday(getToday());
            document.addEventListener("visibilitychange", checkDay);
            return () => document.removeEventListener("visibilitychange", checkDay);
      }, []);

      return today;
};

const count = (amount: number, word: string) => `${amount} ${word}${amount === 1 ? "" : "s"}`;

interface TodayCardProps {
      /** The page where the item can be edited. */
      to: string;
      label?: string | null;
      title: string;
      impact?: number;
      children?: ReactNode;
}

const TodayCard = ({ to, label, title, impact, children }: TodayCardProps) => (
      <Box as="li">
            <Flex
                  asChild
                  align="center"
                  gap="4"
                  p={{ base: "4", md: "5" }}
                  bg="bg.panel"
                  borderWidth="1px"
                  borderRadius="2xl"
                  overflowWrap="anywhere"
                  transition="border-color 0.15s, box-shadow 0.15s, background 0.15s"
                  _hover={{ borderColor: "colorPalette.emphasized", shadow: "md" }}
                  _active={{ bg: "colorPalette.subtle" }}
                  focusVisibleRing="outside"
            >
                  <Link to={to}>
                        <Box flex="1" minW="0">
                              {label && (
                                    <Badge mb="2" borderRadius="full" px="2.5" maxW="full" whiteSpace="normal">
                                          {label}
                                    </Badge>
                              )}
                              <Heading as="h3" size="md">
                                    {title}
                              </Heading>
                              {children}
                              {impact ? (
                                    <ImpactBadge impact={impact} />
                              ) : (
                                    <Text mt="3" textStyle="sm" color="fg.muted">
                                          Not rated yet
                                    </Text>
                              )}
                        </Box>
                        <Icon as={LuChevronRight} boxSize="5" color="fg.subtle" aria-hidden />
                  </Link>
            </Flex>
      </Box>
);

/** Everything recorded today, grouped by habit. */
const TodayPage = () => {
      const today = useToday();
      const { data, isPending, isLoadingError } = useTodayItems(today);
      // The page still works without the goals, so a failure to load them isn't shown.
      const { data: goals } = useHabitGoals();

      const groups = habits
            .map((habit) => ({
                  habit,
                  goal: goals?.find((item) => item.habitSlug === habit.slug)?.goal,
                  activities: data?.activities.filter((activity) => activity.habitSlug === habit.slug) ?? [],
                  notes: data?.notes.filter((note) => note.habitSlug === habit.slug) ?? [],
            }))
            .filter(({ activities, notes }) => activities.length + notes.length > 0);
      const total = groups.reduce((sum, { activities, notes }) => sum + activities.length + notes.length, 0);

      return (
            <Box maxW="2xl" mx="auto">
                  <title>Today | HabitPal</title>
                  <Button asChild variant="ghost" colorPalette="gray" size="md" ms="-4" mb="4">
                        <Link to="/">
                              <LuArrowLeft aria-hidden /> All habits
                        </Link>
                  </Button>
                  <Heading as="h1" size={{ base: "3xl", md: "4xl" }}>
                        Today
                  </Heading>
                  <Text mt="1" color="fg.muted">
                        {formatDate(today)}
                  </Text>
                  <Text mt="4" fontWeight="medium">
                        Did I learn or do something today that helped me reach my goals?
                  </Text>
                  {isPending && <ListSkeleton label="Loading your day" />}
                  {isLoadingError && (
                        <Text role="alert" mt="4" color="fg.error">
                              We couldn't load your day right now. Please try again in a few minutes.
                        </Text>
                  )}
                  {data && total === 0 && (
                        <Box mt="6">
                              <Text color="fg.muted">Nothing recorded yet today.</Text>
                              <Button asChild mt="4">
                                    <Link to="/">Choose a habit</Link>
                              </Button>
                        </Box>
                  )}
                  {total > 0 && (
                        <Text mt="1" textStyle="sm" color="fg.muted">
                              {count(total, "item")} in {count(groups.length, "habit")}
                        </Text>
                  )}
                  {groups.map(({ habit, goal, activities, notes }) => (
                        <Box as="section" key={habit.slug} aria-labelledby={`today-${habit.slug}`} mt="8" colorPalette={habit.colorPalette}>
                              <Flex align="center" gap="3">
                                    <Center flexShrink="0" boxSize="10" borderRadius="lg" bg="colorPalette.subtle" color="colorPalette.fg">
                                          <Icon as={habit.icon} boxSize="5" aria-hidden />
                                    </Center>
                                    <Heading as="h2" id={`today-${habit.slug}`} size="xl">
                                          {habit.title}
                                    </Heading>
                              </Flex>
                              {goal && (
                                    <Text mt="2" color="fg.muted" whiteSpace="pre-line" overflowWrap="anywhere">
                                          Goal: {goal}
                                    </Text>
                              )}
                              <Stack as="ul" listStyleType="none" mt="3" gap="3">
                                    {activities.map((activity) => (
                                          <TodayCard key={`activity-${activity.id}`} to={`/habits/${habit.slug}`} label={activity.type} title={activity.drill} impact={activity.impact} />
                                    ))}
                                    {notes.map((note) => (
                                          <TodayCard
                                                key={`note-${note.id}`}
                                                to={note.bookId ? `/habits/${habit.slug}/books/${note.bookId}` : `/habits/${habit.slug}`}
                                                label={note.bookTitle ?? note.category}
                                                title={note.title}
                                                impact={note.impact}
                                          >
                                                <Text mt="1" color="fg.muted" whiteSpace="pre-line">
                                                      {note.description}
                                                </Text>
                                          </TodayCard>
                                    ))}
                              </Stack>
                        </Box>
                  ))}
            </Box>
      );
};

export default TodayPage;
