"use client";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          About Me
        </h2>
        <div className="mt-4 h-0.5 w-16 bg-primary" />
      </div>
      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-light">
            Hey there — I’m Abhinav Dagar, an aspiring UI/UX designer and
            passionate fitness content creator. Though I’m new to the design
            world, I’ve already rolled up my sleeves and built personal projects
            that reflect my growth, curiosity, and dedication.
            <br />
            <br />
            <span className="font-bold text-primary text-xl ">
              🎨 UI/UX Design:
            </span>
            <br />
            My Creative Journey Design is my new playground — I’m learning every
            day, experimenting with user flows, wireframes, and visual design
            systems. I’ve worked on personal projects (apps, websites,
            interfaces) that challenge me to combine aesthetics, usability, and
            purpose. My approach is simple: empathize with users, iterate
            quickly, and deliver clean, intuitive interfaces.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-light">
            <span className="font-bold text-primary text-xl">
              💪 Fitness Influencer:
            </span>
            <br /> Building Health & Community Design and fitness might seem
            worlds apart, but for me, they go hand in hand. Outside of screens,
            you’ll find me sharing workouts, wellness tips, and motivational
            content as a fitness influencer. I believe in holistic growth —
            pushing both my creative limits and physical boundaries.
          </p>
        </div>
        <div className="rounded-2xl border border-border/30 bg-card/30 backdrop-blur-sm p-8">
          <img src="/profile.png" alt="Abhinav Dagar" />
        </div>
      </div>
    </section>
  );
}
