import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { CopyButton } from "@/components/CopyButton";
import { getAllPrompts, getPrompt, getAllPromptPaths } from "@/lib/prompts";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    topic: string;
    slug: string;
  }>;
};

// Generate static paths for all prompts at build time
export async function generateStaticParams() {
  const paths = getAllPromptPaths();
  return paths;
}

export default async function PromptPage({ params }: PageProps) {
  const { topic, slug } = await params;
  const allPrompts = getAllPrompts();
  const prompt = getPrompt(topic, slug);

  if (!prompt) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header topics={allPrompts} />
      <div className="flex flex-1">
        <Sidebar topics={allPrompts} />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-3xl">
            <div className="flex items-center justify-between mb-6 gap-4">
              <h2 className="text-xl md:text-2xl font-semibold">{prompt.title}</h2>
              <CopyButton text={prompt.content} />
            </div>
            <div className="bg-muted/30 rounded-lg p-4 md:p-6">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {prompt.content}
              </pre>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
