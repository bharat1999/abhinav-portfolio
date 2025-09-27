import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  href: string;
  tags?: string[];
};

export function ProjectCard({
  title,
  description,
  image,
  imageAlt,
  href,
  imageWidth = 1200,
  imageHeight = 800,
  tags = [],
}: Project) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${title} on Figma`}
      className="group"
    >
      <Card className="h-full overflow-hidden border-border/30 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/10">
        <CardHeader className="p-0">
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={image}
              alt={imageAlt}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3 p-6">
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-foreground/60 text-pretty">
            {description}
          </p>
          {tags.length > 0 && (
            <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-muted/50 px-3 py-1 text-xs font-medium text-foreground/60 border border-border/30"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
