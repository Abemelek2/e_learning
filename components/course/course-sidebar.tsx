import { useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  Book, 
  Video, 
  FileText, 
  CheckCircle2, 
  PenSquare,
  ChevronRight
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

interface Module {
  id: string;
  title: string;
  lessons: {
    id: string;
    title: string;
    type: "VIDEO" | "PDF" | "QUIZ" | "ASSIGNMENT";
    completed: boolean;
  }[];
}

interface CourseSidebarProps {
  modules: Module[];
  courseId: string;
}

const contentTypeIcons = {
  VIDEO: Video,
  PDF: FileText,
  QUIZ: PenSquare,
  ASSIGNMENT: Book,
};

export function CourseSidebar({ modules, courseId }: CourseSidebarProps) {
  const pathname = usePathname();

  const getLessonIcon = useCallback((type: keyof typeof contentTypeIcons) => {
    const Icon = contentTypeIcons[type];
    return <Icon className="h-4 w-4" />;
  }, []);

  return (
    <ScrollArea className="h-[calc(100vh-4rem)] w-80 border-r">
      <div className="p-4 space-y-4">
        {modules.map((module) => (
          <div key={module.id} className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <ChevronRight className="h-4 w-4" />
              {module.title}
            </h3>
            <div className="ml-6 space-y-1">
              {module.lessons.map((lesson) => {
                const lessonPath = `/courses/${courseId}/lessons/${lesson.id}`;
                const isActive = pathname === lessonPath;

                return (
                  <Button
                    key={lesson.id}
                    variant="ghost"
                    asChild
                    className={cn(
                      "w-full justify-start gap-2 font-normal",
                      isActive && "bg-accent",
                      lesson.completed && "text-muted-foreground"
                    )}
                  >
                    <Link href={lessonPath}>
                      {getLessonIcon(lesson.type)}
                      <span className="truncate">{lesson.title}</span>
                      {lesson.completed && (
                        <CheckCircle2 className="h-4 w-4 text-green-500 ml-auto shrink-0" />
                      )}
                    </Link>
                  </Button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}