import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";
import { Logo } from "@/components/ui/logo";
import { nav, site } from "@/config/site";

export default function GuidesLayout({ children }: LayoutProps<"/guides">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      githubUrl={site.repo}
      themeSwitch={{ enabled: false }}
      nav={{
        title: <Logo className="h-8" />,
        url: "/",
      }}
      links={nav.filter((n) => n.href !== "/guides").map((n) => ({ text: n.label, url: n.href }))}
    >
      {children}
    </DocsLayout>
  );
}
