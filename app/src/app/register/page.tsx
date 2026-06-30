import { redirect } from "next/navigation";
import User from "@/server/models/User";
import ErrorToast from "@/components/ErrorToast";
import ValidatedForm from "@/components/FormValidation";

interface IProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function RegisterPage(props: IProps) {
  const { error } = await props.searchParams;

  async function handleRegister(formData: FormData) {
    "use server";

    const name = formData.get("name") as string | null;
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await User.register({ name: name || undefined, username, email, password });
    } catch (err: any) {
      const message = err.issues
        ? err.issues.map((i: any) => i.message).join(", ")
        : err.message || "Something went wrong";
      redirect(`/register?error=${encodeURIComponent(message)}`);
    }

    redirect("/login");
  }

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-red-600 mb-6">
          Create Account
        </h1>

        <ErrorToast error={error} />

        <ValidatedForm action={handleRegister}>
          <div className="flex flex-col gap-4">
            <input
              name="name"
              type="text"
              placeholder="Full Name (optional)"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              name="username"
              type="text"
              placeholder="Username"
              required
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              required
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <button
              type="submit"
              className="bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Register
            </button>
          </div>
        </ValidatedForm>

        <p className="text-sm text-center text-gray-500 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-red-600 font-medium hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
