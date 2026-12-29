import { Button, CloseButton, Dialog, Field, Input, NativeSelect, Portal, Stack, Text } from "@chakra-ui/react";
import { useState, type ReactElement, type SubmitEvent } from "react";
import ImpactField from "../Impact/ImpactField";
import type { ActivitiesSource, Activity } from "./types";

interface ActivityFormProps {
      /** The activity to edit. Leave out to add a new one. */
      activity?: Activity;
      types: string[];
      field?: ActivitiesSource["activityField"];
      /** Saves the activity. The form stays open with an error when this fails. */
      onSave: (activity: Activity) => Promise<void>;
}

/** Today in the user's time zone, as YYYY-MM-DD. */
const getToday = () => new Date().toLocaleDateString("en-CA");

const ActivityForm = ({ activity, types, field = { label: "What I did", placeholder: "" }, onSave }: ActivityFormProps) => {
      const [today] = useState(getToday);
      const [type, setType] = useState(activity?.type ?? "");
      const [drill, setDrill] = useState(activity?.drill ?? "");
      const [date, setDate] = useState(activity?.date ?? today);
      const [impact, setImpact] = useState(activity?.impact ?? 0);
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
                  await onSave({ type, drill: drill.trim(), date, impact });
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
                              <ImpactField value={impact} onChange={setImpact} />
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

interface ActivityDialogProps extends ActivityFormProps {
      heading: string;
      /** The button that opens the dialog. */
      trigger: ReactElement;
      colorPalette: string;
}

/** A dialog with a form to add or edit an activity. */
const ActivityDialog = ({ heading, trigger, colorPalette, onSave, ...formProps }: ActivityDialogProps) => {
      const [open, setOpen] = useState(false);

      const handleSave = async (activity: Activity) => {
            await onSave(activity);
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
                                    <ActivityForm {...formProps} onSave={handleSave} />
                                    <Dialog.CloseTrigger asChild>
                                          <CloseButton size="sm" colorPalette="gray" />
                                    </Dialog.CloseTrigger>
                              </Dialog.Content>
                        </Dialog.Positioner>
                  </Portal>
            </Dialog.Root>
      );
};

export default ActivityDialog;
