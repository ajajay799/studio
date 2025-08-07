import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export function SkeletonCard() {
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <Skeleton className="aspect-video w-full rounded-lg" />
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-8 w-3/4 rounded-md" />
            <div className="flex items-center space-x-4">
              <Skeleton className="h-5 w-20 rounded-md" />
              <Skeleton className="h-5 w-24 rounded-md" />
            </div>
            <Separator />
            <div className="space-y-3">
              <Skeleton className="h-6 w-48 rounded-md mb-2" />
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Skeleton className="h-5 w-5 rounded-full" />
                    <Skeleton className="h-5 w-24 rounded-md" />
                  </div>
                  <Skeleton className="h-9 w-28 rounded-md" />
                </div>
              ))}
            </div>
            <Separator />
            <div className="space-y-3">
              <Skeleton className="h-6 w-32 rounded-md mb-2" />
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <Skeleton className="h-5 w-24 rounded-md" />
                <Skeleton className="h-10 w-32 rounded-md" />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
