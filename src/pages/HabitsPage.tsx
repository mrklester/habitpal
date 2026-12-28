import { Heading, SimpleGrid, Text } from "@chakra-ui/react";
import HabitCard from "../components/HabitCard";
import { habits } from "../data/habits";

const HabitsPage = () => {
      return (
            <>
                  <title>Habits | HabitPal</title>
                  <Heading as="h1" size={{ base: "3xl", md: "4xl" }}>
                        Habits
                  </Heading>
                  <Text mt="2" mb={{ base: "6", md: "8" }} color="fg.muted">
                        Choose a habit to learn what it is about.
                  </Text>
                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "3", md: "4" }}>
                        {habits.map((habit) => (
                              <HabitCard key={habit.slug} habit={habit} />
                        ))}
                  </SimpleGrid>
            </>
      );
};

export default HabitsPage;
