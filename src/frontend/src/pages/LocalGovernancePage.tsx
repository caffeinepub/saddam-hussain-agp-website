import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, FileText, Users2, MessageSquare } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function LocalGovernancePage() {
  usePageMeta({
    title: 'Local Governance - Saddam Hussain (AGP)',
    description: 'Strengthening local governance through institutional capacity building, citizen services improvement, and community participation in Chenga District.',
  });

  const governanceAreas = [
    {
      icon: Building2,
      title: 'Institutional Strengthening',
      description: 'Build capacity of local government institutions to deliver efficient and effective services to citizens.',
      initiatives: [
        'Modernize administrative processes',
        'Train government officials and staff',
        'Implement digital governance systems',
        'Improve inter-departmental coordination',
      ],
    },
    {
      icon: FileText,
      title: 'Service Delivery',
      description: 'Ensure timely and quality delivery of government services to all citizens, especially in remote areas.',
      initiatives: [
        'Establish citizen service centers',
        'Simplify documentation processes',
        'Reduce bureaucratic delays',
        'Mobile service units for remote villages',
      ],
    },
    {
      icon: Users2,
      title: 'Community Participation',
      description: 'Engage citizens in decision-making processes and encourage active participation in local governance.',
      initiatives: [
        'Regular town hall meetings',
        'Gram sabha empowerment',
        'Citizen feedback mechanisms',
        'Community-led development projects',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Grievance Redressal',
      description: 'Create accessible and responsive systems for citizens to voice concerns and seek resolution.',
      initiatives: [
        'Online complaint registration portal',
        'Regular grievance redressal camps',
        'Dedicated helpline numbers',
        'Timely follow-up and resolution',
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Local Governance</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            Strengthening institutions, improving services, and empowering communities for better governance
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-earth-900 mb-6">Our Approach to Governance</h2>
            <p className="text-lg text-earth-700 leading-relaxed mb-4">
              Good governance is the foundation of development and progress. We are committed to building 
              strong, responsive, and accountable local institutions that serve the people effectively.
            </p>
            <p className="text-lg text-earth-700 leading-relaxed">
              Through capacity building, process improvement, and citizen engagement, we will create a 
              governance system that is transparent, efficient, and truly representative of the people's needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {governanceAreas.map((area, index) => {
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
                      {area.initiatives.map((initiative, initIndex) => (
                        <li key={initIndex} className="flex items-start text-sm text-earth-600">
                          <span className="mr-2">•</span>
                          <span>{initiative}</span>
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
