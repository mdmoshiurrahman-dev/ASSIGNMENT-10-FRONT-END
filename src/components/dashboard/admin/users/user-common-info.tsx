import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { AdminUserDetail } from "./types";
import { CopyableUserId } from "./copyable-user-id";
import { DetailField } from "./user-detail-field";
import { formatDateTime } from "./user-detail-utils";

type UserCommonInfoProps = {
  user: AdminUserDetail;
  className?: string;
};

export function UserCommonInfo({ user, className }: UserCommonInfoProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Common Information</CardTitle>
        <CardDescription>Basic account details for this user.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Phone" value={user.phone} />
          <DetailField label="Bio" value={user.bio} />
        </dl>

        <Separator />

        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField
            label="Created At"
            value={formatDateTime(user.createdAt)}
          />
          <DetailField
            label="Updated At"
            value={formatDateTime(user.updatedAt)}
          />
          <div className="sm:col-span-2">
            <CopyableUserId userId={user._id} />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
