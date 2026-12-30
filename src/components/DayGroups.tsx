import { Box, Heading, Stack } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { formatDay } from "../utils/days";

interface DayGroupsProps<T> {
      /** Newest first. */
      items: T[];
      /** The item's day as YYYY-MM-DD, or undefined when it isn't known. */
      getItemDay: (item: T) => string | undefined;
      colorPalette: string;
      /** The content of the item's card. */
      children: (item: T) => ReactNode;
}

/** Shows items as cards under a heading for each day, newest day first. */
const DayGroups = <T extends { id?: number }>({ items, getItemDay, colorPalette, children }: DayGroupsProps<T>) => {
      // Items saved only in the browser have no id. They come last, so counting from the end keeps their keys the same when one is added.
      const cards = items.map((item, index) => ({ item, key: item.id ?? `browser-${items.length - index}` }));
      const groups = new Map<string, typeof cards>();
      for (const card of cards) {
            const day = getItemDay(card.item) ?? "";
            groups.set(day, [...(groups.get(day) ?? []), card]);
      }
      // The empty day sorts last.
      const days = [...groups].sort(([a], [b]) => b.localeCompare(a));

      return (
            <Stack mt="6" gap="6">
                  {days.map(([day, dayCards]) => (
                        <Box key={day}>
                              <Heading as="h3" size="sm" color="fg.muted">
                                    {formatDay(day)}
                              </Heading>
                              <Stack as="ul" listStyleType="none" mt="3" gap="3">
                                    {dayCards.map(({ item, key }) => (
                                          <Box as="li" key={key} colorPalette={colorPalette} p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl" overflowWrap="anywhere">
                                                {children(item)}
                                          </Box>
                                    ))}
                              </Stack>
                        </Box>
                  ))}
            </Stack>
      );
};

export default DayGroups;
