"use client";

import { useEffect } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ProfileDashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) return <p className="p-4">Loading...</p>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">My Profile</h1>

      <div className="flex flex-col items-center mb-10">
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt="User Avatar"
            width={120}
            height={120}
            className="rounded-full mb-4"
            priority
          />
        ) : (
          <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center mb-4">
            <span className="text-gray-500 text-3xl">{user.name?.[0] || "U"}</span>
          </div>
        )}
        <h2 className="text-xl font-semibold">{user.name}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-4 border rounded shadow-sm hover:shadow-md transition">
          <p className="text-gray-500">Email</p>
          <p className="font-medium">{user.email}</p>
        </div>

        {user.phone && (
          <div className="p-4 border rounded shadow-sm hover:shadow-md transition">
            <p className="text-gray-500">Phone</p>
            <p className="font-medium">{user.phone}</p>
          </div>
        )}

        <div className="p-4 border rounded shadow-sm hover:shadow-md transition">
          <p className="text-gray-500">User ID</p>
          <p className="font-medium">{user._id}</p>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <Button onClick={() => logout()} className="bg-red-500 hover:bg-red-600">
          Logout
        </Button>
        <Button onClick={() => router.push("/profile/edit")} className="bg-blue-500 hover:bg-blue-600">
          Edit Profile
        </Button>
      </div>
    </div>
  );
}
