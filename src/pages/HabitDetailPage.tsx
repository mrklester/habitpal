import { Box, Button, Center, Heading, Icon, Text } from "@chakra-ui/react";
import { LuArrowLeft } from "react-icons/lu";
import { Link, useParams } from "react-router";
import { habits } from "../data/habits";
import NotFoundPage from "./NotFoundPage";

const HabitDetailPage = () => {
      const { slug } = useParams();
      const habit = habits.find((item) => item.slug === slug);

      if (!habit) return <NotFoundPage />;

      return (
            <Box maxW="2xl" mx="auto" colorPalette={habit.colorPalette}>
                  <title>{`${habit.title} | HabitPal`}</title>
                  <Button asChild variant="ghost" colorPalette="gray" size="md" ms="-4" mb="4">
                        <Link to="/">
                              <LuArrowLeft aria-hidden /> All habits
                        </Link>
                  </Button>
                  <Center h={{ base: "44", md: "56" }} borderRadius="3xl" bg="colorPalette.muted" color="colorPalette.fg">
                        <Icon as={habit.icon} boxSize={{ base: "20", md: "24" }} aria-hidden />
                  </Center>
                  <Heading as="h1" mt="8" size={{ base: "3xl", md: "4xl" }}>
                        {habit.title}
                  </Heading>
                  <Text mt="4" fontSize={{ base: "md", md: "lg" }} lineHeight="tall" color="fg.muted">
                        {habit.introduction}
                  </Text>
            </Box>
      );
};

export default HabitDetailPage;
