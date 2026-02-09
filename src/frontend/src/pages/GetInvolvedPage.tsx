import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useVolunteerSignUpMutation } from '../hooks/useVolunteerSignUpMutation';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function GetInvolvedPage() {
  usePageMeta({
    title: 'Get Involved - Saddam Hussain (AGP)',
    description: 'Join our campaign and volunteer to make a difference in Chenga District. Your participation matters.',
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interests: '',
    honeypot: '',
  });

  const volunteerMutation = useVolunteerSignUpMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.honeypot) {
      return;
    }

    await volunteerMutation.mutateAsync({
      name: formData.name.trim(),
      email: formData.email.trim(),
      interests: formData.interests.trim(),
    });

    setFormData({ name: '', email: '', interests: '', honeypot: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Involved</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            Join our movement and help build a better future for Chenga District
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-earth-900 mb-4">Volunteer With Us</h2>
              <p className="text-lg text-earth-700">
                Your time, energy, and passion can make a real difference. Whether you can help with 
                door-to-door outreach, organize community events, or support our digital campaigns, 
                every contribution matters.
              </p>
            </div>

            <Card className="border-earth-200">
              <CardHeader>
                <CardTitle className="text-2xl text-earth-900">Volunteer Sign-Up</CardTitle>
              </CardHeader>
              <CardContent>
                {volunteerMutation.isSuccess ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-earth-900 mb-2">Thank You!</h3>
                    <p className="text-earth-700 mb-6">
                      Your volunteer registration has been received. We will contact you soon with more information.
                    </p>
                    <Button onClick={() => volunteerMutation.reset()}>
                      Register Another Volunteer
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        maxLength={100}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        maxLength={100}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="interests">How would you like to help? *</Label>
                      <Textarea
                        id="interests"
                        name="interests"
                        value={formData.interests}
                        onChange={handleChange}
                        placeholder="Tell us about your interests and how you'd like to contribute (e.g., door-to-door outreach, social media, event organization, etc.)"
                        required
                        maxLength={500}
                        rows={4}
                      />
                      <p className="text-xs text-earth-600">
                        {formData.interests.length}/500 characters
                      </p>
                    </div>

                    {/* Honeypot field */}
                    <div className="hidden">
                      <Label htmlFor="honeypot">Leave this field empty</Label>
                      <Input
                        id="honeypot"
                        name="honeypot"
                        value={formData.honeypot}
                        onChange={handleChange}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {volunteerMutation.isError && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-800">
                          An error occurred while submitting your registration. Please try again.
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={volunteerMutation.isPending}
                    >
                      {volunteerMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Sign Up to Volunteer'
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
