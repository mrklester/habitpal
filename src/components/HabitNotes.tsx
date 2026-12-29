import { Badge, Box, Button, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";
import type { Habit, HabitNote } from "../data/habits";
import { isRecent, loadSavedNotes, saveNote } from "../data/savedNotes";
import AddNoteDialog from "./AddNoteDialog";

type NotesSource = Pick<Habit, "slug" | "colorPalette" | "notes" | "noteCategories" | "noteDays">;

const HabitNotes = ({ source }: { source: NotesSource }) => {
      const [savedNotes, setSavedNotes] = useState(() => loadSavedNotes(source.slug));
      // undefined means "All"
      const [category, setCategory] = useState<string>();
      const { noteCategories, noteDays } = source;

      const notes = [...savedNotes, ...(source.notes ?? [])].filter((note) => (!noteDays || isRecent(note, noteDays)) && (!category || note.category === category));

      const handleAdd = (note: HabitNote) => {
            setSavedNotes(saveNote(source.slug, { ...note, createdAt: new Date().toISOString() }));
            // Keep the new note visible when it was saved under a different category.
            if (category) setCategory(note.category);
      };

      return (
            <Box as="section" aria-labelledby="notes-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="notes-heading" size="xl">
                              What I've learned
                        </Heading>
                        <AddNoteDialog onAdd={handleAdd} colorPalette={source.colorPalette} categories={noteCategories} defaultCategory={category} />
                  </Flex>
                  {noteDays && (
                        <Text mt="1" textStyle="sm" color="fg.muted">
                              Notes from the last {noteDays} days
                        </Text>
                  )}
                  {noteCategories && (
                        <Flex role="group" aria-label="Filter notes by category" wrap="wrap" gap="2" mt="4">
                              {[undefined, ...noteCategories].map((name) => (
                                    <Button key={name ?? "All"} size="sm" borderRadius="full" variant={category === name ? "solid" : "outline"} aria-pressed={category === name} onClick={() => setCategory(name)}>
                                          {name ?? "All"}
                                    </Button>
                              ))}
                        </Flex>
                  )}
                  {notes.length === 0 && (
                        <Text mt="6" color="fg.muted">
                              {category ? `No ${category} notes` : "No notes"}
                              {noteDays ? ` in the last ${noteDays} days.` : " yet."}
                        </Text>
                  )}
                  <Stack as="ul" listStyleType="none" mt="4" gap="3">
                        {notes.map((note, index) => (
                              <Box as="li" key={notes.length - index} p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl" overflowWrap="anywhere">
                                    {note.category && (
                                          <Badge mb="2" borderRadius="full" px="2.5">
                                                {note.category}
                                          </Badge>
                                    )}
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
