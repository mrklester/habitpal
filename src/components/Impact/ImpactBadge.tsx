import { Badge } from "@chakra-ui/react";

/** The rating on a card, from 1 to 5. Shows nothing when it isn't rated yet. */
const ImpactBadge = ({ impact }: { impact?: number }) =>
      impact ? (
            <Badge mt="3" variant="outline" borderRadius="full" px="2.5">
                  Impact {impact}/5
            </Badge>
      ) : null;

export default ImpactBadge;
