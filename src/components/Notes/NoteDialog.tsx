import { Button, CloseButton, Dialog, Field, Input, NativeSelect, Portal, Stack, Text, Textarea } from "@chakra-ui/react";
import { useState, type ReactElement, type SubmitEvent } from "react";
import ImpactField from "../Impact/ImpactField";
import type { HabitNote } from "./types";

interface NoteFormProps {
      /** The note to edit. Leave out to add a new one. */
      note?: HabitNote;
      /** Saves the note. The form stays open with an error when this fails. */
      onSave: (note: HabitNote) => Promise<void>;
      categories?: string[];
      defaultCategory?: string;
}

const NoteForm = ({ note, onSave, categories, defaultCategory = "" }: NoteFormProps) => {
      const [category, setCategory] = useState(note?.category ?? defaultCategory);
      const [title, setTitle] = useState(note?.title ?? "");
      const [description, setDescription] = useState(note?.description ?? "");
      const [impact, setImpact] = useState(note?.impact ?? 0);
      const [submitted, setSubmitted] = useState(false);
      const [saving, setSaving] = useState(false);
      const [saveFailed, setSaveFailed] = useState(false);

      const categoryMissing = submitted && !!categories && !category;
      const titleMissing = submitted && !title.trim();
      const descriptionMissing = submitted && !description.trim();

      const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (saving) return;
            setSubmitted(true);
            if ((categories && !category) || !title.trim() || !description.trim()) return;
            setSaving(true);
            setSaveFailed(false);
            try {
                  await onSave({ title: title.trim(), description: description.trim(), impact, ...(categories && { category }) });
            } catch {
                  setSaveFailed(true);
            } finally {
                  setSaving(false);
            }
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
                                    <Input fontSize="md" maxLength={200} placeholder="What did you learn?" value={title} onChange={(event) => setTitle(event.target.value)} />
                                    <Field.ErrorText>Enter a title.</Field.ErrorText>
                              </Field.Root>
                              <Field.Root required invalid={descriptionMissing}>
                                    <Field.Label>
                                          Description <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Textarea fontSize="md" rows={4} placeholder="Explain it in a sentence or two" value={description} onChange={(event) => setDescription(event.target.value)} />
                                    <Field.ErrorText>Enter a short description.</Field.ErrorText>
                              </Field.Root>
                              <ImpactField value={impact} onChange={setImpact} />
                              {saveFailed && (
                                    <Text role="alert" textStyle="sm" color="fg.error">
                                          We couldn't save your note. Please try again.
                                    </Text>
                              )}
                        </Stack>
                  </Dialog.Body>
                  <Dialog.Footer>
                        <Dialog.ActionTrigger asChild>
                              <Button type="button" variant="outline" colorPalette="gray">
                                    Cancel
                              </Button>
                        </Dialog.ActionTrigger>
                        <Button type="submit" loading={saving}>Save note</Button>
                  </Dialog.Footer>
            </form>
      );
};

interface NoteDialogProps extends NoteFormProps {
      heading: string;
      /** The button that opens the dialog. */
      trigger: ReactElement;
      colorPalette: string;
}

/** A dialog with a form to add or edit a note. */
const NoteDialog = ({ heading, trigger, colorPalette, onSave, ...formProps }: NoteDialogProps) => {
      const [open, setOpen] = useState(false);

      const handleSave = async (note: HabitNote) => {
            await onSave(note);
            setOpen(false);
      };

      return (
            <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)} placement="center" lazyMount unmountOnExit>
                  <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
                  <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner px="4">
                              <Dialog.Content colorPalette={colorPalette} borderRadius="2xl">
                                    <Dialog.Header>
                                          <Dialog.Title>{heading}</Dialog.Title>
                                    </Dialog.Header>
                                    <NoteForm {...formProps} onSave={handleSave} />
                                    <Dialog.CloseTrigger asChild>
                                          <CloseButton size="sm" colorPalette="gray" />
                                    </Dialog.CloseTrigger>
                              </Dialog.Content>
                        </Dialog.Positioner>
                  </Portal>
            </Dialog.Root>
      );
};

export default NoteDialog;
