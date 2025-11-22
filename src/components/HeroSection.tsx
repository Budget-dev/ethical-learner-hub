import { Button } from "@/components/ui/button";
import { Play, Shield } from "lucide-react";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-cyan/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-3xl space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm">Learn Ethical Hacking Legally</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Master{" "}
            <span className="gradient-text">Ethical Hacking</span>
            {" "}& Cybersecurity
          </h1>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl">
            Learn from industry experts with hands-on courses covering networking, 
            Linux, penetration testing, and advanced security techniques. Start your 
            cybersecurity journey today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link to="/courses">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Play className="h-5 w-5" />
                Start Learning
              </Button>
            </Link>
            <Link to="/course/intro-ethical-hacking">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                Watch Free Preview
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-8 text-sm">
            <div>
              <div className="text-2xl font-bold gradient-text">10,000+</div>
              <div className="text-muted-foreground">Active Students</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text">50+</div>
              <div className="text-muted-foreground">Expert Courses</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
