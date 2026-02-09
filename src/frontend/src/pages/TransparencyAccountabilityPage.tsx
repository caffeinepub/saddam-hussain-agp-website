import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, FileCheck, Users, TrendingUp } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function TransparencyAccountabilityPage() {
  usePageMeta({
    title: 'Transparency & Accountability - Saddam Hussain (AGP)',
    description: 'Our commitment to transparent governance, public accountability, and open communication with the people of Chenga District.',
  });

  const principles = [
    {
      icon: Eye,
      title: 'Open Governance',
      description: 'Making government processes and decisions visible and accessible to all citizens.',
      commitments: [
        'Public disclosure of development projects',
        'Regular progress reports to constituents',
        'Open budget information',
        'Accessible government records',
      ],
    },
    {
      icon: FileCheck,
      title: 'Accountability',
      description: 'Taking responsibility for actions and decisions, and being answerable to the people.',
      commitments: [
        'Regular public meetings and updates',
        'Performance tracking and reporting',
        'Independent audits of projects',
        'Clear complaint and feedback channels',
      ],
    },
    {
      icon: Users,
      title: 'Citizen Engagement',
      description: 'Actively involving citizens in decision-making and keeping them informed at every step.',
      commitments: [
        'Town hall meetings in every block',
        'Online platforms for citizen input',
        'Community consultation on major projects',
        'Youth and women participation forums',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Performance Monitoring',
      description: 'Tracking progress against promises and continuously improving service delivery.',
      commitments: [
        'Quarterly performance reviews',
        'Public dashboards for key metrics',
        'Third-party evaluations',
        'Citizen satisfaction surveys',
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Transparency & Accountability</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            Building trust through open governance, honest communication, and unwavering accountability to the people
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-earth-900 mb-6">Our Pledge to the People</h2>
            <p className="text-lg text-earth-700 leading-relaxed mb-4">
              Transparency and accountability are not just principles—they are the foundation of trust between 
              elected representatives and the people they serve. We pledge to maintain the highest standards 
              of openness in all our actions and decisions.
            </p>
            <p className="text-lg text-earth-700 leading-relaxed">
              Every citizen has the right to know how their government functions, how resources are utilized, 
              and how decisions are made. We commit to making this information accessible, understandable, 
              and actionable for all.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Card key={index} className="border-earth-200">
                  <CardHeader>
                    <div className="w-12 h-12 bg-earth-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-earth-700" />
                    </div>
                    <CardTitle className="text-2xl text-earth-900">{principle.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-earth-700 mb-4">{principle.description}</p>
                    <ul className="space-y-2">
                      {principle.commitments.map((commitment, commitIndex) => (
                        <li key={commitIndex} className="flex items-start text-sm text-earth-600">
                          <span className="mr-2">•</span>
                          <span>{commitment}</span>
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
