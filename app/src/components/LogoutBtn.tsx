"use client";

import { handleLogout } from "@/actions";

export default function LogoutBtn() {
  return (
    <button
      onClick={async () => {
        await handleLogout();
        window.location.href = "/";
      }}
      className="text-sm font-medium bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors"
    >
      Logout
    </button>
  );
}
