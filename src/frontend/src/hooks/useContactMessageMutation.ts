import { useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';
import { toast } from 'sonner';

interface ContactMessageData {
  name: string;
  email: string;
  message: string;
}

export function useContactMessageMutation() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: ContactMessageData) => {
      if (!actor) throw new Error('Actor not available');
      await actor.submitContactMessage(data.name, data.email, data.message);
    },
    onSuccess: () => {
      toast.success('Message sent successfully!', {
        description: 'We will respond to your message as soon as possible.',
      });
    },
    onError: (error: any) => {
      console.error('Contact message error:', error);
      toast.error('Failed to send message', {
        description: 'Please try again later.',
      });
    },
  });
}
