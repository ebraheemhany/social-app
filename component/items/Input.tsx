"use client";

import { useState } from "react";
import {
  FieldError,
  UseFormRegister,
  FieldValues,
  Path,
} from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/context/LangContext";

type InputProps<T extends FieldValues> = {
  name: Path<T>;
  type?: string;
  placeholder: string;
  icon: React.ReactNode;
  register: UseFormRegister<T>;
  error?: FieldError;
};

const Input = <T extends FieldValues>({
  name,
  type = "text",
  placeholder,
  icon,
  register,
  error,
}: InputProps<T>) => {
  const { t } = useI18n();
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 start-4 -translate-y-1/2 text-faint [&_svg]:size-[18px]">
          {icon}
        </span>
        <input
          type={inputType}
          {...register(name)}
          className={`field h-12 ps-11 ${isPassword ? "pe-12" : ""} ${error ? "border-coral" : ""}`}
          placeholder={t(placeholder)}
          aria-label={t(placeholder)}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? t("Hide password") : t("Show password")}
            className="icon-btn absolute top-1/2 end-1.5 -translate-y-1/2"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-coral">
          {t(error.message ?? "")}
        </p>
      )}
    </div>
  );
};

export default Input;
