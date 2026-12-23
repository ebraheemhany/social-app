// component/items/EditPage.tsx
"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import { useUpdateProfile } from "@/Query/useUpdateProfile";
import Avatar from "./Avatar";
import Modal from "./Modal";
import { useUser } from "@/context/UserContext";
const editSchema = z.object({
  username: z.string().min(3).max(30).optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  bio: z.string().max(150).optional().or(z.literal("")),
  password: z.string().min(6).optional().or(z.literal("")),
});

type EditData = z.infer<typeof editSchema>;

type Props = {
  state: (val: boolean) => void;
  onProfileUpdated?: () => void;
};

export const EditPage = ({ state, onProfileUpdated }: Props) => {
  const { t } = useI18n();
  const { user, setUser } = useUser();
  const [preview, setPreview] = useState<string | null>(
    user?.profile_image || null,
  );
  const [file, setFile] = useState<File | null>(null);
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditData>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      username: user?.username || "",
      email: user?.email || "",
      bio: user?.bio || "",
    },
  });
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const onSubmit = (data: EditData) => {
    const formData = new FormData();
    if (data.username) formData.append("username", data.username);
    if (data.email) formData.append("email", data.email);
    if (data.bio) formData.append("bio", data.bio);
    if (data.password) formData.append("password", data.password);
    if (file) formData.append("profile_image", file);

    updateProfile(formData, {
      onSuccess: (updatedUser) => {
        // حدّث الـ Context بالبيانات الجديدة من الـ backend
        setUser({
          id: updatedUser.id,
          username: updatedUser.username,
          email: updatedUser.email,
          bio: updatedUser.bio,
          profile_image: updatedUser.profile_image,
        });
        toast.success(tr("Profile updated"));
        onProfileUpdated?.();
        state(false);
      },
      onError: (err: any) => {
        toast.error(tr(err.response?.data?.message || "Your changes weren't saved. Try again."));
      },
    });
  };

  const fields = [
    { name: "username" as const, label: "Name", type: "text" },
    { name: "email" as const, label: "Email", type: "email" },
    { name: "bio" as const, label: "Bio", type: "textarea" },
    {
      name: "password" as const,
      label: "New password (optional)",
      type: "password",
    },
  ];

  return (
    <Modal title="Edit profile" onClose={() => state(false)}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex items-center gap-4">
          <Avatar src={preview} name={user?.username} size={76} />
          <label className="btn btn-quiet cursor-pointer focus-within:outline-2 focus-within:outline-sky">
            {t("Change photo")}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />
          </label>
        </div>

        {fields.map(({ name, label, type }) => (
          <label key={name} className="block">
            <span className="mb-1.5 block text-sm font-medium text-mute">
              {t(label)}
            </span>
            {type === "textarea" ? (
              <textarea
                {...register(name)}
                dir="auto"
                rows={3}
                placeholder=" "
                className="field resize-none"
              />
            ) : (
              <input
                {...register(name)}
                type={type}
                placeholder=" "
                dir="auto"
                autoComplete={type === "password" ? "new-password" : undefined}
                className="field"
              />
            )}
            {errors[name] && (
              <span className="mt-1.5 block text-sm text-coral">
                {errors[name]?.message}
              </span>
            )}
          </label>
        ))}

        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary min-h-11 w-full"
        >
          {isPending ? t("Saving...") : t("Save changes")}
        </button>
      </form>
    </Modal>
  );
};
