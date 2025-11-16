"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TopicWithPrompts } from "@/lib/prompts";

type SidebarProps = {
  topics: TopicWithPrompts[];
};

export function Sidebar({ topics }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-64 border-r border-border bg-muted/30 p-4 overflow-y-auto">
      <nav>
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
    </aside>
  );
}
