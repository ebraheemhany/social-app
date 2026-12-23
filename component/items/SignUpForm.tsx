"use client";

import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Mail, User } from "lucide-react";
import { signUpSchema, SignUpData } from "@/Schema/Schema";
import GoogleButton from "@/component/items/GoogleButton";
import Input from "@/component/items/Input";
import { useRegister } from "@/Query/useAuth";

const SignUpForm = () => {
  const { t } = useI18n();
  // useRegister shows the result toast and redirects once the server answers
  const { mutate, isPending } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data: SignUpData) => {
    mutate({
      email: data.email,
      password: data.password,
      username: data.username,
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          name="username"
          placeholder="Full name"
          icon={<User />}
          register={register}
          error={errors.username}
        />
        <Input
          name="email"
          type="email"
          placeholder="Email"
          icon={<Mail />}
          register={register}
          error={errors.email}
        />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          icon={<LockKeyhole />}
          register={register}
          error={errors.password}
        />
        <Input
          name="restpassword"
          type="password"
          placeholder="Confirm password"
          icon={<LockKeyhole />}
          register={register}
          error={errors.restpassword}
        />
        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary min-h-12 w-full text-base"
        >
          {isPending ? t("Creating account...") : t("Create account")}
        </button>
      </form>

      <GoogleButton />

      <p className="mt-8 text-center text-sm text-mute">
        {t("Already have an account?")}{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-sky hover:underline"
        >
          {t("Sign in")}
        </Link>
      </p>
    </>
  );
};

export default SignUpForm;
