import { redirect } from "next/navigation";
import ErrorToast from "@/components/ErrorToast";
import ValidatedForm from "@/components/FormValidation";

interface IProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function RegisterPage(props: IProps) {
  const { error } = await props.searchParams;

  async function handleRegister(formData: FormData) {
    "use server";

    const name = formData.get("name");
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/register`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, username, email, password }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      redirect(`/register?error=${encodeURIComponent(data.message)}`);
    }

    redirect("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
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
