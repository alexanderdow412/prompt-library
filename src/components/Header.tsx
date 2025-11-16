import Link from "next/link";
import { MobileSidebar } from "./MobileSidebar";
import { TopicWithPrompts } from "@/lib/prompts";

type HeaderProps = {
  topics?: TopicWithPrompts[];
};

export function Header({ topics = [] }: HeaderProps) {
  return (
    <header className="border-b border-border px-4 md:px-6 py-4 bg-background">
      <div className="flex items-center gap-3">
        <MobileSidebar topics={topics} />
        <Link href="/" className="block hover:opacity-80 transition-opacity">
          <h1 className="text-xl font-semibold tracking-tight">
            Prompt Library
          </h1>
          <p className="text-sm text-muted-foreground hidden sm:block">
            Prompts I actually use
          </p>
        </Link>
      </div>
    </header>
  );
}
