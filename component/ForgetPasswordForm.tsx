// component/ForgetPasswordForm.tsx
"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import {
  useSendOTP,
  useVerifyOTP,
  useResetPassword,
} from "@/Query/useForgetPassword";
import {
  emailSchema,
  otpSchema,
  resetPasswordSchema,
} from "@/Schema/forgetPassword";
import type {
  EmailData,
  OtpData,
  ResetPasswordData,
} from "@/Schema/forgetPassword";
import Link from "next/link";
import { KeyRound, LockKeyhole, Mail } from "lucide-react";
import Input from "@/component/items/Input";

const ForgetPasswordForm = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const { mutate: sendOTP, isPending: sendingOTP } = useSendOTP();
  const { mutate: verifyOTP, isPending: verifyingOTP } = useVerifyOTP();
  const { mutate: resetPassword, isPending: resettingPassword } =
    useResetPassword();

  // Step 1 - Email
  const emailForm = useForm<EmailData>({
    resolver: zodResolver(emailSchema),
  });

  // Step 2 - OTP
  const otpForm = useForm<OtpData>({
    resolver: zodResolver(otpSchema),
  });

  // Step 3 - New Password
  const passwordForm = useForm<ResetPasswordData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSendOTP = (data: EmailData) => {
    sendOTP(data.email, {
      onSuccess: () => {
        setEmail(data.email);
        toast.success(tr("Code sent to your email"));
        setStep(2);
      },
      onError: (err: any) => {
        toast.error(tr(err.response?.data?.message || "The code wasn't sent. Try again."));
      },
    });
  };

  const onVerifyOTP = (data: OtpData) => {
    verifyOTP(
      { email, otp: data.otp },
      {
        onSuccess: () => {
          toast.success(tr("Code confirmed"));
          setStep(3);
        },
        onError: (err: any) => {
          toast.error(tr(err.response?.data?.message || "That code isn't right"));
        },
      },
    );
  };

  const onResetPassword = (data: ResetPasswordData) => {
    resetPassword(
      { email, otp: otpForm.getValues("otp"), newPassword: data.newPassword },
      {
        onSuccess: () => {
          toast.success(tr("Password changed"));
          router.push("/sign-in");
        },
        onError: (err: any) => {
          toast.error(tr(err.response?.data?.message || "The password wasn't changed. Try again."));
        },
      },
    );
  };

  const submitClass = "btn btn-primary min-h-12 w-full text-base";
  const headings = {
    1: {
      title: "Reset your password",
      hint: "Enter your email and we'll send you a 6-digit code.",
    },
    2: { title: "Check your email", hint: t("We sent a code to {email}.", { email }) },
    3: { title: "Choose a new password", hint: "You'll sign in with it next." },
  };

  return (
    <>
      <p className="mb-2 text-sm text-faint">{t("Step {n} of 3", { n: step })}</p>
      <h1 className="text-2xl font-extrabold">
        {t(headings[step].title)}
      </h1>
      <p className="mt-2 mb-6 break-words text-mute">{t(headings[step].hint)}</p>

      {step === 1 && (
        <form
          onSubmit={emailForm.handleSubmit(onSendOTP)}
          className="space-y-4"
        >
          <Input
            name="email"
            type="email"
            placeholder="Email"
            icon={<Mail />}
            register={emailForm.register}
            error={emailForm.formState.errors.email}
          />
          <button type="submit" disabled={sendingOTP} className={submitClass}>
            {sendingOTP ? t("Sending...") : t("Send code")}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={otpForm.handleSubmit(onVerifyOTP)} className="space-y-4">
          <Input
            name="otp"
            placeholder="6-digit code"
            icon={<KeyRound />}
            register={otpForm.register}
            error={otpForm.formState.errors.otp}
          />
          <button type="submit" disabled={verifyingOTP} className={submitClass}>
            {verifyingOTP ? t("Checking...") : t("Continue")}
          </button>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="w-full text-sm text-sky hover:underline"
          >
            {t("Use a different email")}
          </button>
        </form>
      )}

      {step === 3 && (
        <form
          onSubmit={passwordForm.handleSubmit(onResetPassword)}
          className="space-y-4"
        >
          <Input
            name="newPassword"
            type="password"
            placeholder="New password"
            icon={<LockKeyhole />}
            register={passwordForm.register}
            error={passwordForm.formState.errors.newPassword}
          />
          <Input
            name="confirmPassword"
            type="password"
            placeholder="Confirm password"
            icon={<LockKeyhole />}
            register={passwordForm.register}
            error={passwordForm.formState.errors.confirmPassword}
          />
          <button
            type="submit"
            disabled={resettingPassword}
            className={submitClass}
          >
            {resettingPassword ? t("Saving...") : t("Save password")}
          </button>
        </form>
      )}

      <p className="mt-8 text-center text-sm">
        <Link
          href="/sign-in"
          className="font-semibold text-sky hover:underline"
        >
          {t("Back to sign in")}
        </Link>
      </p>
    </>
  );
};

export default ForgetPasswordForm;
