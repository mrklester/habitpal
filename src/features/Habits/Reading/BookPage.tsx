import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { LuArrowLeft, LuBookmark } from "react-icons/lu";
import { Link, useParams } from "react-router";
import HabitNotes from "../../../components/Notes/HabitNotes";
import NotFoundPage from "../../../components/NotFoundPage";
import { habits } from "../habits";

const BookPage = () => {
      const { slug, bookSlug } = useParams();
      const habit = habits.find((item) => item.slug === slug);
      const book = habit?.books?.find((item) => item.slug === bookSlug);

      if (!habit || !book) return <NotFoundPage />;

      const notesSlug = `${habit.slug}:${book.slug}`;

      return (
            <Box maxW="2xl" mx="auto" colorPalette={habit.colorPalette}>
                  <title>{`${book.title} | HabitPal`}</title>
                  <Button asChild variant="ghost" colorPalette="gray" size="md" ms="-4" mb="4">
                        <Link to={`/habits/${habit.slug}`}>
                              <LuArrowLeft aria-hidden /> {habit.title}
                        </Link>
                  </Button>
                  <Heading as="h1" size={{ base: "2xl", md: "3xl" }}>
                        {book.title}
                  </Heading>
                  <Text mt="1" color="fg.muted">
                        by {book.author}
                  </Text>
                  <Flex align="center" gap="1.5" mt="3" color="colorPalette.fg" fontWeight="semibold">
                        <LuBookmark aria-hidden /> Last read: page {book.lastPage}
                  </Flex>
                  <HabitNotes key={notesSlug} source={{ slug: notesSlug, colorPalette: habit.colorPalette, notes: book.notes }} />
            </Box>
      );
};

export default BookPage;
