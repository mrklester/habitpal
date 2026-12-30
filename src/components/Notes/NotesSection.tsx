import { Badge, Box, Button, Flex, Heading, IconButton, Text } from "@chakra-ui/react";
import { useState } from "react";
import { LuPencil, LuPlus } from "react-icons/lu";
import type { HabitNote, NotesSource, SavedNote } from "./types";
import { isRecent } from "./savedNotes";
import NoteDialog from "./NoteDialog";
import ImpactBadge from "../Impact/ImpactBadge";
import DayGroups from "../DayGroups";
import ListSkeleton from "../ListSkeleton";
import { getDay } from "../../utils/days";

interface NotesSectionProps {
      source: NotesSource;
      notes: HabitNote[];
      onAdd: (note: HabitNote) => Promise<void>;
      /** Notes saved in the database get an edit button. */
      onEdit: (note: SavedNote) => Promise<void>;
      loading?: boolean;
      loadFailed?: boolean;
}

/** When the note was added, for sorting. Notes without a date come last. */
const getTime = (note: HabitNote) => Date.parse(note.createdAt ?? "") || 0;

/** Shows notes grouped by day, with a form to add one. Where the notes are saved is up to the parent. */
const NotesSection = ({ source, notes: allNotes, onAdd, onEdit, loading = false, loadFailed = false }: NotesSectionProps) => {
      // undefined means "All"
      const [category, setCategory] = useState<string>();
      const { noteCategories, noteDays } = source;

      const notes = allNotes.filter((note) => (!noteDays || isRecent(note, noteDays)) && (!category || note.category === category)).sort((a, b) => getTime(b) - getTime(a));

      const handleAdd = async (note: HabitNote) => {
            await onAdd(note);
            // Keep the new note visible when it was saved under a different category.
            if (category) setCategory(note.category);
      };

      return (
            <Box as="section" aria-labelledby="notes-heading" mt="10">
                  <Flex align="center" justify="space-between" gap="3">
                        <Heading as="h2" id="notes-heading" size="xl">
                              What I've learned
                        </Heading>
                        <NoteDialog
                              heading="Add a note"
                              trigger={
                                    <Button colorPalette={source.colorPalette}>
                                          <LuPlus aria-hidden /> Add note
                                    </Button>
                              }
                              onSave={handleAdd}
                              colorPalette={source.colorPalette}
                              categories={noteCategories}
                              defaultCategory={category}
                        />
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
                  {loading && <ListSkeleton label="Loading your notes" />}
                  {loadFailed && (
                        <Text role="alert" mt="4" color="fg.error">
                              We couldn't load your notes right now. Please try again in a few minutes.
                        </Text>
                  )}
                  {notes.length === 0 && !loading && !loadFailed && (
                        <Text mt="6" color="fg.muted">
                              {category ? `No ${category} notes` : "No notes"}
                              {noteDays ? ` in the last ${noteDays} days.` : " yet."}
                        </Text>
                  )}
                  <DayGroups items={notes} getItemDay={(note) => getDay(note.createdAt)} colorPalette={source.colorPalette}>
                        {(note) => {
                              const { id } = note;

                              return (
                                    <>
                                          {note.category && (
                                                <Badge mb="2" borderRadius="full" px="2.5">
                                                      {note.category}
                                                </Badge>
                                          )}
                                          <Flex align="flex-start" justify="space-between" gap="3">
                                                <Heading as="h4" size="md" minW="0">
                                                      {note.title}
                                                </Heading>
                                                {id !== undefined && (
                                                      <NoteDialog
                                                            heading="Edit note"
                                                            trigger={
                                                                  <IconButton variant="ghost" size="sm" mt="-1.5" me="-2" flexShrink="0" aria-label={`Edit ${note.title}`} title="Edit note">
                                                                        <LuPencil aria-hidden />
                                                                  </IconButton>
                                                            }
                                                            note={note}
                                                            onSave={(changes) => onEdit({ ...changes, id })}
                                                            colorPalette={source.colorPalette}
                                                            categories={noteCategories}
                                                      />
                                                )}
                                          </Flex>
                                          <Text mt="1" color="fg.muted" whiteSpace="pre-line">
                                                {note.description}
                                          </Text>
                                          <ImpactBadge impact={note.impact} />
                                    </>
                              );
                        }}
                  </DayGroups>
            </Box>
      );
};

export default NotesSection;
