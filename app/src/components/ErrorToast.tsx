"use client";

import { useEffect } from "react";
import { toast } from "sonner";

interface IProps {
  error?: string;
}

export default function ErrorToast({ error }: IProps) {
  useEffect(() => {
    if (error) {
      toast.error(decodeURIComponent(error), { id: "auth-error" });
    }
  }, [error]);

  return null;
}
