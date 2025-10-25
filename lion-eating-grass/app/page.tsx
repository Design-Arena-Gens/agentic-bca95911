import { LionScene } from "@/components/LionScene";

export default function Page() {
  return (
    <main className="min-h-screen bg-transparent pb-24 pt-16">
      <LionScene />
      <footer className="mx-auto mt-10 max-w-5xl px-6 text-center text-xs text-slate-500">
        Crafted for the curious: a lion&apos;s plant-based palate rendered with
        love and CSS.
      </footer>
    </main>
  );
}
