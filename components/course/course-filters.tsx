import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export function CourseFilters() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-medium">Price Range</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="free" />
              <Label htmlFor="free">Free</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="paid" />
              <Label htmlFor="paid">Paid</Label>
            </div>
          </div>
        </div>
        <Separator />
        <div className="space-y-4">
          <h4 className="font-medium">Level</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="beginner" />
              <Label htmlFor="beginner">Beginner</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="intermediate" />
              <Label htmlFor="intermediate">Intermediate</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="advanced" />
              <Label htmlFor="advanced">Advanced</Label>
            </div>
          </div>
        </div>
        <Separator />
        <div className="space-y-4">
          <h4 className="font-medium">Duration</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="0-2" />
              <Label htmlFor="0-2">0-2 hours</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="2-5" />
              <Label htmlFor="2-5">2-5 hours</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="5+" />
              <Label htmlFor="5+">5+ hours</Label>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}