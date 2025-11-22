import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CourseRow } from "@/components/CourseRow";

// Mock data for courses
const trendingCourses = [
  {
    id: "intro-ethical-hacking",
    title: "Introduction to Ethical Hacking",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    duration: "3h 30m",
    students: 12500,
    rating: 4.8,
    instructor: "John Smith"
  },
  {
    id: "networking-hackers",
    title: "Networking for Hackers",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    duration: "4h 15m",
    students: 9800,
    rating: 4.9,
    instructor: "Sarah Johnson"
  },
  {
    id: "linux-cybersecurity",
    title: "Linux for Cybersecurity",
    thumbnail: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80",
    duration: "5h 20m",
    students: 11200,
    rating: 4.7,
    instructor: "Mike Chen"
  },
  {
    id: "web-app-pentesting",
    title: "Web Application Penetration Testing",
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    duration: "6h 45m",
    students: 8500,
    rating: 4.9,
    instructor: "Alex Kumar"
  },
  {
    id: "python-security",
    title: "Python for Security Professionals",
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
    duration: "4h 30m",
    students: 7800,
    rating: 4.6,
    instructor: "Emily Davis"
  }
];

const newCourses = [
  {
    id: "cloud-security",
    title: "Cloud Security Fundamentals",
    thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    duration: "3h 15m",
    students: 4200,
    rating: 4.8,
    instructor: "David Lee"
  },
  {
    id: "malware-analysis",
    title: "Malware Analysis & Reverse Engineering",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    duration: "7h 30m",
    students: 3800,
    rating: 4.9,
    instructor: "Rachel Green"
  },
  {
    id: "iot-security",
    title: "IoT Security & Exploitation",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    duration: "4h 00m",
    students: 3200,
    rating: 4.7,
    instructor: "Tom Wilson"
  },
  {
    id: "mobile-hacking",
    title: "Mobile Application Security",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    duration: "5h 15m",
    students: 5600,
    rating: 4.8,
    instructor: "Lisa Wang"
  }
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      
      <div className="container mx-auto px-4 py-12 space-y-12">
        <CourseRow title="Trending Courses" courses={trendingCourses} />
        <CourseRow title="New Releases" courses={newCourses} />
        <CourseRow title="Recommended for You" courses={trendingCourses} />
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 ibomma.edu - Ethical Hacking Academy. Learn Cybersecurity Legally.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
