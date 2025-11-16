import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { MainContent } from "@/components/MainContent";
import { getAllPrompts } from "@/lib/prompts";

export default function Home() {
  const allPrompts = getAllPrompts();

  return (
    <div className="min-h-screen flex flex-col">
      <Header topics={allPrompts} />
      <div className="flex flex-1">
        <Sidebar topics={allPrompts} />
        <MainContent />
      </div>
    </div>
  );
}
