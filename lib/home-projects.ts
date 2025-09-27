export type HomeProject = {
  title: string
  description?: string
  figmaUrl: string
  thumbUrl?: string
  tags?: string[]
}

export const homeProjects: HomeProject[] = [
  {
    title: "Fitness Coaching App — Mobile UI",
    description: "Progress tracking, workout plans, and habit loops.",
    figmaUrl: "https://www.figma.com/file/your-mobile-ui",
    thumbUrl: "/mobile-fitness-ui-dark.jpg",
    tags: ["Product", "Mobile", "UI"],
  },
  {
    title: "Nutrition Planner — Dashboard",
    description: "Macro-based weekly plans and shopping lists.",
    figmaUrl: "https://www.figma.com/file/your-dashboard-ui",
    thumbUrl: "/nutrition-dashboard-dark.jpg",
    tags: ["Dashboard", "Web", "UX"],
  },
  {
    title: "Creator Collab Toolkit",
    description: "Brief templates, content calendar, and analytics.",
    figmaUrl: "https://www.figma.com/file/your-creator-toolkit",
    thumbUrl: "/creator-toolkit-dark.jpg",
    tags: ["Systems", "Toolkit", "UX"],
  },
]
