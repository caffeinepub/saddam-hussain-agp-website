import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, FileText, MapPin, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NominationPage() {
  usePageMeta({
    title: 'Nomination - Saddam Hussain for Chenga District, Assam (AGP)',
    description: 'Saddam Hussain filing nomination for Assam Legislative Assembly election from Chenga District, Assam under AGP – Assam Gana Parishad.',
  });

  const nominationSteps = [
    'Verification of voter registration and eligibility',
    'Collection of required documents and affidavits',
    'Submission of nomination papers to the Returning Officer',
    'Scrutiny of nomination papers by election officials',
    'Withdrawal period for candidates (if applicable)',
    'Final list of contesting candidates published',
  ];

  const requiredDocuments = [
    'Proof of age (birth certificate, educational certificate, etc.)',
    'Proof of address and residence',
    'Affidavit regarding criminal cases (if any)',
    'Affidavit of assets and liabilities',
    'Party nomination certificate from AGP',
    'Security deposit receipt',
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-earth-700 to-earth-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nomination</h1>
          <p className="text-xl text-earth-100 max-w-3xl">
            Filing nomination for Assam Legislative Assembly election from Chenga District, Assam
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-earth-200 mb-8">
              <CardHeader>
                <CardTitle className="text-3xl text-earth-900">Candidate Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start">
                  <Users className="h-6 w-6 text-earth-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-earth-900">Candidate Name</h3>
                    <p className="text-earth-700">Saddam Hussain</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-earth-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-earth-900">Constituency</h3>
                    <p className="text-earth-700">Chenga District, Assam</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FileText className="h-6 w-6 text-earth-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-earth-900">Election</h3>
                    <p className="text-earth-700">Assam Legislative Assembly Election</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="h-6 w-6 text-earth-600 mr-3 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-earth-900">Political Party</h3>
                    <p className="text-earth-700">AGP – Assam Gana Parishad</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-earth-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-earth-900">Nomination Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-earth-700 mb-4">
                    The following steps outline the typical nomination process for legislative assembly elections:
                  </p>
                  <ul className="space-y-3">
                    {nominationSteps.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-earth-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-earth-700">{step}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-earth-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-earth-900">Required Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-earth-700 mb-4">
                    Typical documents required for nomination filing:
                  </p>
                  <ul className="space-y-3">
                    {requiredDocuments.map((doc, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-earth-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-earth-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 p-6 bg-earth-50 rounded-lg border border-earth-200">
              <p className="text-sm text-earth-600">
                <strong>Note:</strong> This page provides informational guidance about the nomination process. 
                Official nomination filing is conducted through the Election Commission of India and the 
                designated Returning Officer for Chenga District. All information is subject to election 
                commission guidelines and regulations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
