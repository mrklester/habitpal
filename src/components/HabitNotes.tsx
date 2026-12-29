import { Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";
import type { Habit, HabitNote } from "../data/habits";
import { loadSavedNotes, saveNote } from "../data/savedNotes";
import AddNoteDialog from "./AddNoteDialog";

const HabitNotes = ({ habit }: { habit: Habit }) => {
      const [savedNotes, setSavedNotes] = useState(() => loadSavedNotes(habit.slug));
      const notes = [...savedNotes, ...(habit.notes ?? [])];

      const handleAdd = (note: HabitNote) => setSavedNotes(saveNote(habit.slug, note));

      return (
            <Box as="section" aria-labelledby="notes-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="notes-heading" size="xl">
                              What I've learned
                        </Heading>
                        <AddNoteDialog onAdd={handleAdd} colorPalette={habit.colorPalette} />
                  </Flex>
                  <Stack as="ul" listStyleType="none" mt="4" gap="3">
                        {notes.map((note, index) => (
                              <Box as="li" key={notes.length - index} p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl" overflowWrap="anywhere">
                                    <Heading as="h3" size="md">
                                          {note.title}
                                    </Heading>
                                    <Text mt="1" color="fg.muted" whiteSpace="pre-line">
                                          {note.description}
                                    </Text>
                              </Box>
                        ))}
                  </Stack>
            </Box>
      );
};

export default HabitNotes;
