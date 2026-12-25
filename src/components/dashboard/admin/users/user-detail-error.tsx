import { AlertCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { BackToUsersButton } from "./back-to-users-button";

const USERS_LIST_PATH = "/dashboard/admin/users";

type UserDetailErrorProps = {
  title: string;
  message: string;
};

export function UserDetailError({ title, message }: UserDetailErrorProps) {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                    <BackToUsersButton path={USERS_LIST_PATH} />

      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
          <AlertCircle
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <h1 className="text-lg font-semibold">{title}</h1>
          <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}
