'use client';

import { useState, useTransition } from 'react';
import type { VideoDetails } from '@/lib/actions';
import { fetchVideoDetails } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link2, Loader2 } from 'lucide-react';
import { VideoInfoCard } from '@/components/video-info-card';
import { SkeletonCard } from '@/components/skeleton-card';

export function VideoDownloader() {
  const [isPending, startTransition] = useTransition();
  const [videoDetails, setVideoDetails] = useState<VideoDetails | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (formData: FormData) => {
    setVideoDetails(null);

    startTransition(async () => {
      const result = await fetchVideoDetails(formData);
      if (result.message) {
        toast({
            variant: "destructive",
            title: "An error occurred",
            description: result.message,
        });
      } else if (result.videoDetails) {
        setVideoDetails(result.videoDetails);
      }
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 mt-12">
      <form action={handleSubmit} className="w-full">
        <div className="relative flex flex-col md:flex-row items-center gap-4">
            <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground md:block hidden" />
            <Input
              type="url"
              name="url"
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full md:pl-12 h-14 text-lg"
              required
            />
            <Button type="submit" disabled={isPending} size="lg" className="w-full md:w-auto h-14 text-lg shrink-0 px-8 bg-primary hover:bg-primary/90">
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Fetching...
                </>
              ) : (
                'Fetch Video'
              )}
            </Button>
        </div>
      </form>
      
      {isPending && <SkeletonCard />}
      {videoDetails && !isPending && <VideoInfoCard details={videoDetails} />}
    </div>
  );
}
