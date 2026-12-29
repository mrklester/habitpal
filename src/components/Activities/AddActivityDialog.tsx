import { Button, CloseButton, Dialog, Field, Input, NativeSelect, Portal, Stack, Text } from "@chakra-ui/react";
import { useState, type SubmitEvent } from "react";
import { LuPlus } from "react-icons/lu";
import type { ActivitiesSource, Activity } from "./types";

interface AddActivityProps {
      types: string[];
      field?: ActivitiesSource["activityField"];
      /** Saves the activity. The form stays open with an error when this fails. */
      onAdd: (activity: Activity) => Promise<void>;
}

/** Today in the user's time zone, as YYYY-MM-DD. */
const getToday = () => new Date().toLocaleDateString("en-CA");

const ActivityForm = ({ types, field = { label: "What I did", placeholder: "" }, onAdd }: AddActivityProps) => {
      const [today] = useState(getToday);
      const [type, setType] = useState("");
      const [drill, setDrill] = useState("");
      const [date, setDate] = useState(today);
      const [submitted, setSubmitted] = useState(false);
      const [saving, setSaving] = useState(false);
      const [saveFailed, setSaveFailed] = useState(false);

      const dateInvalid = !date || date > today;

      const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (saving) return;
            setSubmitted(true);
            if (!type || !drill.trim() || dateInvalid) return;
            setSaving(true);
            setSaveFailed(false);
            try {
                  await onAdd({ type, drill: drill.trim(), date });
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
                              <Field.Root required invalid={submitted && !type}>
                                    <Field.Label>
                                          Type of activity <Field.RequiredIndicator />
                                    </Field.Label>
                                    <NativeSelect.Root>
                                          <NativeSelect.Field fontSize="md" placeholder="Choose a type" value={type} onChange={(event) => setType(event.target.value)}>
                                                {types.map((name) => (
                                                      <option key={name} value={name}>
                                                            {name}
                                                      </option>
                                                ))}
                                          </NativeSelect.Field>
                                          <NativeSelect.Indicator />
                                    </NativeSelect.Root>
                                    <Field.ErrorText>Choose a type of activity.</Field.ErrorText>
                              </Field.Root>
                              <Field.Root required invalid={submitted && !drill.trim()}>
                                    <Field.Label>
                                          {field.label} <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input fontSize="md" maxLength={200} placeholder={field.placeholder} value={drill} onChange={(event) => setDrill(event.target.value)} />
                                    <Field.ErrorText>Enter what you did.</Field.ErrorText>
                              </Field.Root>
                              <Field.Root required invalid={submitted && dateInvalid}>
                                    <Field.Label>
                                          Date <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input type="date" fontSize="md" max={today} value={date} onChange={(event) => setDate(event.target.value)} />
                                    <Field.ErrorText>Choose today or an earlier date.</Field.ErrorText>
                              </Field.Root>
                              {saveFailed && (
                                    <Text role="alert" textStyle="sm" color="fg.error">
                                          We couldn't save your activity. Please try again.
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
                        <Button type="submit" loading={saving}>Save activity</Button>
                  </Dialog.Footer>
            </form>
      );
};

const AddActivityDialog = ({ types, field, onAdd, colorPalette }: AddActivityProps & { colorPalette: string }) => {
      const [open, setOpen] = useState(false);

      const handleAdd = async (activity: Activity) => {
            await onAdd(activity);
            setOpen(false);
      };

      return (
            <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)} placement="center" lazyMount unmountOnExit>
                  <Dialog.Trigger asChild>
                        <Button colorPalette={colorPalette}>
                              <LuPlus aria-hidden /> Add activity
                        </Button>
                  </Dialog.Trigger>
                  <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner px="4">
                              <Dialog.Content colorPalette={colorPalette} borderRadius="2xl">
                                    <Dialog.Header>
                                          <Dialog.Title>Add an activity</Dialog.Title>
                                    </Dialog.Header>
                                    <ActivityForm types={types} field={field} onAdd={handleAdd} />
                                    <Dialog.CloseTrigger asChild>
                                          <CloseButton size="sm" colorPalette="gray" />
                                    </Dialog.CloseTrigger>
                              </Dialog.Content>
                        </Dialog.Positioner>
                  </Portal>
            </Dialog.Root>
      );
};

export default AddActivityDialog;
