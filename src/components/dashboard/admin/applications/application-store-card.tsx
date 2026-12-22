import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";

import type { AdminSellerApplicationDetail } from "./types";

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

type ApplicationStoreCardProps = {
  application: AdminSellerApplicationDetail;
  className?: string;
};

export function ApplicationStoreCard({
  application,
  className,
}: ApplicationStoreCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Store Application</CardTitle>
        <CardDescription>
          Details submitted by the applicant.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Store Name" value={application.storeName} />
          <DetailField label="Contact Email" value={application.contactEmail} />
          <div className="sm:col-span-2">
            <DetailField
              label="Store Description"
              value={application.storeDescription}
            />
          </div>
          <div className="sm:col-span-2">
            <DetailField
              label="What They Plan to Sell"
              value={application.plannedProducts}
            />
          </div>
          <div className="sm:col-span-2">
            <DetailField label="Social Links">
              {application.socialLinks.length > 0 ? (
                <ul className="flex flex-col gap-1">
                  {application.socialLinks.map((link, index) => (
                    <li key={`${link}-${index}`}>
                      {isHttpUrl(link) ? (
                        <a
                          href={link.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all text-primary underline-offset-4 hover:underline"
                        >
                          {link}
                        </a>
                      ) : (
                        <span className="break-all">{link}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-muted-foreground">Not provided</span>
              )}
            </DetailField>
          </div>
          <DetailField
            label="Terms Accepted"
            value={application.termsAccepted ? "Accepted" : "Not accepted"}
          />
          <DetailField label="Last Updated" value={formatDateTime(application.updatedAt)} />
        </dl>
      </CardContent>
    </Card>
  );
}
