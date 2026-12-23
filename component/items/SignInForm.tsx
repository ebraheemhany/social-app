"use client";
import { useI18n } from "@/context/LangContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, SignInData } from "@/Schema/Schema";
import Input from "@/component/items/Input";
import GoogleButton from "@/component/items/GoogleButton";
import { LockKeyhole, Mail } from "lucide-react";

import Link from "next/link";
import { useLogin } from "@/Query/useAuth";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Cookies from "js-cookie";

const SignInForm = () => {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { mutate, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SignInData) => {
    mutate({ email: data.email, password: data.password });
  };

  useEffect(() => {
    const token = searchParams.get("token");
    const refreshToken = searchParams.get("refreshToken");

    if (token) {
      Cookies.set("accessToken", token, {
        expires: 1 / 96,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      });

      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }

      Cookies.set("isLoggedIn", "true", {
        expires: 7,
        secure: false,
        sameSite: "lax",
        path: "/",
      });

      window.history.replaceState({}, "", "/sign-in");
      router.push("/");
    }
  }, []);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
        <Link
          href="/forget-password"
          className="block w-fit text-sm text-sky hover:underline"
        >
          {t("Forgot your password?")}
        </Link>
        <button
          type="submit"
          className="btn btn-primary min-h-12 w-full text-base"
          disabled={isPending}
        >
          {isPending ? t("Signing in...") : t("Sign in")}
        </button>
      </form>

      <GoogleButton />

      <p className="mt-8 text-center text-sm text-mute">
        {t("New here?")}{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-sky hover:underline"
        >
          {t("Create an account")}
        </Link>
      </p>
    </>
  );
};

export default SignInForm;
