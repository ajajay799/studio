import { Logo } from '@/components/logo';
import { VideoDownloader } from '@/components/video-downloader';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start bg-background p-4 pt-12 sm:p-8 sm:pt-16 md:p-12 md:pt-20">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <Logo />
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Media<span className="text-primary">Magnet</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          The ultimate all-in-one video downloader. Paste a link from any platform and get your video in any resolution, or as an MP3, in just a few clicks.
        </p>
      </div>
      <VideoDownloader />
    </main>
  );
}
