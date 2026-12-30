export const links: Record<string, string> = {
  "example-project": "https://laibaazeem3250-ship-it.github.io/cafe-amora-frontend/",
  "cafe-amora": "https://laibaazeem3250-ship-it.github.io/cafe-amora-frontend/",
  "java-paint-app": "https://github.com/laibaazeem3250-ship-it/java-paint-app",
};

export function findLink(slug: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(links, slug) ? links[slug] : undefined;
}
