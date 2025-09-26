import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockBooks } from '@/lib/mock-data';
import { ArrowLeft, Calendar, MessageCircle, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface BookPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;
  const book = mockBooks.find(b => b.id === id);

  if (!book) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Books
          </Button>
        </Link>
      </div>

      {/* Book Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-1">
          <div className="aspect-[3/4] relative overflow-hidden rounded-2xl">
            <Image
              src={book.coverUrl}
              alt={`${book.title} cover`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
              priority
            />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {book.year}
              </div>
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {book.author}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {book.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <Link href={`/chat/${book.id}`}>
              <Button size="lg" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat with the Author
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="summary">Summary (AI)</TabsTrigger>
          <TabsTrigger value="author">Author & Bio</TabsTrigger>
          <TabsTrigger value="chat">Chat</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Book Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">{book.description}</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>AI-Generated Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    🤖 AI Summary coming soon...
                  </p>
                  <p className="text-sm">
                    This feature will provide an intelligent summary of the book's key concepts, 
                    main takeaways, and practical applications using advanced AI technology.
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>Key topics that will be covered:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Main themes and concepts</li>
                    <li>Practical applications</li>
                    <li>Key takeaways and insights</li>
                    <li>Target audience and use cases</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="author" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>About the Author</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{book.author}</h3>
                    <p className="text-muted-foreground">{book.authorBio}</p>
                  </div>
                </div>
                <Separator />
                <div className="text-sm text-muted-foreground">
                  <p>
                    This author has contributed significantly to the self-help genre and 
                    continues to inspire readers worldwide with their insights and practical advice.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Chat with the Author</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Start a Conversation</h3>
                <p className="text-muted-foreground mb-6">
                  Chat with an AI-powered version of {book.author} to get personalized insights 
                  about this book and its concepts.
                </p>
                <Link href={`/chat/${book.id}`}>
                  <Button size="lg" className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Start Chatting
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
