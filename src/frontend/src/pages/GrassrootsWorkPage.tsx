import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Home, Handshake, MapPin } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function GrassrootsWorkPage() {
  usePageMeta({
    title: 'Grassroots Work - Saddam Hussain (AGP)',
    description: 'Our commitment to grassroots engagement and community service across Chenga District, working directly with people at the village level.',
  });

  const workAreas = [
    {
      icon: Heart,
      title: 'Community Service',
      description: 'Direct engagement with communities to understand their needs and provide immediate support.',
      activities: [
        'Regular village visits and meetings',
        'Health camps and medical assistance',
        'Educational support programs',
        'Emergency relief and assistance',
      ],
    },
    {
      icon: Home,
      title: 'Door-to-Door Outreach',
      description: 'Personal connection with every household to listen, understand, and address concerns.',
      activities: [
        'Household surveys and needs assessment',
        'Distribution of essential information',
        'Grievance collection and resolution',
        'Awareness campaigns on government schemes',
      ],
    },
    {
      icon: Handshake,
      title: 'Community Partnerships',
      description: 'Collaborating with local organizations, self-help groups, and community leaders.',
      activities: [
        'Support for self-help groups',
        'Partnership with local NGOs',
        'Youth group engagement',
        'Women empowerment initiatives',
      ],
    },
    {
      icon: MapPin,
      title: 'Village Development',
      description: 'Working with each village to identify priorities and implement development projects.',
      activities: [
        'Village development planning',
        'Infrastructure improvement projects',
        'Livelihood enhancement programs',
        'Cultural and sports activities',
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Grassroots Work</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            Serving at the grassroots, connecting with every community, and working together for positive change
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-earth-900 mb-6">Our Grassroots Approach</h2>
            <p className="text-lg text-earth-700 leading-relaxed mb-4">
              True leadership begins at the grassroots. We believe in being present in every village, 
              listening to every voice, and working alongside our communities to address their challenges 
              and aspirations.
            </p>
            <p className="text-lg text-earth-700 leading-relaxed">
              Our grassroots work is not limited to election time—it is a continuous commitment to serve, 
              support, and empower the people of Chenga District every single day.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {workAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Card key={index} className="border-earth-200">
                  <CardHeader>
                    <div className="w-12 h-12 bg-earth-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-earth-700" />
                    </div>
                    <CardTitle className="text-2xl text-earth-900">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-earth-700 mb-4">{area.description}</p>
                    <ul className="space-y-2">
                      {area.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="flex items-start text-sm text-earth-600">
                          <span className="mr-2">•</span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
