import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpenCheck, Blend, Target, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/icons';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

export default function Home() {
  const heroImage = placeholderImages.find(img => img.id === 'hero-forest');

  return (
    <div className="flex flex-col min-h-screen bg-background">
       <div 
        className="absolute inset-0 z-0 opacity-10 dark:opacity-20" 
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      />
      <header className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between animate-fade-in">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold font-headline text-foreground">
            ClimateCoach
          </span>
        </Link>
        <Button asChild>
          <Link href="/dashboard">
            Start Learning <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </header>

      <main className="flex-grow relative z-10">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-headline text-foreground tracking-tight">
                One daily choice. <span className="text-primary">A year of change.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                ClimateCoach is your personal guide to understanding and acting on climate change. Learn with an AI tutor, simulate your impact, and join a community making a difference.
              </p>
              <Button size="lg" asChild className="text-lg shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
                <Link href="/dashboard">
                  Begin Your Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative h-80 w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-card animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={heroImage.imageHint}
                  priority
                  className="scale-105"
                />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </section>

        <section className="bg-secondary/50 dark:bg-card/20 py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-headline text-foreground">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We make climate education simple, engaging, and actionable.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               {[
                { icon: BookOpenCheck, title: 'AI Conversational Tutor', description: 'Engage in guided lessons, ask questions, and get instant feedback from our friendly AI tutor.' },
                { icon: Blend, title: 'Interactive Simulators', description: 'See the real-world impact of your daily choices on your carbon footprint.' },
                { icon: Target, title: 'Personalized Path', description: 'Receive custom-tailored lessons and challenges based on your progress and interests.' }
              ].map((item, index) => (
                <Card key={index} className="text-center bg-card/80 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary rounded-full p-4 w-fit ring-8 ring-primary/5">
                      <item.icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline pt-4 text-2xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-transparent relative z-10">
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

    