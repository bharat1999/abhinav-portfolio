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
    >
      <Card className="group h-full overflow-hidden border-border/60 transition hover:border-foreground/40">
        <CardHeader className="p-0">
          <img
            src={image}
            alt={imageAlt}
            className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </CardHeader>
        <CardContent className="space-y-2 p-4">
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-foreground/70 text-pretty">
            {description}
          </p>
          {tags.length > 0 && (
            <ul aria-label="Tags" className="mt-2 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border/70 px-2 py-0.5 text-xs text-foreground/70"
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
