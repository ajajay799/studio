import Image from "next/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import type { VideoDetails } from "@/lib/actions";
import { AudioLines, Clapperboard, Clock, Download, CircleDot } from "lucide-react";

interface VideoInfoCardProps {
  details: VideoDetails;
}

export function VideoInfoCard({ details }: VideoInfoCardProps) {
  return (
    <Card className="w-full max-w-4xl mx-auto overflow-hidden shadow-2xl shadow-primary/10">
      <CardContent className="p-0 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="relative aspect-video w-full md:col-span-1">
            <Image
              src={details.thumbnailUrl}
              alt={`Thumbnail for ${details.title}`}
              fill
              className="object-cover md:rounded-lg"
              data-ai-hint="video thumbnail"
            />
          </div>

          <div className="md:col-span-2 space-y-4 px-6 pb-6 md:px-0 md:pb-0">
            <CardTitle className="text-2xl font-bold font-headline">{details.title}</CardTitle>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <Badge variant="secondary" className="gap-2">
                <Clapperboard className="h-4 w-4" />
                {details.platform}
              </Badge>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{details.duration}</span>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-3 font-headline">Video Download</h3>
              <div className="space-y-3">
                {details.resolutions.map((res) => (
                  <div key={res.label} className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                       <CircleDot className="h-5 w-5 text-primary" />
                       <span className="font-semibold">{res.label}</span>
                       <Badge variant="outline">{res.size}</Badge>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
            
            <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-3 font-headline">Audio Only</h3>
              <div className="flex items-center justify-between rounded-lg border p-3 bg-muted/30">
                <div className="flex items-center space-x-3">
                  <AudioLines className="h-5 w-5 text-accent" />
                  <span className="font-semibold">MP3 Audio</span>
                  <Badge variant="outline">{details.audioSize}</Badge>
                </div>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>

          </div>
        </div>
      </CardContent>
    </Card>
  );
}
