import { Button, CloseButton, Dialog, Field, Portal, Stack, Text, Textarea } from "@chakra-ui/react";
import { useState, type ReactElement, type SubmitEvent } from "react";

interface GoalFormProps {
      /** The current goal. Leave out when the habit has none yet. */
      goal?: string;
      /** Saves the goal. The form stays open with an error when this fails. */
      onSave: (goal: string) => Promise<void>;
}

const GoalForm = ({ goal: currentGoal = "", onSave }: GoalFormProps) => {
      const [goal, setGoal] = useState(currentGoal);
      const [submitted, setSubmitted] = useState(false);
      const [saving, setSaving] = useState(false);
      const [saveFailed, setSaveFailed] = useState(false);

      const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (saving) return;
            setSubmitted(true);
            if (!goal.trim()) return;
            setSaving(true);
            setSaveFailed(false);
            try {
                  await onSave(goal.trim());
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
                              <Field.Root required invalid={submitted && !goal.trim()}>
                                    <Field.Label>
                                          My goal <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Textarea fontSize="md" rows={3} maxLength={200} placeholder="What do you want to reach?" value={goal} onChange={(event) => setGoal(event.target.value)} />
                                    <Field.ErrorText>Enter your goal.</Field.ErrorText>
                              </Field.Root>
                              {saveFailed && (
                                    <Text role="alert" textStyle="sm" color="fg.error">
                                          We couldn't save your goal. Please try again.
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
                              Save goal
                        </Button>
                  </Dialog.Footer>
            </form>
      );
};

interface GoalDialogProps extends GoalFormProps {
      heading: string;
      /** The button that opens the dialog. */
      trigger: ReactElement;
      colorPalette: string;
}

/** A dialog with a form to set or change a habit's goal. */
const GoalDialog = ({ heading, trigger, colorPalette, goal, onSave }: GoalDialogProps) => {
      const [open, setOpen] = useState(false);

      const handleSave = async (newGoal: string) => {
            await onSave(newGoal);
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
                                    <GoalForm goal={goal} onSave={handleSave} />
                                    <Dialog.CloseTrigger asChild>
                                          <CloseButton size="sm" colorPalette="gray" />
                                    </Dialog.CloseTrigger>
                              </Dialog.Content>
                        </Dialog.Positioner>
                  </Portal>
            </Dialog.Root>
      );
};

export default GoalDialog;
