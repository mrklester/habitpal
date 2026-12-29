import { Box, Flex, Heading, Icon, Stack, Text } from "@chakra-ui/react";
import { LuBookmark, LuChevronRight } from "react-icons/lu";
import { Link } from "react-router";
import type { Habit } from "../data/habits";

const BookList = ({ habit }: { habit: Habit }) => {
      return (
            <Box as="section" aria-labelledby="books-heading" mt="10">
                  <Heading as="h2" id="books-heading" size="xl">
                        My books
                  </Heading>
                  <Stack mt="4" gap="3">
                        {habit.books?.map((book) => (
                              <Flex
                                    asChild
                                    key={book.slug}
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
                                    <Link to={`/habits/${habit.slug}/books/${book.slug}`}>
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
