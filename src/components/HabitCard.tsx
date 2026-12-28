import { Box, Center, Flex, Heading, Icon, Text } from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import { Link } from "react-router";
import type { Habit } from "../data/habits";

const HabitCard = ({ habit }: { habit: Habit }) => {
      return (
            <Flex
                  asChild
                  colorPalette={habit.colorPalette}
                  align="center"
                  gap="4"
                  h="full"
                  p={{ base: "4", md: "5" }}
                  bg="bg.panel"
                  borderWidth="1px"
                  borderRadius="2xl"
                  transition="border-color 0.15s, box-shadow 0.15s, background 0.15s"
                  _hover={{ borderColor: "colorPalette.emphasized", shadow: "md" }}
                  _active={{ bg: "colorPalette.subtle" }}
                  focusVisibleRing="outside"
            >
                  <Link to={`/habits/${habit.slug}`}>
                        <Center flexShrink="0" boxSize="14" borderRadius="xl" bg="colorPalette.subtle" color="colorPalette.fg">
                              <Icon as={habit.icon} boxSize="7" aria-hidden />
                        </Center>
                        <Box flex="1" minW="0">
                              <Heading as="h2" size="lg">
                                    {habit.title}
                              </Heading>
                              <Text color="fg.muted" textStyle="sm">
                                    {habit.description}
                              </Text>
                        </Box>
                        <Icon as={LuChevronRight} boxSize="5" color="fg.subtle" aria-hidden />
                  </Link>
            </Flex>
      );
};

export default HabitCard;
