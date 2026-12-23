import Header from "@/component/items/Header";
import BottomNav from "@/component/items/NaveBar";
import LeftSection from "@/component/leftSection/leftSection";
import RighteSection from "@/component/righteSection/righteSection";
import SessionSync from "./SessionSync";

type Props = {
  children: React.ReactNode;
  /** One wide area without side columns; fills the screen on phones (chat). */
  focused?: boolean;
};

export default function AppShell({ children, focused = false }: Props) {
  if (focused) {
    return (
      <>
        <SessionSync />
        <div className="hidden md:block">
          <Header />
        </div>
        <main className="mx-auto w-full max-w-[1200px] md:p-5">{children}</main>
      </>
    );
  }

  return (
    <>
      <SessionSync />
      <Header />
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-start gap-5 px-2.5 pt-3 pb-24 sm:px-5 sm:pt-5 md:pb-10">
        <LeftSection />
        <main className="mx-auto min-w-0 max-w-[640px] flex-1 has-[[data-wide]]:max-w-none">
          {children}
        </main>
        <RighteSection />
      </div>
      <BottomNav />
    </>
  );
}
