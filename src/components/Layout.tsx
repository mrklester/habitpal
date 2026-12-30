import { Box, Button, Container, Flex, HStack, Icon, IconButton, Link as ChakraLink } from "@chakra-ui/react";
import { LuCalendarCheck, LuLogOut } from "react-icons/lu";
import { Link, Outlet, ScrollRestoration } from "react-router";
import { logOut } from "../api/session";
import Logo from "./Logo";
import { ColorModeButton } from "./ui/color-mode";

const Layout = () => {
      return (
            <Box minH="100dvh" bg="bg.subtle">
                  <Container maxW="5xl" px={{ base: "4", md: "8" }}>
                        <Flex as="header" align="center" justify="space-between" h="16">
                              <ChakraLink asChild borderRadius="lg" _hover={{ textDecoration: "none" }}>
                                    <Link to="/">
                                          <Logo />
                                    </Link>
                              </ChakraLink>
                              <HStack gap="1">
                                    <Button asChild variant="ghost" size="md" px={{ base: "2", sm: "4" }}>
                                          <Link to="/today">
                                                {/* The icon is hidden on very narrow phones, where it doesn't fit. */}
                                                <Icon as={LuCalendarCheck} aria-hidden css={{ "@media (max-width: 359px)": { display: "none" } }} /> Today
                                          </Link>
                                    </Button>
                                    <ColorModeButton size="md" />
                                    <IconButton variant="ghost" size="md" aria-label="Log out" title="Log out" onClick={logOut}>
                                          <LuLogOut aria-hidden />
                                    </IconButton>
                              </HStack>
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
