import { useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';
import { toast } from 'sonner';

interface VolunteerSignUpData {
  name: string;
  email: string;
  interests: string;
}

export function useVolunteerSignUpMutation() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: VolunteerSignUpData) => {
      if (!actor) throw new Error('Actor not available');
      await actor.submitVolunteerSignUp(data.name, data.email, data.interests);
    },
    onSuccess: () => {
      toast.success('Thank you for volunteering!', {
        description: 'We will contact you soon with more information.',
      });
    },
    onError: (error: any) => {
      console.error('Volunteer sign-up error:', error);
      toast.error('Failed to submit volunteer registration', {
        description: 'Please try again later.',
      });
    },
  });
}
