import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Clock, Users, Star, CheckCircle, Lock } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const CourseDetail = () => {
  const { id } = useParams();

  // Mock course data
  const course = {
    title: "Introduction to Ethical Hacking",
    instructor: "John Smith",
    rating: 4.8,
    students: 12500,
    duration: "3h 30m",
    description: "Learn the fundamentals of ethical hacking and cybersecurity. This comprehensive course covers the essential concepts, tools, and techniques used by security professionals to protect systems and networks.",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80",
    modules: [
      {
        id: 1,
        title: "Introduction to Ethical Hacking",
        lessons: [
          { id: 1, title: "What is Ethical Hacking?", duration: "15:30", isLocked: false },
          { id: 2, title: "Types of Hackers", duration: "12:45", isLocked: false },
          { id: 3, title: "Legal Considerations", duration: "18:20", isLocked: false },
          { id: 4, title: "Setting Up Your Lab", duration: "25:15", isLocked: false }
        ]
      },
      {
        id: 2,
        title: "Reconnaissance & Footprinting",
        lessons: [
          { id: 5, title: "Information Gathering Basics", duration: "20:10", isLocked: true },
          { id: 6, title: "DNS Enumeration", duration: "22:30", isLocked: true },
          { id: 7, title: "Network Scanning", duration: "28:45", isLocked: true }
        ]
      },
      {
        id: 3,
        title: "Vulnerability Assessment",
        lessons: [
          { id: 8, title: "Identifying Vulnerabilities", duration: "24:20", isLocked: true },
          { id: 9, title: "Using Vulnerability Scanners", duration: "30:15", isLocked: true },
          { id: 10, title: "Analyzing Results", duration: "19:40", isLocked: true }
        ]
      }
    ],
    features: [
      "Lifetime access to course materials",
      "Certificate of completion",
      "Hands-on lab exercises",
      "Quiz after each module",
      "Community support"
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                <span className="font-semibold">{course.rating}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <span>{course.students.toLocaleString()} students</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span>{course.duration}</span>
              </div>
            </div>

            <Link to={`/lesson/${id}/1`}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                <Play className="h-5 w-5" />
                Start Course
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Modules */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Course Content</h2>
              <div className="space-y-4">
                {course.modules.map((module) => (
                  <Card key={module.id} className="bg-card border-border p-6">
                    <h3 className="font-semibold text-lg mb-4">{module.title}</h3>
                    <div className="space-y-2">
                      {module.lessons.map((lesson) => (
                        <div 
                          key={lesson.id}
                          className="flex items-center justify-between p-3 rounded hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {lesson.isLocked ? (
                              <Lock className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Play className="h-4 w-4 text-primary" />
                            )}
                            <span className={lesson.isLocked ? "text-muted-foreground" : ""}>
                              {lesson.title}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border p-6 sticky top-24">
              <h3 className="font-semibold text-lg mb-4">What You'll Learn</h3>
              <ul className="space-y-3">
                {course.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Instructor</p>
                <p className="font-semibold">{course.instructor}</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
