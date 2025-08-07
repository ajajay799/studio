'use server';

import { detectPlatform } from '@/ai/flows/detect-platform';
import { z } from 'zod';

const schema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

export interface VideoDetails {
  platform: string;
  thumbnailUrl: string;
  title: string;
  duration: string;
  resolutions: { label: string; size: string }[];
  audioSize: string;
}

export async function fetchVideoDetails(formData: FormData): Promise<{ message: string | null; videoDetails: VideoDetails | null }> {
  const validatedFields = schema.safeParse({
    url: formData.get('url'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.url?.[0] || 'Invalid input.',
      videoDetails: null,
    };
  }

  const { url } = validatedFields.data;

  try {
    const { platform } = await detectPlatform({ videoUrl: url });

    // Simulate API call and data fetching
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mocked data
    const videoDetails: VideoDetails = {
      platform: platform || 'Unknown',
      thumbnailUrl: 'https://placehold.co/1280x720.png',
      title: 'Exploring the Wonders of the Cosmos: A Journey Through Space',
      duration: '12:34',
      resolutions: [
        { label: '1080p', size: '125.8 MB' },
        { label: '720p', size: '78.2 MB' },
        { label: '480p', size: '45.5 MB' },
        { label: '360p', size: '22.1 MB' },
      ],
      audioSize: '11.5 MB'
    };

    return { message: null, videoDetails };
  } catch (error) {
    console.error(error);
    return { message: 'Could not fetch video details. The platform may not be supported or the URL is incorrect.', videoDetails: null };
  }
}
