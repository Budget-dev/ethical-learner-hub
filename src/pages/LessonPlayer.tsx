import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Play } from "lucide-react";
import { useParams, Link } from "react-router-dom";

const LessonPlayer = () => {
  const { courseId, lessonId } = useParams();

  // Mock lesson data
  const lesson = {
    title: "What is Ethical Hacking?",
    videoUrl: "https://www.youtube.com/embed/3Kq1MIfTWCE",
    description: "Introduction to ethical hacking, covering the fundamentals and importance of cybersecurity.",
    duration: "15:30"
  };

  const modules = [
    {
      id: 1,
      title: "Introduction",
      lessons: [
        { id: 1, title: "What is Ethical Hacking?", completed: false },
        { id: 2, title: "Types of Hackers", completed: false },
        { id: 3, title: "Legal Considerations", completed: false }
      ]
    },
    {
      id: 2,
      title: "Reconnaissance",
      lessons: [
        { id: 4, title: "Information Gathering", completed: false },
        { id: 5, title: "DNS Enumeration", completed: false }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-3">
            <Card className="bg-card border-border overflow-hidden">
              <div className="relative aspect-video bg-black">
                <iframe
                  src={lesson.videoUrl}
                  title={lesson.title}
                  className="w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>

              <div className="p-6">
                <h1 className="text-2xl font-bold mb-2">{lesson.title}</h1>
                <p className="text-muted-foreground mb-4">{lesson.description}</p>
                
                <div className="flex gap-4">
                  <Button className="bg-primary hover:bg-primary/90">
                    Mark as Complete
                  </Button>
                  <Button variant="outline">
                    Next Lesson
                  </Button>
                </div>
              </div>
            </Card>

            {/* Ad Space */}
            <Card className="mt-8 bg-card border-border p-8">
              <div className="text-center text-muted-foreground">
                <p className="text-sm">Advertisement</p>
                <div className="h-32 flex items-center justify-center">
                  Ad Space
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Course Modules */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border p-4 sticky top-24">
              <h3 className="font-semibold mb-4">Course Content</h3>
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {modules.map((module) => (
                  <div key={module.id}>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">
                      {module.title}
                    </h4>
                    <div className="space-y-1">
                      {module.lessons.map((item) => (
                        <Link
                          key={item.id}
                          to={`/lesson/${courseId}/${item.id}`}
                          className={`flex items-center gap-2 p-2 rounded text-sm hover:bg-muted/50 transition-colors ${
                            item.id.toString() === lessonId ? "bg-muted" : ""
                          }`}
                        >
                          {item.completed ? (
                            <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" />
                          ) : (
                            <Play className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                          )}
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      <footer className="text-center py-8 text-muted-foreground text-sm border-t border-border">
        © 2025 ibomma.edu. All rights reserved.
      </footer>
    </div>
  );
};

export default LessonPlayer;
