import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Briefcase, Lightbulb, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function YouthEmpowermentPage() {
  usePageMeta({
    title: 'Youth Empowerment - Saddam Hussain (AGP)',
    description: 'Empowering the youth of Chenga District through education, skill development, employment opportunities, and entrepreneurship support.',
  });

  const initiatives = [
    {
      icon: GraduationCap,
      title: 'Education & Skills',
      description: 'Enhance educational infrastructure and provide vocational training programs to equip youth with market-relevant skills.',
      points: [
        'Scholarship programs for deserving students',
        'Digital literacy and computer training',
        'Vocational training centers in every block',
        'Career counseling and guidance services',
      ],
    },
    {
      icon: Briefcase,
      title: 'Employment Opportunities',
      description: 'Create pathways to meaningful employment through job fairs, placement assistance, and industry partnerships.',
      points: [
        'Regular job fairs and recruitment drives',
        'Placement assistance programs',
        'Internship opportunities with local businesses',
        'Government job preparation support',
      ],
    },
    {
      icon: Lightbulb,
      title: 'Entrepreneurship Support',
      description: 'Foster innovation and entrepreneurship by providing resources, mentorship, and financial support to young entrepreneurs.',
      points: [
        'Startup incubation centers',
        'Access to microfinance and loans',
        'Business mentorship programs',
        'Marketing and networking support',
      ],
    },
    {
      icon: Users,
      title: 'Youth Leadership',
      description: 'Develop future leaders through civic engagement programs, youth councils, and community service initiatives.',
      points: [
        'Youth advisory councils',
        'Leadership training workshops',
        'Community service programs',
        'Sports and cultural activities',
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Youth Empowerment</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            Investing in our youth is investing in our future. Together, we will create opportunities 
            for every young person to thrive and succeed.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12 text-center">
            <h2 className="text-3xl font-bold text-earth-900 mb-6">Our Commitment to Youth</h2>
            <p className="text-lg text-earth-700 leading-relaxed">
              Young people are the driving force of progress and change. Our youth empowerment initiatives 
              focus on education, skill development, employment, and entrepreneurship to ensure every young 
              person in Chenga District has the tools and opportunities to build a successful future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {initiatives.map((initiative, index) => {
              const Icon = initiative.icon;
              return (
                <Card key={index} className="border-earth-200">
                  <CardHeader>
                    <div className="w-12 h-12 bg-earth-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-earth-700" />
                    </div>
                    <CardTitle className="text-2xl text-earth-900">{initiative.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-earth-700 mb-4">{initiative.description}</p>
                    <ul className="space-y-2">
                      {initiative.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start text-sm text-earth-600">
                          <span className="mr-2">•</span>
                          <span>{point}</span>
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
