import { LandingTemplate } from "./LandingTemplate";
import { PortfolioTemplate } from "./PortfolioTemplate";
import { BlogTemplate } from "./BlogTemplate";

const templates: Record<string, React.ComponentType<{ content: Record<string, string> }>> = {
  landing: LandingTemplate,
  portfolio: PortfolioTemplate,
  blog: BlogTemplate,
};

export function SiteTemplate({
  slug,
  content,
}: {
  slug: string;
  content: Record<string, string>;
}) {
  const Component = templates[slug] ?? LandingTemplate;
  return <Component content={content} />;
}

export { LandingTemplate, PortfolioTemplate, BlogTemplate };
