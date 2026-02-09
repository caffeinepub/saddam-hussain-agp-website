import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactMessage, VolunteerSignUp } from '../backend';

type Submission = {
  type: 'volunteer' | 'contact';
  name: string;
  email: string;
  message?: string;
  interests?: string;
  timestamp: bigint;
};

export function useAdminSubmissions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Submission[]>({
    queryKey: ['adminSubmissions'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');

      const [volunteers, contacts] = await Promise.all([
        actor.getVolunteerSignUps(),
        actor.getContactMessages(),
      ]);

      const volunteerSubmissions: Submission[] = volunteers.map((v: VolunteerSignUp) => ({
        type: 'volunteer' as const,
        name: v.name,
        email: v.email,
        interests: v.interests,
        timestamp: v.timestamp,
      }));

      const contactSubmissions: Submission[] = contacts.map((c: ContactMessage) => ({
        type: 'contact' as const,
        name: c.name,
        email: c.email,
        message: c.message,
        timestamp: c.timestamp,
      }));

      const allSubmissions = [...volunteerSubmissions, ...contactSubmissions];
      allSubmissions.sort((a, b) => Number(b.timestamp - a.timestamp));

      return allSubmissions;
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}
