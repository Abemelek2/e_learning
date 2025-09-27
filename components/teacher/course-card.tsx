import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Course } from "@/types/course";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Pencil, 
  Users, 
  BarChart,
  Eye,
  Clock
} from "lucide-react";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card>
      <CardHeader className="p-0">
        <div className="aspect-video relative">
          <Image
            src={course.imageUrl || "/course-placeholder.jpg"}
            alt={course.title}
            fill
            className="object-cover"
          />
          <Badge 
            className="absolute top-2 right-2"
            variant={course.published ? "default" : "secondary"}
          >
            {course.published ? "Published" : "Draft"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div>
          <h3 className="font-semibold truncate">{course.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {course.description}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{course._count.enrollments} students</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course._count.modules} modules</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="font-semibold">{formatPrice(Number(course.price))}</p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button asChild variant="outline" size="sm">
          <Link href={`/teacher/courses/${course.id}`}>
            <Pencil className="h-4 w-4 mr-2" />
            Edit
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href={`/teacher/courses/${course.id}/analytics`}>
            <BarChart className="h-4 w-4 mr-2" />
            Analytics
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm" className="ml-auto">
          <Link href={`/courses/${course.id}`}>
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}