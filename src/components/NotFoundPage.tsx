import { Button, Heading, Text, VStack } from "@chakra-ui/react";
import { Link } from "react-router";

const NotFoundPage = () => {
      return (
            <VStack py="16" gap="4" textAlign="center">
                  <title>Page not found | HabitPal</title>
                  <Heading as="h1" size="2xl">
                        Page not found
                  </Heading>
                  <Text color="fg.muted">We couldn't find that habit or page.</Text>
                  <Button asChild>
                        <Link to="/">See all habits</Link>
                  </Button>
            </VStack>
      );
};

export default NotFoundPage;
