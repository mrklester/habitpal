import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router";
import { habits } from "../Habits/habits";
import { useDoneHabits } from "./useDoneHabits";

/** Asks about the habits with nothing recorded today, with a link to each. */
const RemainingHabits = () => {
      const done = useDoneHabits();

      // It's only a reminder, so nothing is shown while loading or when loading fails.
      if (!done) return null;

      const remaining = habits.filter((habit) => !done.has(habit.slug));

      if (remaining.length === 0) return null;

      return (
            <Box as="section" aria-labelledby="remaining-heading" mt="6" p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl">
                  <Heading as="h2" id="remaining-heading" size="sm">
                        What about your other habits today?
                  </Heading>
                  <Text mt="1" textStyle="sm" color="fg.muted">
                        {remaining.length === 1 ? "This one has" : `These ${remaining.length} have`} nothing recorded yet.
                  </Text>
                  <Flex as="ul" listStyleType="none" wrap="wrap" gap="2" mt="3">
                        {remaining.map((habit) => (
                              <li key={habit.slug}>
                                    <Button asChild size="sm" variant="subtle" borderRadius="full" colorPalette={habit.colorPalette}>
                                          <Link to={`/habits/${habit.slug}`}>
                                                <habit.icon aria-hidden /> {habit.title}
                                          </Link>
                                    </Button>
                              </li>
                        ))}
                  </Flex>
            </Box>
      );
};

export default RemainingHabits;
