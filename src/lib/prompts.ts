import fs from "fs";
import path from "path";

export type Prompt = {
  slug: string;
  title: string;
  topic: string;
  content: string;
};

export type TopicWithPrompts = {
  topic: string;
  topicDisplay: string;
  prompts: Prompt[];
};

const PROMPTS_DIR = path.join(process.cwd(), "content", "prompts");

// Convert folder name to display name (e.g., "salesforce" -> "Salesforce")
function toDisplayName(name: string): string {
  return name
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Extract title from markdown content (first # heading)
function extractTitle(content: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "Untitled";
}

// Extract body content (everything after the first # heading)
function extractBody(content: string): string {
  const lines = content.split("\n");
  const titleIndex = lines.findIndex((line) => line.match(/^#\s+/));

  if (titleIndex === -1) {
    return content.trim();
  }

  // Return everything after the title line, trimmed
  return lines.slice(titleIndex + 1).join("\n").trim();
}

// Get all prompts organized by topic
export function getAllPrompts(): TopicWithPrompts[] {
  if (!fs.existsSync(PROMPTS_DIR)) {
    return [];
  }

  const topics = fs.readdirSync(PROMPTS_DIR).filter((item) => {
    const itemPath = path.join(PROMPTS_DIR, item);
    return fs.statSync(itemPath).isDirectory();
  });

  const result: TopicWithPrompts[] = [];

  for (const topic of topics) {
    const topicPath = path.join(PROMPTS_DIR, topic);
    const files = fs.readdirSync(topicPath).filter((file) =>
      file.endsWith(".md")
    );

    const prompts: Prompt[] = [];

    for (const file of files) {
      const filePath = path.join(topicPath, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const slug = file.replace(".md", "");

      prompts.push({
        slug,
        title: extractTitle(fileContent),
        topic,
        content: extractBody(fileContent),
      });
    }

    // Sort prompts alphabetically by title
    prompts.sort((a, b) => a.title.localeCompare(b.title));

    result.push({
      topic,
      topicDisplay: toDisplayName(topic),
      prompts,
    });
  }

  // Sort topics alphabetically
  result.sort((a, b) => a.topicDisplay.localeCompare(b.topicDisplay));

  return result;
}

// Get a single prompt by topic and slug
export function getPrompt(topic: string, slug: string): Prompt | null {
  const filePath = path.join(PROMPTS_DIR, topic, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");

  return {
    slug,
    title: extractTitle(fileContent),
    topic,
    content: extractBody(fileContent),
  };
}

// Get all topic/slug combinations for static path generation
export function getAllPromptPaths(): { topic: string; slug: string }[] {
  const allPrompts = getAllPrompts();
  const paths: { topic: string; slug: string }[] = [];

  for (const topicData of allPrompts) {
    for (const prompt of topicData.prompts) {
      paths.push({
        topic: topicData.topic,
        slug: prompt.slug,
      });
    }
  }

  return paths;
}
