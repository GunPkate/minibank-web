import type { Account, TransferStatus } from "@/api/types";
import { Badge } from "@/components/ui/badge";

export function StatusBadge({
  status,
}: {
  status: TransferStatus | Account["status"];
}) {
  switch (status) {
    case "COMPLETED":
      return (
        <Badge color="success" icon="check">
          Completed
        </Badge>
      );
    case "FAILED":
      return (
        <Badge color="danger" icon="close">
          Failed
        </Badge>
      );
    case "UNKNOWN":
      return (
        <Badge color="warning" icon="clock">
          Being confirmed
        </Badge>
      );
    case "ACTIVE":
      return <Badge color="success">Active</Badge>;
    case "FROZEN":
      return <Badge icon="frozen">Frozen</Badge>;
  }
}
