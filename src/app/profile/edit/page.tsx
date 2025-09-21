"use client";

import { useEffect, useState } from "react";
import { useAuth, User } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function EditProfilePage() {
  const { user, users, setUser, setUsers, loading } = useAuth();
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [preview, setPreview] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone || "");
      setPreview(user.avatar || "");
    }
  }, [user, loading, router]);

  if (loading || !user) return <p className="p-4">Loading...</p>;

  const handleSave = (): void => {
    if (newPassword && newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const updatedUser: User = {
      ...user,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      avatar: preview,
      password: newPassword ? newPassword.trim() : user.password,
    };

    setUser(updatedUser);
    setUsers(users.map((u) => (u._id === user._id ? updatedUser : u)));
    router.push("/profile");
  };

  const handleDeleteAvatar = (): void => {
    const updatedUser: User = { ...user, avatar: "" };
    setUser(updatedUser);
    setUsers(users.map((u) => (u._id === user._id ? updatedUser : u)));
    setPreview("");
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Edit Profile</h1>

      <div className="flex flex-col items-center mb-8">
        {preview ? (
          <Image
            src={preview}
            alt="Avatar"
            width={120}
            height={120}
            className="rounded-full mb-4"
          />
        ) : (
          <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center mb-4">
            <span className="text-gray-500 text-3xl">{name[0]}</span>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              setPreview(URL.createObjectURL(e.target.files[0]));
            }
          }}
          className="mb-2"
        />
        {preview && (
          <Button
            onClick={handleDeleteAvatar}
            className="bg-gray-400 hover:bg-gray-500"
          >
            Delete Avatar
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-4 mb-6">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 border rounded"
        />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="p-3 border rounded"
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="p-3 border rounded"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="p-3 border rounded"
        />
      </div>

      <div className="flex justify-center gap-4 flex-wrap">
        <Button
          className="bg-blue-500 hover:bg-blue-600"
          onClick={handleSave}
        >
          Save Changes
        </Button>
        <Button
          className="bg-gray-500 hover:bg-gray-600"
          onClick={() => router.push("/profile")}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}
