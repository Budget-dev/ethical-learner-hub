import { Search, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[linear-gradient(to_right,hsl(0_0%_20%)_0%,hsl(0_0%_13%)_51%,hsl(0_0%_0%)_100%)] border-b border-border shadow-[0_0_8px_hsl(0_0%_2%)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-xl font-bold gradient-text tracking-wide">ibomma.edu</div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search courses..."
                className="pl-10 bg-card border-border focus:border-primary"
              />
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            <Link to="/courses" className="hidden md:block text-sm hover:text-bappam-yellow transition-colors tracking-wide">
              Courses
            </Link>
            <Link to="/certificate" className="hidden md:block text-sm hover:text-bappam-yellow transition-colors tracking-wide">
              Certificate
            </Link>
            <Button variant="ghost" size="icon" className="hover:text-bappam-yellow">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden hover:text-bappam-yellow">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search courses..."
              className="pl-10 bg-card border-border"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};
