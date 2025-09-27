import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { UploadCloud } from "lucide-react";

interface AssignmentProps {
  details: {
    title: string;
    description: string;
    type: "text" | "file" | "both";
  };
  onSubmit?: () => void;
}

export function Assignment({ details, onSubmit }: AssignmentProps) {
  const [answer, setAnswer] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async () => {
    // Here you would typically upload the files and submit the answer
    // to your backend storage (S3, etc.)
    
    toast({
      title: "Assignment Submitted",
      description: "Your assignment has been submitted successfully.",
    });

    if (onSubmit) {
      onSubmit();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{details.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="prose max-w-none">
          <p>{details.description}</p>
        </div>

        {(details.type === "text" || details.type === "both") && (
          <div className="space-y-2">
            <Label htmlFor="answer">Your Answer</Label>
            <Textarea
              id="answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="min-h-[200px]"
            />
          </div>
        )}

        {(details.type === "file" || details.type === "both") && (
          <div className="space-y-2">
            <Label htmlFor="files">Upload Files</Label>
            <div className="border-2 border-dashed rounded-lg p-6">
              <label
                htmlFor="files"
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <UploadCloud className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </span>
                <input
                  id="files"
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
            {files.length > 0 && (
              <ul className="text-sm space-y-1 mt-2">
                {files.map((file, index) => (
                  <li key={index} className="text-muted-foreground">
                    {file.name} ({Math.round(file.size / 1024)} KB)
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSubmit}
          disabled={
            (details.type === "text" && !answer) ||
            (details.type === "file" && files.length === 0) ||
            (details.type === "both" && (!answer || files.length === 0))
          }
        >
          Submit Assignment
        </Button>
      </CardFooter>
    </Card>
  );
}