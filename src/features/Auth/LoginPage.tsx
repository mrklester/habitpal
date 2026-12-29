import { Box, Button, Center, Field, Heading, Input, Stack, Text } from "@chakra-ui/react";
import { useState, type SubmitEvent } from "react";
import { ApiError } from "../../api/ApiError";
import Logo from "../../components/Logo";
import { useLogin } from "../../hooks/AuthRepository";

const getErrorMessage = (error: Error) => {
      const status = error instanceof ApiError ? error.status : undefined;
      if (status === 401) return "That username or password isn't right. Please try again.";
      if (status === 429) return "Too many tries. Please wait a minute, then try again.";
      return "We couldn't log you in right now. Please try again in a few minutes.";
};

const LoginPage = () => {
      const { mutate: login, isPending, error } = useLogin();
      const [username, setUsername] = useState("");
      const [password, setPassword] = useState("");
      const [submitted, setSubmitted] = useState(false);

      const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (isPending) return;
            setSubmitted(true);
            if (!username.trim() || !password) return;
            login({ username: username.trim(), password });
      };

      return (
            <Center as="main" minH="100dvh" bg="bg.subtle" px="4" py="8">
                  <title>Log in | HabitPal</title>
                  <Box w="full" maxW="sm" p={{ base: "6", md: "8" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl" colorPalette="green">
                        <Logo />
                        <Heading as="h1" size="2xl" mt="6">
                              Welcome back
                        </Heading>
                        <Text mt="1" color="fg.muted">
                              Log in to see your habits.
                        </Text>
                        <form onSubmit={handleSubmit} noValidate>
                              <Stack gap="4" mt="6">
                                    <Field.Root required invalid={submitted && !username.trim()}>
                                          <Field.Label>Username</Field.Label>
                                          <Input fontSize="md" autoComplete="username" autoCapitalize="none" maxLength={200} value={username} onChange={(event) => setUsername(event.target.value)} />
                                          <Field.ErrorText>Enter your username.</Field.ErrorText>
                                    </Field.Root>
                                    <Field.Root required invalid={submitted && !password}>
                                          <Field.Label>Password</Field.Label>
                                          <Input type="password" fontSize="md" autoComplete="current-password" maxLength={200} value={password} onChange={(event) => setPassword(event.target.value)} />
                                          <Field.ErrorText>Enter your password.</Field.ErrorText>
                                    </Field.Root>
                                    {error && (
                                          <Text role="alert" textStyle="sm" color="fg.error">
                                                {getErrorMessage(error)}
                                          </Text>
                                    )}
                                    <Button type="submit" loading={isPending}>
                                          Log in
                                    </Button>
                              </Stack>
                        </form>
                  </Box>
            </Center>
      );
};

export default LoginPage;
