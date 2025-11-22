import { Clock, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";

interface CourseCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  students: number;
  rating: number;
  instructor: string;
}

export const CourseCard = ({ id, title, thumbnail, duration, students, rating, instructor }: CourseCardProps) => {
  return (
    <Link to={`/course/${id}`}>
      <Card className="group overflow-hidden bg-card border-border card-hover cursor-pointer">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs">
            {duration}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">{instructor}</p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              <span>{rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{students.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};
