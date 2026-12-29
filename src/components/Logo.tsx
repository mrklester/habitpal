import { chakra, HStack, Span } from "@chakra-ui/react";

/** A friendly face whose smile is a check mark. Keep the shapes in sync with public/favicon.svg. */
const Logo = () => {
      return (
            <HStack as="span" gap="2.5">
                  <chakra.svg viewBox="0 0 32 32" boxSize="9" flexShrink="0" aria-hidden>
                        <chakra.rect width="32" height="32" rx="10" fill="green.solid" />
                        <chakra.g fill="white">
                              <circle cx="11.5" cy="10.5" r="2" />
                              <circle cx="20.5" cy="10.5" r="2" />
                        </chakra.g>
                        <chakra.path d="M9 17.5 L14 22.5 L23.5 16" fill="none" stroke="white" strokeWidth="3.25" strokeLinecap="round" strokeLinejoin="round" />
                  </chakra.svg>
                  <Span fontSize="xl" fontWeight="extrabold" letterSpacing="tight" lineHeight="1" color="fg">
                        Habit
                        <Span color="green.fg">Pal</Span>
                  </Span>
            </HStack>
      );
};

export default Logo;
