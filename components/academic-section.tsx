"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Download,
  ExternalLink,
  MapPin,
  Calendar,
  GraduationCap,
  Briefcase,
  Award,
  Mail,
  Linkedin,
} from "lucide-react";

export function AcademicSection() {
  return (
    <section id="academic" className="section-bg-accent py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Academic Profile
          </h2>
          <div className="mt-4 h-0.5 w-16 bg-primary mx-auto" />
          <p className="mt-6 text-lg text-foreground/80 max-w-3xl mx-auto">
            Passionate UI/UX Designer & Fitness Content Creator exploring the
            intersection of design, technology, and human behavior.
          </p>
        </div>

        {/* Single Academic Profile Card */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-3 gap-0">
              {/* Profile Image & Basic Info */}
              <div className="lg:col-span-1 bg-gradient-to-br from-primary/10 to-primary/5 p-8 flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full bg-muted/50 border-4 border-primary/20 mb-6 overflow-hidden">
                  <img
                    src="/profile.png"
                    alt="Abhinav Dagar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Abhinav Dagar
                </h3>
                <p className="text-primary font-medium mb-4">
                  UI/UX Designer & Fitness Content Creator
                </p>
                <div className="space-y-2 text-sm text-foreground/70 mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Available for Projects</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Mail className="h-4 w-4" />
                    Contact
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </Button>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="lg:col-span-2 p-8">
                <div className="space-y-8">
                  {/* About */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      About
                    </h4>
                    <p className="text-foreground/80 leading-relaxed">
                      Aspiring UI/UX designer with a passion for creating
                      intuitive and engaging digital experiences. Currently
                      building expertise in user-centered design principles
                      while sharing fitness content to inspire healthy
                      lifestyles. Dedicated to combining creativity with
                      functionality to solve real-world problems through
                      thoughtful design.
                    </p>
                  </div>

                  {/* Education */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      Education
                    </h4>
                    <div className="space-y-3">
                      <div className="border-l-2 border-primary/30 pl-4">
                        <h5 className="font-medium text-foreground">
                          Bachelor of Journalism and Mass Communication
                        </h5>
                        <p className="text-sm text-foreground/70">
                          GKFTII, Noida • 2023-2026
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Experience & Skills */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      Experience & Skills
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-medium text-foreground">
                          UI/UX Design Projects
                        </h5>
                        <p className="text-sm text-foreground/70 mt-1">
                          Personal Projects & Case Studies • 2023-Present
                        </p>
                        <p className="text-xs text-foreground/60 mt-1">
                          Developing user interfaces, conducting user research,
                          and creating design systems for various applications
                        </p>
                      </div>
                      <div>
                        <h5 className="font-medium text-foreground">
                          Fitness Content Creator
                        </h5>
                        <p className="text-sm text-foreground/70 mt-1">
                          Social Media Platforms • 2022-Present • 100K+ Monthly
                          Reach
                        </p>
                        <p className="text-xs text-foreground/60 mt-1">
                          Creating engaging fitness content, workout routines,
                          and wellness tips for health-conscious audience
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Skills & Tools */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      Skills & Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">
                        Figma
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Adobe XD
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Photoshop
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Illustrator
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        User Research
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Wireframing
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Prototyping
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Design Systems
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Content Creation
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Fitness Training
                      </Badge>
                    </div>
                  </div>

                  {/* Current Focus */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">
                      Current Focus
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-muted/30 rounded-lg p-4">
                        <h5 className="font-medium text-foreground text-sm mb-2">
                          Design Growth
                        </h5>
                        <p className="text-xs text-foreground/70">
                          Expanding UI/UX skills through hands-on projects and
                          design challenges
                        </p>
                      </div>
                      <div className="bg-muted/30 rounded-lg p-4">
                        <h5 className="font-medium text-foreground text-sm mb-2">
                          Content Creation
                        </h5>
                        <p className="text-xs text-foreground/70">
                          Building fitness community through engaging and
                          educational content
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CV Download Section */}
            <div className="border-t border-border/50 bg-muted/20 p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-foreground">
                    Portfolio & Resume
                  </h3>
                  <p className="text-sm text-foreground/70 mt-1">
                    View complete portfolio and download detailed resume
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Resume
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    View Portfolio
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
