import { useState } from 'react';
import { useAdminSubmissions } from '../hooks/useAdminSubmissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Mail, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AdminSubmissionsPage() {
  usePageMeta({
    title: 'Admin - Submissions',
    description: 'View and manage volunteer sign-ups and contact messages.',
  });

  const { data: submissions, isLoading } = useAdminSubmissions();
  const [activeTab, setActiveTab] = useState('all');

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-earth-600" />
          <p className="text-earth-600">Loading submissions...</p>
        </div>
      </div>
    );
  }

  const allSubmissions = submissions || [];
  const volunteers = allSubmissions.filter((s) => s.type === 'volunteer');
  const contacts = allSubmissions.filter((s) => s.type === 'contact');

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleString();
  };

  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-earth-900 mb-2">Admin Dashboard</h1>
          <p className="text-earth-600">View and manage volunteer sign-ups and contact messages</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-earth-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-earth-600 mb-1">Total Submissions</p>
                  <p className="text-3xl font-bold text-earth-900">{allSubmissions.length}</p>
                </div>
                <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-earth-700" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-earth-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-earth-600 mb-1">Volunteers</p>
                  <p className="text-3xl font-bold text-earth-900">{volunteers.length}</p>
                </div>
                <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-earth-700" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-earth-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-earth-600 mb-1">Contact Messages</p>
                  <p className="text-3xl font-bold text-earth-900">{contacts.length}</p>
                </div>
                <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-earth-700" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-earth-200">
          <CardHeader>
            <CardTitle className="text-2xl text-earth-900">Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="all">All ({allSubmissions.length})</TabsTrigger>
                <TabsTrigger value="volunteers">Volunteers ({volunteers.length})</TabsTrigger>
                <TabsTrigger value="contacts">Contacts ({contacts.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <SubmissionsTable submissions={allSubmissions} formatDate={formatDate} />
              </TabsContent>

              <TabsContent value="volunteers">
                <SubmissionsTable submissions={volunteers} formatDate={formatDate} />
              </TabsContent>

              <TabsContent value="contacts">
                <SubmissionsTable submissions={contacts} formatDate={formatDate} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface SubmissionsTableProps {
  submissions: Array<{
    type: 'volunteer' | 'contact';
    name: string;
    email: string;
    message?: string;
    interests?: string;
    timestamp: bigint;
  }>;
  formatDate: (timestamp: bigint) => string;
}

function SubmissionsTable({ submissions, formatDate }: SubmissionsTableProps) {
  if (submissions.length === 0) {
    return (
      <div className="text-center py-8 text-earth-600">
        No submissions found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Details</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {submissions.map((submission, index) => (
            <TableRow key={index}>
              <TableCell>
                <Badge variant={submission.type === 'volunteer' ? 'default' : 'secondary'}>
                  {submission.type === 'volunteer' ? 'Volunteer' : 'Contact'}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">{submission.name}</TableCell>
              <TableCell>{submission.email}</TableCell>
              <TableCell className="max-w-md">
                <div className="truncate">
                  {submission.type === 'volunteer' ? submission.interests : submission.message}
                </div>
              </TableCell>
              <TableCell className="text-sm text-earth-600">
                {formatDate(submission.timestamp)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
