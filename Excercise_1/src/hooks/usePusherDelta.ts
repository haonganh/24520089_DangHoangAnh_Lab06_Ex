import { useSocialFeed } from './useSocialFeed';
import type { Post } from '../types/post';

export function usePusherDelta(initialPosts: Post[]) {
  return useSocialFeed(initialPosts);
}
