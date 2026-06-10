import { ZodError } from "zod";

export default function errorHandler(error: unknown) {
  const err = error as { message: string; status: number };

  if (error instanceof ZodError) {
    err.message = error.issues.map((e) => e.message).join(", ");
    err.status = 400;
  }

  return Response.json({ message: err.message }, { status: err.status || 500 });
}
