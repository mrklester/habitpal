import { Box, Text } from "@chakra-ui/react";
import ImpactRating from "./ImpactRating";

/** The optional rating in the forms to add or edit a note or activity. */
const ImpactField = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => (
      <Box>
            <Text mb="1.5" textStyle="sm" fontWeight="medium">
                  Impact (optional)
            </Text>
            <ImpactRating value={value} onChange={onChange} label="Impact" />
            <Text mt="1.5" textStyle="xs" color="fg.muted">
                  How much did this help you reach your goal? Skip this if you're not sure yet.
            </Text>
      </Box>
);

export default ImpactField;
