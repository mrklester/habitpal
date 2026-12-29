import { Button, CloseButton, Dialog, Field, Input, NativeSelect, Portal, Stack, Textarea } from "@chakra-ui/react";
import { useState, type SubmitEvent } from "react";
import { LuPlus } from "react-icons/lu";
import type { HabitNote } from "../data/habits";

interface AddNoteProps {
      onAdd: (note: HabitNote) => void;
      categories?: string[];
      defaultCategory?: string;
}

const NoteForm = ({ onAdd, categories, defaultCategory = "" }: AddNoteProps) => {
      const [category, setCategory] = useState(defaultCategory);
      const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");
      const [submitted, setSubmitted] = useState(false);

      const categoryMissing = submitted && !!categories && !category;
      const titleMissing = submitted && !title.trim();
      const descriptionMissing = submitted && !description.trim();

      const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            setSubmitted(true);
            if ((categories && !category) || !title.trim() || !description.trim()) return;
            onAdd({ title: title.trim(), description: description.trim(), ...(categories && { category }) });
      };

      return (
            <form onSubmit={handleSubmit} noValidate>
                  <Dialog.Body>
                        <Stack gap="4">
                              {categories && (
                                    <Field.Root required invalid={categoryMissing}>
                                          <Field.Label>
                                                Category <Field.RequiredIndicator />
                                          </Field.Label>
                                          <NativeSelect.Root>
                                                <NativeSelect.Field fontSize="md" placeholder="Choose a category" value={category} onChange={(event) => setCategory(event.target.value)}>
                                                      {categories.map((name) => (
                                                            <option key={name} value={name}>
                                                                  {name}
                                                            </option>
                                                      ))}
                                                </NativeSelect.Field>
                                                <NativeSelect.Indicator />
                                          </NativeSelect.Root>
                                          <Field.ErrorText>Choose a category.</Field.ErrorText>
                                    </Field.Root>
                              )}
                              <Field.Root required invalid={titleMissing}>
                                    <Field.Label>
                                          Title <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input fontSize="md" placeholder="What did you learn?" value={title} onChange={(event) => setTitle(event.target.value)} />
                                    <Field.ErrorText>Enter a title.</Field.ErrorText>
                              </Field.Root>
                              <Field.Root required invalid={descriptionMissing}>
                                    <Field.Label>
                                          Description <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Textarea fontSize="md" rows={4} placeholder="Explain it in a sentence or two" value={description} onChange={(event) => setDescription(event.target.value)} />
                                    <Field.ErrorText>Enter a short description.</Field.ErrorText>
                              </Field.Root>
                        </Stack>
                  </Dialog.Body>
                  <Dialog.Footer>
                        <Dialog.ActionTrigger asChild>
                              <Button type="button" variant="outline" colorPalette="gray">
                                    Cancel
                              </Button>
                        </Dialog.ActionTrigger>
                        <Button type="submit">Save note</Button>
                  </Dialog.Footer>
            </form>
      );
};

const AddNoteDialog = ({ onAdd, colorPalette, categories, defaultCategory }: AddNoteProps & { colorPalette: string }) => {
      const [open, setOpen] = useState(false);

      const handleAdd = (note: HabitNote) => {
            onAdd(note);
            setOpen(false);
      };

      return (
            <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)} placement="center" lazyMount unmountOnExit>
                  <Dialog.Trigger asChild>
                        <Button colorPalette={colorPalette}>
                              <LuPlus aria-hidden /> Add note
                        </Button>
                  </Dialog.Trigger>
                  <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner px="4">
                              <Dialog.Content colorPalette={colorPalette} borderRadius="2xl">
                                    <Dialog.Header>
                                          <Dialog.Title>Add a note</Dialog.Title>
                                    </Dialog.Header>
                                    <NoteForm onAdd={handleAdd} categories={categories} defaultCategory={defaultCategory} />
                                    <Dialog.CloseTrigger asChild>
                                          <CloseButton size="sm" colorPalette="gray" />
                                    </Dialog.CloseTrigger>
                              </Dialog.Content>
                        </Dialog.Positioner>
                  </Portal>
            </Dialog.Root>
      );
};

export default AddNoteDialog;
