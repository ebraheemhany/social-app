import AppShell from "@/component/layout/AppShell";

export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell focused>{children}</AppShell>;
}
