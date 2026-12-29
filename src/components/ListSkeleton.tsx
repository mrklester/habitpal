import { Box, Skeleton, SkeletonText, Stack, VisuallyHidden } from "@chakra-ui/react";

/** Placeholder cards shown while a list loads. The label is read out by screen readers. */
const ListSkeleton = ({ label }: { label: string }) => (
      <Stack role="status" mt="4" gap="3">
            <VisuallyHidden>{label}</VisuallyHidden>
            {[1, 2, 3].map((item) => (
                  <Box key={item} aria-hidden p={{ base: "4", md: "5" }} bg="bg.panel" borderWidth="1px" borderRadius="2xl">
                        <Skeleton height="5" width="50%" />
                        <SkeletonText mt="3" noOfLines={2} />
                  </Box>
            ))}
      </Stack>
);

export default ListSkeleton;
