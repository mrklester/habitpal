import { Button, HStack, Text } from "@chakra-ui/react";

const levels = [1, 2, 3, 4, 5];

interface ImpactRatingProps {
      /** From 1 to 5, or 0 when not rated yet. */
      value: number;
      onChange: (value: number) => void;
      /** Read out by screen readers. */
      label: string;
}

/** Five buttons to rate how much something helped. Choosing the current rating again clears it. */
const ImpactRating = ({ value, onChange, label }: ImpactRatingProps) => (
      <HStack role="group" aria-label={label} gap="1.5" wrap="wrap">
            {levels.map((level) => (
                  <Button
                        key={level}
                        type="button"
                        size="sm"
                        minW="9"
                        px="0"
                        borderRadius="full"
                        variant={level <= value ? "solid" : "outline"}
                        aria-label={`${level} out of 5`}
                        aria-pressed={level === value}
                        onClick={() => onChange(level === value ? 0 : level)}
                  >
                        {level}
                  </Button>
            ))}
            <Text as="span" ms="1" textStyle="sm" color="fg.muted">
                  {value ? `${value}/5` : "Not rated yet"}
            </Text>
      </HStack>
);

export default ImpactRating;
