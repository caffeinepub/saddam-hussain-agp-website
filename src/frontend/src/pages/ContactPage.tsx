import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useContactMessageMutation } from '../hooks/useContactMessageMutation';
import { Loader2, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  usePageMeta({
    title: 'Contact - Saddam Hussain (AGP)',
    description: 'Get in touch with Saddam Hussain. Share your concerns, suggestions, or questions about Chenga District.',
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });

  const contactMutation = useContactMessageMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.honeypot) {
      return;
    }

    await contactMutation.mutateAsync({
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    });

    setFormData({ name: '', email: '', message: '', honeypot: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            We're here to listen. Share your thoughts, concerns, or questions with us.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="border-earth-200">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-6 w-6 text-earth-700" />
                  </div>
                  <h3 className="font-bold text-earth-900 mb-2">Location</h3>
                  <p className="text-sm text-earth-600">Chenga District, Assam</p>
                </CardContent>
              </Card>
              <Card className="border-earth-200">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-6 w-6 text-earth-700" />
                  </div>
                  <h3 className="font-bold text-earth-900 mb-2">Email</h3>
                  <p className="text-sm text-earth-600">Use the form below</p>
                </CardContent>
              </Card>
              <Card className="border-earth-200">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-6 w-6 text-earth-700" />
                  </div>
                  <h3 className="font-bold text-earth-900 mb-2">Office Hours</h3>
                  <p className="text-sm text-earth-600">Mon - Sat: 9 AM - 6 PM</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-earth-200">
              <CardHeader>
                <CardTitle className="text-2xl text-earth-900">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                {contactMutation.isSuccess ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-earth-900 mb-2">Message Sent!</h3>
                    <p className="text-earth-700 mb-6">
                      Thank you for reaching out. We have received your message and will respond as soon as possible.
                    </p>
                    <Button onClick={() => contactMutation.reset()}>
                      Send Another Message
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
                      <Label htmlFor="message">Your Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your thoughts, concerns, or questions..."
                        required
                        maxLength={1000}
                        rows={6}
                      />
                      <p className="text-xs text-earth-600">
                        {formData.message.length}/1000 characters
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

                    {contactMutation.isError && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-800">
                          An error occurred while sending your message. Please try again.
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={contactMutation.isPending}
                    >
                      {contactMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Message'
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
