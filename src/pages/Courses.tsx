import { Navbar } from "@/components/Navbar";
import { CourseCard } from "@/components/CourseCard";
import { Link } from "react-router-dom";

const Courses = () => {
  const courses = [
    {
      id: "intro-ethical-hacking",
      title: "Introduction to Ethical Hacking",
      thumbnail: "https://img.youtube.com/vi/3Kq1MIfTWCE/maxresdefault.jpg",
      duration: "2h 30m",
      students: 5234,
      rating: 4.8,
      instructor: "John Doe",
    },
    {
      id: "networking-hackers",
      title: "Networking for Hackers",
      thumbnail: "https://img.youtube.com/vi/K-WLfzXmX3U/maxresdefault.jpg",
      duration: "3h 15m",
      students: 4821,
      rating: 4.9,
      instructor: "Jane Smith",
    },
    {
      id: "linux-cybersecurity",
      title: "Linux for Cybersecurity",
      thumbnail: "https://img.youtube.com/vi/dz7Ntp7KQGA/maxresdefault.jpg",
      duration: "4h 00m",
      students: 6103,
      rating: 4.7,
      instructor: "Mike Johnson",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold gradient-text mb-8">All Courses</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link key={course.id} to={`/course/${course.id}`}>
              <CourseCard {...course} />
            </Link>
          ))}
        </div>
      </div>
      
      <footer className="text-center py-8 text-muted-foreground text-sm border-t border-border mt-16">
        © 2025 ibomma.edu. All rights reserved.
      </footer>
    </div>
  );
};

export default Courses;
