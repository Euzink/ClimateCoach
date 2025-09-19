"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Users, Target, BarChart2, TrendingUp } from "lucide-react";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images.json";

const quizScoresData = [
  { topic: 'Causes', 'Pre-Quiz': 45, 'Post-Quiz': 78 },
  { topic: 'Impacts', 'Pre-Quiz': 52, 'Post-Quiz': 85 },
  { topic: 'Solutions', 'Pre-Quiz': 38, 'Post-Quiz': 72 },
  { topic: 'Policy', 'Pre-Quiz': 41, 'Post-Quiz': 68 },
];

const engagementData = [
  { week: 'Week 1', challenges: 12, lessons: 25 },
  { week: 'Week 2', challenges: 18, lessons: 32 },
  { week: 'Week 3', challenges: 25, lessons: 40 },
  { week: 'Week 4', challenges: 35, lessons: 55 },
];

const bannerImage = placeholderImages.find(img => img.id === 'community-banner');

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 bg-card border rounded-md shadow-lg text-sm">
        <p className="font-bold mb-2">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{`${p.name}: ${p.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};


export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="relative w-full h-48 rounded-lg overflow-hidden">
        {bannerImage && (
          <Image
            src={bannerImage.imageUrl}
            alt={bannerImage.description}
            fill
            style={{ objectFit: 'cover' }}
            data-ai-hint={bannerImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
          <h1 className="text-4xl font-bold font-headline text-white">Community Dashboard</h1>
          <p className="text-white/80">Track your group's collective progress.</p>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28 / 30</div>
            <p className="text-xs text-muted-foreground">Active this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Learning Gain</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">+28%</div>
            <p className="text-xs text-muted-foreground">Avg. pre/post-quiz score increase</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Challenges Completed</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">90</div>
            <p className="text-xs text-muted-foreground">+15 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total CO₂ Saved</CardTitle>
            <span className="text-muted-foreground font-bold">CO₂</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">3,500 kg</div>
            <p className="text-xs text-muted-foreground">Estimated total from challenges</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <BarChart2 className="h-5 w-5" /> Learning Progress
            </CardTitle>
            <CardDescription>Average pre vs. post-quiz scores by topic.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer>
              <BarChart data={quizScoresData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="topic" fontSize={12} />
                <YAxis fontSize={12} unit="%" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent) / 0.3)' }} />
                <Legend wrapperStyle={{fontSize: "12px"}}/>
                <Bar dataKey="Pre-Quiz" fill="hsl(var(--muted-foreground) / 0.5)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Post-Quiz" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <TrendingUp className="h-5 w-5" /> Group Engagement
            </CardTitle>
            <CardDescription>Lessons and challenges completed over time.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{fontSize: "12px"}}/>
                <Line type="monotone" dataKey="lessons" name="Lessons" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line type="monotone" dataKey="challenges" name="Challenges" stroke="hsl(var(--accent))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
