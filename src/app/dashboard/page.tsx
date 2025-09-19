"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Book, Activity, Leaf, Newspaper, ExternalLink, Loader2 } from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { summarizeNews, type SummarizeNewsOutput } from "@/ai/flows/summarize-news";

type NewsItem = {
  title: string;
  source: string;
  date: string;
  link: string;
  summary?: SummarizeNewsOutput;
};

const initialNews: NewsItem[] = [
  {
    title: "Global Carbon Emissions Reach New High in 2023",
    source: "International Energy Agency",
    date: "March 2024",
    link: "https://www.iea.org/news/global-co2-emissions-increased-by-410-million-tonnes-in-2023-to-reach-a-new-record-high",
    summary: {
      summary: "Global energy-related carbon dioxide (CO₂) emissions rose by 1.1% in 2023, increasing by 410 million tonnes to a new record of 37.4 billion tonnes. The rise was attributed to a shortfall in hydropower due to severe droughts, which forced countries to rely more heavily on fossil fuels like coal. However, the growth was slower than in 2022, thanks to a massive expansion of clean energy technologies like solar, wind, and electric vehicles. Solar PV alone accounted for a significant portion of the avoided emissions, highlighting its critical role in the energy transition.",
      keyPoints: [
        "Global CO₂ emissions hit a record 37.4 billion tonnes in 2023.",
        "A major cause was the global shortfall in hydropower due to droughts.",
        "The expansion of solar, wind, and EVs prevented an even larger increase in emissions.",
        "Advanced economies saw a record decline in emissions, decoupling economic growth from emissions growth."
      ]
    }
  },
  {
    title: "Breakthrough in Fusion Energy Offers Hope for Clean Power",
    source: "Science Journal",
    date: "December 2023",
    link: "https://www.science.org/content/article/fusion-breakthrough-year-later-where-does-it-stand",
    summary: {
      summary: "Researchers at the Lawrence Livermore National Laboratory's National Ignition Facility (NIF) have for the first time produced more energy from a fusion reaction than was used to ignite it, a landmark achievement known as 'ignition.' The experiment focused 192 powerful lasers onto a tiny fuel pellet, creating conditions similar to the center of the sun. While this is a monumental scientific milestone, scientists caution that commercializing fusion energy is still decades away, facing significant engineering and economic hurdles. Nonetheless, it represents a major step towards a potential future of clean, virtually limitless energy.",
      keyPoints: [
        "Scientists achieved 'net energy gain' in a fusion reaction for the first time.",
        "The experiment successfully demonstrated the scientific viability of laser-driven fusion.",
        "Significant engineering challenges remain before fusion can be a practical power source.",
        "The breakthrough provides a powerful boost for fusion research globally."
      ]
    }
  },
  {
    title: "Amazon Rainforest Nearing a Critical Tipping Point, Study Warns",
    source: "Nature Climate Change",
    date: "February 2024",
    link: "https://www.nature.com/articles/s41558-023-01911-3",
    summary: {
        summary: "A new study published in Nature Climate Change warns that large parts of the Amazon rainforest could reach a tipping point sooner than previously thought, potentially transforming from a lush rainforest into a drier, savanna-like ecosystem. This is driven by a combination of deforestation, increased frequency of droughts, and wildfires. The loss of the rainforest's ability to recycle its own rainfall is a key factor. Such a transformation would have devastating consequences for biodiversity and would release vast amounts of stored carbon, further accelerating global warming.",
        keyPoints: [
            "The Amazon is losing its resilience and ability to recover from disturbances like drought and fire.",
            "Up to 40% of the existing forest could transition to a savanna-like state.",
            "This change would have catastrophic impacts on global carbon cycles and biodiversity.",
            "Urgent action to curb deforestation is critical to prevent crossing this tipping point."
        ]
    }
  },
];

export default function DashboardPage() {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  
  const handleNewsClick = async (item: NewsItem) => {
    setSelectedNews(item);
    if (!item.summary) {
      setIsSummaryLoading(true);
      try {
        const result = await summarizeNews({ headline: item.title });
        // Update the state for the dialog
        setSelectedNews(prev => prev ? { ...prev, summary: result } : null);
        // Also update our main news list so we don't have to fetch it again
        const newsIndex = initialNews.findIndex(n => n.title === item.title);
        if (newsIndex !== -1) {
          initialNews[newsIndex].summary = result;
        }
      } catch (error) {
        console.error("Error summarizing news:", error);
         setSelectedNews(prev => prev ? { ...prev, summary: { summary: "Could not generate summary.", keyPoints: [] } } : null);
      } finally {
        setIsSummaryLoading(false);
      }
    }
  };

  return (
    <>
      <div className="space-y-8 animate-fade-in-up">
          <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome Back!</h1>
          <p className="text-muted-foreground">Here's a summary of your climate action journey.</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fade-in-up" style={{animationDelay: "0.2s"}}>
          <Card className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Book className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle className="font-headline">Your Learning Journey</CardTitle>
                  <CardDescription>Continue where you left off.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <p className="text-muted-foreground">Next up: <span className="font-bold text-foreground">The Impact of Renewable Energy.</span></p>
              <p>You've completed 3 out of 10 lessons in the "Solutions" module.</p>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild>
                <Link href="/dashboard/learn">
                  Continue Learning <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Leaf className="w-8 h-8 text-green-500" />
                <div>
                  <CardTitle className="font-headline">Impact So Far</CardTitle>
                  <CardDescription>Your actions make a difference.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-4xl font-bold text-green-600">125 kg</p>
                <p className="text-sm text-muted-foreground">Estimated CO₂ saved this month</p>
              </div>
              <p className="text-sm text-center text-muted-foreground">Complete challenges in the simulator to increase your impact!</p>
              <div className="text-center mt-4">
                  <Button variant="outline" asChild>
                      <Link href="/dashboard/simulator">Go to Simulator</Link>
                  </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Activity className="w-8 h-8 text-accent" />
                <div>
                  <CardTitle className="font-headline">Recent Activity</CardTitle>
                  <CardDescription>What you've been up to.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">&#9679;</span>
                  <div>
                    <p>Completed quiz on "Causes of Climate Change" with a score of 85%.</p>
                    <p className="text-xs text-muted-foreground">2 days ago</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">&#9679;</span>
                  <div>
                    <p>Completed the "Bike to Work" 3-day challenge.</p>
                    <p className="text-xs text-muted-foreground">4 days ago</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">&#9679;</span>
                  <div>
                    <p>Started lesson "Intro to Climate Science".</p>
                    <p className="text-xs text-muted-foreground">5 days ago</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Dialog>
          <Card className="lg:col-span-3 animate-fade-in-up" style={{animationDelay: "0.4s"}}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Newspaper className="w-8 h-8 text-primary" />
                  <div>
                    <CardTitle className="font-headline">Recent Climate News</CardTitle>
                    <CardDescription>The latest headlines from around the world.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {initialNews.map((item, index) => (
                    <DialogTrigger key={index} asChild>
                      <li onClick={() => handleNewsClick(item)}>
                          <div className="group block rounded-lg border p-4 transition-colors hover:bg-accent/50 hover:border-primary/50 cursor-pointer">
                            <p className="font-semibold group-hover:text-primary">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.source} &middot; {item.date}</p>
                          </div>
                      </li>
                    </DialogTrigger>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">{selectedNews?.title}</DialogTitle>
                <DialogDescription>
                  {selectedNews?.source} &middot; {selectedNews?.date}
                </DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-6 max-h-[60vh] overflow-y-auto pr-4">
                {isSummaryLoading ? (
                  <div className="flex items-center justify-center h-40">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Summary</h3>
                      <p className="text-muted-foreground">{selectedNews?.summary?.summary}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Key Points</h3>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        {selectedNews?.summary?.keyPoints.map((point, i) => <li key={i}>{point}</li>)}
                      </ul>
                    </div>
                  </>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" asChild>
                    <a href={selectedNews?.link} target="_blank" rel="noopener noreferrer">
                      Read Full Article <ExternalLink className="ml-2" />
                    </a>
                  </Button>
                <DialogClose asChild>
                  <Button>Close</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
        </Dialog>
    </>
  )
}

    