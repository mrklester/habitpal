import { Box, Flex, Heading, Icon, Stack, Text } from "@chakra-ui/react";
import { LuBookmark, LuChevronRight } from "react-icons/lu";
import { Link } from "react-router";
import ListSkeleton from "../../../components/ListSkeleton";
import { useAddBook, useBooks } from "../../../hooks/ReadingRepository";
import type { Habit } from "../types";
import AddBookDialog from "./AddBookDialog";
import type { NewBook } from "./types";

/** The Reading habit's books, saved in the database. */
const BookList = ({ habit }: { habit: Habit }) => {
      const { data: books = [], isPending, isLoadingError } = useBooks();
      const { mutateAsync: addBook } = useAddBook();

      const handleAdd = async (book: NewBook) => {
            await addBook(book);
      };

      return (
            <Box as="section" aria-labelledby="books-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="books-heading" size="xl">
                              My books
                        </Heading>
                        <AddBookDialog onAdd={handleAdd} colorPalette={habit.colorPalette} />
                  </Flex>
                  {isPending && <ListSkeleton label="Loading your books" />}
                  {isLoadingError && (
                        <Text role="alert" mt="4" color="fg.error">
                              We couldn't load your books right now. Please try again in a few minutes.
                        </Text>
                  )}
                  {books.length === 0 && !isPending && !isLoadingError && (
                        <Text mt="6" color="fg.muted">
                              No books yet.
                        </Text>
                  )}
                  <Stack mt="4" gap="3">
                        {books.map((book) => (
                              <Flex
                                    asChild
                                    key={book.id}
                                    align="center"
                                    gap="4"
                                    p={{ base: "4", md: "5" }}
                                    bg="bg.panel"
                                    borderWidth="1px"
                                    borderRadius="2xl"
                                    transition="border-color 0.15s, box-shadow 0.15s, background 0.15s"
                                    _hover={{ borderColor: "colorPalette.emphasized", shadow: "md" }}
                                    _active={{ bg: "colorPalette.subtle" }}
                                    focusVisibleRing="outside"
                              >
                                    <Link to={`/habits/${habit.slug}/books/${book.id}`}>
                                          <Box flex="1" minW="0">
                                                <Heading as="h3" size="md">
                                                      {book.title}
                                                </Heading>
                                                <Text color="fg.muted" textStyle="sm">
                                                      by {book.author}
                                                </Text>
                                                <Flex align="center" gap="1.5" mt="2" color="colorPalette.fg" textStyle="sm" fontWeight="semibold">
                                                      <LuBookmark aria-hidden /> Last read: page {book.lastPage}
                                                </Flex>
                                          </Box>
                                          <Icon as={LuChevronRight} boxSize="5" color="fg.subtle" aria-hidden />
                                    </Link>
                              </Flex>
                        ))}
                  </Stack>
            </Box>
      );
};

export default BookList;
