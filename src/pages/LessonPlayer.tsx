import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CheckCircle, Lock, Play } from "lucide-react";
import { useParams, Link } from "react-router-dom";

const LessonPlayer = () => {
  const { courseId, lessonId } = useParams();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [previewTimeLeft, setPreviewTimeLeft] = useState(60);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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
        { id: 4, title: "Information Gathering", completed: false, locked: true },
        { id: 5, title: "DNS Enumeration", completed: false, locked: true }
      ]
    }
  ];

  // Preview timer countdown
  useEffect(() => {
    if (!isAuthenticated && previewTimeLeft > 0) {
      const timer = setInterval(() => {
        setPreviewTimeLeft((prev) => {
          if (prev <= 1) {
            setShowLoginModal(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isAuthenticated, previewTimeLeft]);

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
                
                {/* Preview Timer Overlay */}
                {!isAuthenticated && previewTimeLeft > 0 && (
                  <div className="absolute top-4 right-4 bg-black/80 px-4 py-2 rounded-lg">
                    <p className="text-sm text-yellow-400">
                      Preview ends in: {previewTimeLeft}s
                    </p>
                  </div>
                )}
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
                          {item.locked ? (
                            <Lock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                          ) : item.completed ? (
                            <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" />
                          ) : (
                            <Play className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                          )}
                          <span className={item.locked ? "text-muted-foreground" : ""}>
                            {item.title}
                          </span>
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

      {/* Login Modal */}
      <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl">Continue Watching</DialogTitle>
            <DialogDescription>
              Sign in or create an account to continue learning
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <Link to="/auth">
              <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
                Login / Sign Up
              </Button>
            </Link>
            <p className="text-sm text-center text-muted-foreground">
              Get unlimited access to all courses and features
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LessonPlayer;
