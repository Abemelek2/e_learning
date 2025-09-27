import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  price: number;
  teacherName: string;
  enrollmentCount: number;
  href: string;
}

export function CourseCard({
  id,
  title,
  description,
  imageUrl,
  price,
  teacherName,
  enrollmentCount,
  href,
}: CourseCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <div className="aspect-video relative">
          <Image
            src={imageUrl || "/course-placeholder.jpg"}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold line-clamp-1">{title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
          {description}
        </p>
        <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
          <span>{teacherName}</span>
          <span>•</span>
          <span>{enrollmentCount} students</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className="font-semibold">{formatPrice(price)}</span>
        <Button asChild>
          <Link href={href}>View Course</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}