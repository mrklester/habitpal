import { Box, Button, Center, Flex, Heading, Icon, Text } from "@chakra-ui/react";
import { LuArrowLeft } from "react-icons/lu";
import { Link, useParams } from "react-router";
import ActivityLog from "../../components/Activities/ActivityLog";
import HabitNotes from "../../components/Notes/HabitNotes";
import NotFoundPage from "../../components/NotFoundPage";
import { habits } from "./habits";
import BookList from "./Reading/BookList";

const HabitDetailPage = () => {
      const { slug } = useParams();
      const habit = habits.find((item) => item.slug === slug);

      if (!habit) return <NotFoundPage />;

      const Activities = habit.activitiesComponent ?? ActivityLog;
      const Notes = habit.notesComponent ?? HabitNotes;

      return (
            <Box maxW="2xl" mx="auto" colorPalette={habit.colorPalette}>
                  <title>{`${habit.title} | HabitPal`}</title>
                  <Button asChild variant="ghost" colorPalette="gray" size="md" ms="-4" mb="4">
                        <Link to="/">
                              <LuArrowLeft aria-hidden /> All habits
                        </Link>
                  </Button>
                  <Flex align="center" gap="4">
                        <Center flexShrink="0" boxSize="14" borderRadius="xl" bg="colorPalette.subtle" color="colorPalette.fg">
                              <Icon as={habit.icon} boxSize="7" aria-hidden />
                        </Center>
                        <Heading as="h1" size={{ base: "2xl", md: "3xl" }}>
                              {habit.title}
                        </Heading>
                  </Flex>
                  <Text mt="3" color="fg.muted">
                        {habit.introduction}
                  </Text>
                  {habit.books && <BookList habit={habit} />}
                  {habit.activities && <Activities key={habit.slug} source={habit} />}
                  {habit.notes && <Notes key={habit.slug} source={habit} />}
            </Box>
      );
};

export default HabitDetailPage;
