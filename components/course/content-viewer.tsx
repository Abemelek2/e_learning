import { useEffect, useState } from "react";
import { Video } from "@/components/course/video-player";
import { PdfViewer } from "@/components/course/pdf-viewer";
import { Quiz } from "@/components/course/quiz";
import { Assignment } from "@/components/course/assignment";
import { updateCourseProgress } from "@/lib/actions/course.actions";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface ContentViewerProps {
  lessonId: string;
  type: "VIDEO" | "PDF" | "QUIZ" | "ASSIGNMENT";
  content: any;
  isCompleted: boolean;
}

export function ContentViewer({ lessonId, type, content, isCompleted }: ContentViewerProps) {
  const [completed, setCompleted] = useState(isCompleted);
  const { toast } = useToast();

  async function markAsComplete() {
    try {
      await updateCourseProgress(lessonId, true);
      setCompleted(true);
      toast({
        title: "Progress Updated",
        description: "Lesson marked as complete",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update progress",
        variant: "destructive",
      });
    }
  }

  const renderContent = () => {
    switch (type) {
      case "VIDEO":
        return <Video url={content.videoUrl} onComplete={markAsComplete} />;
      case "PDF":
        return <PdfViewer url={content.pdfUrl} />;
      case "QUIZ":
        return <Quiz questions={content.questions} onComplete={markAsComplete} />;
      case "ASSIGNMENT":
        return <Assignment details={content.details} onSubmit={markAsComplete} />;
      default:
        return <div>Unsupported content type</div>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        {renderContent()}
      </div>
      <div className="flex items-center justify-between">
        <Button
          onClick={markAsComplete}
          disabled={completed}
          variant={completed ? "secondary" : "default"}
        >
          <CheckCircle className={`mr-2 h-4 w-4 ${completed ? "text-green-500" : ""}`} />
          {completed ? "Completed" : "Mark as Complete"}
        </Button>
      </div>
    </div>
  );
}