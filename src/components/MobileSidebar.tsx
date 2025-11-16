"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TopicWithPrompts } from "@/lib/prompts";

type MobileSidebarProps = {
  topics: TopicWithPrompts[];
};

export function MobileSidebar({ topics }: MobileSidebarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle>Topics</SheetTitle>
        </SheetHeader>
        <nav className="p-4 overflow-y-auto">
          {topics.length === 0 ? (
            <div className="text-sm text-muted-foreground italic">
              No prompts yet
            </div>
          ) : (
            <div className="space-y-4">
              {topics.map((topicData) => (
                <div key={topicData.topic}>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    {topicData.topicDisplay}
                  </div>
                  <ul className="space-y-1">
                    {topicData.prompts.map((prompt) => {
                      const promptPath = `/prompts/${prompt.topic}/${prompt.slug}`;
                      const isActive = pathname === promptPath;

                      return (
                        <li key={prompt.slug}>
                          <Link
                            href={promptPath}
                            onClick={() => setOpen(false)}
                            className={`block text-sm py-1 px-2 rounded transition-colors ${
                              isActive
                                ? "bg-accent font-medium"
                                : "hover:bg-accent/50"
                            }`}
                          >
                            {prompt.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
