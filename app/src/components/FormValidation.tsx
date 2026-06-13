"use client";

import { toast } from "sonner";

export default function ValidatedForm({
  action,
  children,
}: {
  action: (formData: FormData) => void | Promise<void>;
  children: React.ReactNode;
}) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const inputs =
      e.currentTarget.querySelectorAll<HTMLInputElement>("input[required]");
    for (const input of inputs) {
      if (!input.value.trim()) {
        e.preventDefault();
        toast.error("Please fill in all required fields");
        input.focus();
        return;
      }
    }
  }

  return (
    <form action={action} onSubmit={handleSubmit} noValidate>
      {children}
    </form>
  );
}
