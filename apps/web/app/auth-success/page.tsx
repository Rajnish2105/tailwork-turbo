"use client";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/store/authStore";

export default function AuthSuccess() {
  const router = useRouter();
  const { setAccessToken } = useAuthStore();

  useEffect(() => {
    async function handleRefresh() {
      try {
        const res = await fetch(`${process.env.BACKEND_URL}/auth/refresh`, {
          method: "POST",
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to get access token");
        const { accessToken } = await res.json();
        setAccessToken(accessToken);
        router.push("/");
      } catch (error) {
        console.error("Failed to refresh token:", error);
        router.push("/auth");
      }
    }

    handleRefresh();
  }, []);

  return (
    <div>
      <div className="w-9 h-9 border-t-2 border-gray-500 rounded-full animate-spin" />
      <div>Logging in....</div>;
    </div>
  );
}
