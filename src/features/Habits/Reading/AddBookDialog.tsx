import { Button, CloseButton, Dialog, Field, Input, Portal, Stack, Text } from "@chakra-ui/react";
import { useState, type SubmitEvent } from "react";
import { LuPlus } from "react-icons/lu";
import type { NewBook } from "./types";

interface AddBookProps {
      /** Saves the book. The form stays open with an error when this fails. */
      onAdd: (book: NewBook) => Promise<void>;
}

const BookForm = ({ onAdd }: AddBookProps) => {
      const [title, setTitle] = useState("");
      const [author, setAuthor] = useState("");
      const [lastPage, setLastPage] = useState("0");
      const [submitted, setSubmitted] = useState(false);
      const [saving, setSaving] = useState(false);
      const [saveFailed, setSaveFailed] = useState(false);

      const lastPageInvalid = !/^\d{1,5}$/.test(lastPage);

      const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (saving) return;
            setSubmitted(true);
            if (!title.trim() || !author.trim() || lastPageInvalid) return;
            setSaving(true);
            setSaveFailed(false);
            try {
                  await onAdd({ title: title.trim(), author: author.trim(), lastPage: Number(lastPage) });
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
                              <Field.Root required invalid={submitted && !title.trim()}>
                                    <Field.Label>
                                          Title <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input fontSize="md" maxLength={200} placeholder="e.g. Atomic Habits" value={title} onChange={(event) => setTitle(event.target.value)} />
                                    <Field.ErrorText>Enter the book's title.</Field.ErrorText>
                              </Field.Root>
                              <Field.Root required invalid={submitted && !author.trim()}>
                                    <Field.Label>
                                          Author <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input fontSize="md" maxLength={100} placeholder="e.g. James Clear" value={author} onChange={(event) => setAuthor(event.target.value)} />
                                    <Field.ErrorText>Enter the author's name.</Field.ErrorText>
                              </Field.Root>
                              <Field.Root required invalid={submitted && lastPageInvalid}>
                                    <Field.Label>
                                          Last page read <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input fontSize="md" inputMode="numeric" maxLength={5} value={lastPage} onChange={(event) => setLastPage(event.target.value)} />
                                    <Field.HelperText>Use 0 if you haven't started yet.</Field.HelperText>
                                    <Field.ErrorText>Enter a page number.</Field.ErrorText>
                              </Field.Root>
                              {saveFailed && (
                                    <Text role="alert" textStyle="sm" color="fg.error">
                                          We couldn't save your book. Please try again.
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
                        <Button type="submit" loading={saving}>
                              Save book
                        </Button>
                  </Dialog.Footer>
            </form>
      );
};

const AddBookDialog = ({ onAdd, colorPalette }: AddBookProps & { colorPalette: string }) => {
      const [open, setOpen] = useState(false);

      const handleAdd = async (book: NewBook) => {
            await onAdd(book);
            setOpen(false);
      };

      return (
            <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)} placement="center" lazyMount unmountOnExit>
                  <Dialog.Trigger asChild>
                        <Button colorPalette={colorPalette}>
                              <LuPlus aria-hidden /> Add book
                        </Button>
                  </Dialog.Trigger>
                  <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner px="4">
                              <Dialog.Content colorPalette={colorPalette} borderRadius="2xl">
                                    <Dialog.Header>
                                          <Dialog.Title>Add a book</Dialog.Title>
                                    </Dialog.Header>
                                    <BookForm onAdd={handleAdd} />
                                    <Dialog.CloseTrigger asChild>
                                          <CloseButton size="sm" colorPalette="gray" />
                                    </Dialog.CloseTrigger>
                              </Dialog.Content>
                        </Dialog.Positioner>
                  </Portal>
            </Dialog.Root>
      );
};

export default AddBookDialog;
