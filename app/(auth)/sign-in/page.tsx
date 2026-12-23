import { Suspense } from "react";
import AuthTitle from "@/component/items/AuthTitle";
import SignInForm from "@/component/items/SignInForm";

const SignIn = () => (
  <>
    <AuthTitle phrase="Welcome back" />
    <Suspense fallback={<div className="skeleton h-72 rounded-2xl" />}>
      <SignInForm />
    </Suspense>
  </>
);

export default SignIn;
