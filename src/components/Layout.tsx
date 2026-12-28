import { Box, Container, Flex, Link as ChakraLink } from "@chakra-ui/react";
import { Link, Outlet, ScrollRestoration } from "react-router";
import { ColorModeButton } from "./ui/color-mode";

const Layout = () => {
      return (
            <Box minH="100dvh" bg="bg.subtle">
                  <Container maxW="5xl" px={{ base: "4", md: "8" }}>
                        <Flex as="header" align="center" justify="space-between" h="16">
                              <ChakraLink asChild fontWeight="bold" fontSize="lg" _hover={{ textDecoration: "none" }}>
                                    <Link to="/">HabitPal</Link>
                              </ChakraLink>
                              <ColorModeButton size="md" />
                        </Flex>
                        <Box as="main" pt={{ base: "4", md: "10" }} pb="12">
                              <Outlet />
                        </Box>
                  </Container>
                  <ScrollRestoration />
            </Box>
      );
};

export default Layout;
