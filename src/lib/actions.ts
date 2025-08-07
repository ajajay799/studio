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

    // TODO: Implement actual video details fetching logic here.
    // Replace the mocked data below with the real data fetched from an external service.
    const videoDetails: VideoDetails | null = null; // Replace with fetched data

    return { message: null, videoDetails };
  } catch (error) {
    console.error(error);
    return { message: 'Could not fetch video details. The platform may not be supported or the URL is incorrect.', videoDetails: null };
  }
}
