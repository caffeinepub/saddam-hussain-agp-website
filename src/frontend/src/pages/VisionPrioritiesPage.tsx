import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function VisionPrioritiesPage() {
  usePageMeta({
    title: 'Vision & Priorities - Saddam Hussain (AGP)',
    description: 'Our vision for Chenga District: sustainable development, quality education, healthcare access, infrastructure improvement, and economic opportunities for all.',
  });

  const priorities = [
    {
      title: 'Infrastructure Development',
      items: [
        'Improve road connectivity to remote villages',
        'Ensure reliable electricity and water supply',
        'Develop modern healthcare facilities',
        'Build quality educational institutions',
      ],
    },
    {
      title: 'Economic Growth',
      items: [
        'Support local businesses and entrepreneurs',
        'Create employment opportunities for youth',
        'Promote agricultural innovation and support',
        'Attract sustainable industries to the region',
      ],
    },
    {
      title: 'Social Welfare',
      items: [
        'Strengthen social security programs',
        'Improve access to quality healthcare',
        'Support education for all children',
        'Empower women through skill development',
      ],
    },
    {
      title: 'Environmental Sustainability',
      items: [
        'Protect natural resources and biodiversity',
        'Promote clean energy initiatives',
        'Implement waste management systems',
        'Support sustainable farming practices',
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Vision & Priorities</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            A comprehensive roadmap for inclusive growth, sustainable development, and prosperity 
            for every family in Chenga District
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-earth-900 mb-6">Our Vision</h2>
            <p className="text-lg text-earth-700 leading-relaxed mb-4">
              To transform Chenga District into a model constituency where every citizen has access to 
              quality education, healthcare, and economic opportunities. We envision a community built on 
              the principles of transparency, accountability, and inclusive growth.
            </p>
            <p className="text-lg text-earth-700 leading-relaxed">
              Through collaborative governance and grassroots engagement, we will create a sustainable 
              future that honors our heritage while embracing progress and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {priorities.map((priority, index) => (
              <Card key={index} className="border-earth-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-earth-900">{priority.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {priority.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-earth-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-earth-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
