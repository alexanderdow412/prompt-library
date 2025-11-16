export function MainContent() {
  return (
    <main className="flex-1 p-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold mb-6 tracking-tight">
          Welcome to my Prompt Library
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            This is a collection of prompts I use regularly with AI assistants
            like ChatGPT and Claude. I&apos;ve found these to be effective for
            various tasks.
          </p>
          <p>
            <strong className="text-foreground">How to use:</strong> Browse the
            topics in the sidebar, click on a prompt to view it, then use the
            &quot;Copy prompt&quot; button to copy it to your clipboard. Paste it
            into your favorite AI assistant and customize as needed.
          </p>
          <p>
            Feel free to modify these prompts to better suit your specific
            needs. The best prompts are often the ones you&apos;ve tailored to
            your own context.
          </p>
        </div>
        <div className="mt-8 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Tip:</strong> Click on any
            prompt in the sidebar to get started.
          </p>
        </div>
      </div>
    </main>
  );
}
