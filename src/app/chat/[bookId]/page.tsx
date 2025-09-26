import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockBooks } from '@/lib/mock-data';
import { ArrowLeft, BookOpen, Calendar, User } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChatClient } from './ChatClient';

interface ChatPageProps {
  params: Promise<{
    bookId: string;
  }>;
}

export default async function ChatPage({ params }: ChatPageProps) {
  const { bookId } = await params;
  const book = mockBooks.find(b => b.id === bookId);

  if (!book) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <Link href={`/book/${book.id}`}>
          <Button variant="ghost" size="sm" className="flex items-center gap-2 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Book Details
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-xl">{book.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {book.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {book.year}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {book.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Chat Interface */}
      <Card className="h-[600px]">
        <CardContent className="p-0 h-full">
          <ChatClient book={book} />
        </CardContent>
      </Card>

      {/* Tips */}
      <div className="mt-6">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-2">💡 Chat Tips</p>
              <ul className="space-y-1 text-xs">
                <li>• Ask specific questions about concepts from the book</li>
                <li>• Request practical applications for your situation</li>
                <li>• Discuss challenges you're facing with implementation</li>
                <li>• Ask for clarification on complex topics</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}