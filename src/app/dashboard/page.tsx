import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Book, Activity, Leaf, Newspaper } from "lucide-react";
import Link from "next/link";

const recentNews = [
  {
    title: "Global Carbon Emissions Reach New High in 2023",
    source: "International Energy Agency",
    date: "March 2024",
    link: "https://www.iea.org/news/global-co2-emissions-increased-by-410-million-tonnes-in-2023-to-reach-a-new-record-high",
  },
  {
    title: "Breakthrough in Fusion Energy Offers Hope for Clean Power",
    source: "Science Journal",
    date: "December 2023",
    link: "https://www.science.org/content/article/fusion-breakthrough-year-later-where-does-it-stand",
  },
  {
    title: "Amazon Rainforest Nearing a Critical Tipping Point, Study Warns",
    source: "Nature Climate Change",
    date: "February 2024",
    link: "https://www.nature.com/articles/s41558-023-01911-3",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome Back!</h1>
        <p className="text-muted-foreground">Here's a summary of your climate action journey.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

       <Card className="lg:col-span-3">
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
              {recentNews.map((item, index) => (
                <li key={index}>
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="group block rounded-lg border p-4 transition-colors hover:bg-accent/50 hover:border-primary/50">
                    <p className="font-semibold group-hover:text-primary">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.source} &middot; {item.date}</p>
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
    </div>
  )
}
