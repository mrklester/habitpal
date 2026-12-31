import { Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { useDoneHabits } from "../Today/useDoneHabits";
import HabitCard from "./HabitCard";
import { habits } from "./habits";

const HabitsPage = () => {
      const done = useDoneHabits();
      const remaining = done && habits.filter((habit) => !done.has(habit.slug)).length;

      return (
            <>
                  <title>Habits | HabitPal</title>
                  <Heading as="h1" size={{ base: "3xl", md: "4xl" }}>
                        Habits
                  </Heading>
                  <Text mt="2" mb={{ base: "6", md: "8" }} color="fg.muted">
                        {remaining === undefined && "Choose a habit to learn what it is about."}
                        {remaining === 0 && "You recorded something in every habit today."}
                        {!!remaining && `Which habit is next? ${remaining} of ${habits.length} left today.`}
                  </Text>
                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "3", md: "4" }}>
                        {habits.map((habit) => (
                              <HabitCard key={habit.slug} habit={habit} done={done?.has(habit.slug)} />
                        ))}
                  </SimpleGrid>
            </>
      );
};

export default HabitsPage;
