"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
export function ProductRowActions({ id }: {id:string}) {
  const router = useRouter();
  function handleView() {
    router.push(
      `/dashboard/seller/products/details/${encodeURIComponent(id)}`,
    );
  }
   return <Button className={'py-1 cursor-pointer px-4'} onClick={handleView}>View</Button>;
}
