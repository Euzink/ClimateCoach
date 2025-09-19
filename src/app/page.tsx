import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpenCheck, Blend, Target, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/icons';
import { placeholderImages } from '@/lib/placeholder-images.json';

export default function Home() {
  const heroImage = placeholderImages.find(img => img.id === 'hero-forest');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline text-foreground">
            ClimateCoach
          </span>
        </Link>
        <Button asChild>
          <Link href="/dashboard">
            Start Learning <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-headline text-primary tracking-tight">
                One daily choice. A year of change.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                ClimateCoach is your personal guide to understanding and acting on climate change. Learn with an AI tutor, simulate your impact, and join a community making a difference.
              </p>
              <Button size="lg" asChild className="text-lg">
                <Link href="/dashboard">
                  Begin Your Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
            </div>
          </div>
        </section>

        <section className="bg-card py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline text-foreground">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We make climate education simple, engaging, and actionable.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/20 text-primary rounded-full p-3 w-fit">
                    <BookOpenCheck className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline pt-4">AI Conversational Tutor</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Engage in guided lessons, ask questions, and get instant feedback from our friendly AI tutor.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/20 text-primary rounded-full p-3 w-fit">
                    <Blend className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline pt-4">Interactive Simulators</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    See the real-world impact of your daily choices on your carbon footprint.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/20 text-primary rounded-full p-3 w-fit">
                    <Target className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline pt-4">Personalized Path</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Receive custom-tailored lessons and challenges based on your progress and interests.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center text-muted-foreground">
          <p className="text-sm">&copy; {new Date().getFullYear()} ClimateCoach. All rights reserved.</p>
          <div className="flex items-center gap-2">
             <Logo className="h-6 w-6" />
             <span className="font-bold text-md font-headline">ClimateCoach</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
