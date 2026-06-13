import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import User from "@/server/models/User";
import ErrorToast from "@/components/ErrorToast";
import ValidatedForm from "@/components/FormValidation";

interface IProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage(props: IProps) {
  const { error } = await props.searchParams;

  async function handleLogin(formData: FormData) {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const token = await User.login(email, password);
      const cookieStore = await cookies();
      cookieStore.set("Authorization", token);
    } catch (err: any) {
      const message = err.issues
        ? err.issues.map((i: any) => i.message).join(", ")
        : err.message || "Something went wrong";
      redirect(`/login?error=${encodeURIComponent(message)}`);
    }

    redirect("/");
  }

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-red-600 mb-6">
          Welcome Back
        </h1>

        <ErrorToast error={error} />

        <ValidatedForm action={handleLogin}>
          <div className="flex flex-col gap-4">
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
              Login
            </button>
          </div>
        </ValidatedForm>

        <p className="text-sm text-center text-gray-500 mt-4">
          Don&apos;t have an account?{" "}
          <a
            href="/register"
            className="text-red-600 font-medium hover:underline"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
