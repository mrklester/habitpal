import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { LuArrowLeft, LuBookmark } from "react-icons/lu";
import { Link, useParams } from "react-router";
import ListSkeleton from "../../../components/ListSkeleton";
import NotFoundPage from "../../../components/NotFoundPage";
import { useBooks } from "../../../hooks/ReadingRepository";
import { habits } from "../habits";
import BookNotes from "./BookNotes";

const BookPage = () => {
      const { slug, bookId } = useParams();
      const { data: books, isPending, isLoadingError } = useBooks();
      const habit = habits.find((item) => item.slug === slug);
      const book = books?.find((item) => String(item.id) === bookId);

      if (!habit?.booksComponent) return <NotFoundPage />;
      if (isPending) {
            return (
                  <Box maxW="2xl" mx="auto">
                        <ListSkeleton label="Loading your book" />
                  </Box>
            );
      }
      if (isLoadingError) {
            return (
                  <Text role="alert" maxW="2xl" mx="auto" color="fg.error">
                        We couldn't load your book right now. Please try again in a few minutes.
                  </Text>
            );
      }
      if (!book) return <NotFoundPage />;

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
                  <BookNotes key={book.id} bookId={book.id} colorPalette={habit.colorPalette} />
            </Box>
      );
};

export default BookPage;
