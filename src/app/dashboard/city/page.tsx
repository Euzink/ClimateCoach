"use client";

import { useState, type FormEvent } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getCityClimateDetails, type GetCityClimateDetailsOutput } from "@/ai/flows/get-city-climate-details";
import { Loader2, Search, Zap, Shield, HelpCircle, Wind, Bus, Recycle, Sun } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

const categoryIcons = {
    energy: <Zap className="h-5 w-5 text-primary" />,
    transport: <Bus className="h-5 w-5 text-primary" />,
    community: <Recycle className="h-5 w-5 text-primary" />,
    waste: <Recycle className="h-5 w-5 text-primary" />,
};

export default function CityPage() {
    const [city, setCity] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<GetCityClimateDetailsOutput | null>(null);
    const { toast } = useToast();

    const handleSearch = async (e: FormEvent) => {
        e.preventDefault();
        if (!city.trim()) return;

        setIsLoading(true);
        setResult(null);

        try {
            const climateDetails = await getCityClimateDetails({ city });
            setResult(climateDetails);
        } catch (error) {
            console.error("Error getting city climate details:", error);
            toast({
                variant: "destructive",
                title: "Oh no! Something went wrong.",
                description: "Could not fetch climate data for that city. Please try another.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const getScoreColor = (score: number) => {
        if (score <= 3) return 'text-destructive';
        if (score <= 6) return 'text-accent';
        return 'text-green-500';
    }

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">Your City's Climate Story</h1>
                <p className="text-muted-foreground">Enter your city to get a personalized climate analysis and actionable insights.</p>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <form onSubmit={handleSearch} className="flex w-full max-w-lg mx-auto items-center space-x-2">
                        <Input
                            id="city"
                            placeholder="e.g., Lagos, Nigeria"
                            className="flex-1"
                            autoComplete="off"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            disabled={isLoading}
                        />
                        <Button type="submit" size="icon" disabled={isLoading}>
                            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                            <span className="sr-only">Search</span>
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {isLoading && (
                <div className="text-center p-8">
                    <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
                    <p className="text-muted-foreground mt-2">Analyzing {city}...</p>
                </div>
            )}

            {result && (
                <div className="grid gap-6 lg:grid-cols-3 animate-fade-in-up">
                    <Card className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <Shield /> Climate Resilience Score
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-center space-y-4">
                            <p className={`text-7xl font-bold ${getScoreColor(result.safetyScore)}`}>{result.safetyScore}/10</p>
                            <Progress value={result.safetyScore * 10} />
                            <p className="text-muted-foreground text-sm">{result.analysis}</p>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <HelpCircle /> Primary Causes
                            </CardTitle>
                             <CardDescription>The main local factors influencing your city's climate profile.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {result.primaryCauses.map((cause, index) => (
                                    <li key={index} className="flex items-start gap-3 p-3 bg-card rounded-lg border">
                                        <Wind className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                                        <span>{cause}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-3">
                        <CardHeader>
                            <CardTitle className="font-headline">How You Can Help</CardTitle>
                            <CardDescription>Personalized actions you can take to make a difference in your community.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                           {result.solutions.map((solution, index) => (
                                <div key={index} className="p-4 rounded-lg border flex gap-4">
                                     <div className="p-2 h-fit rounded-full bg-primary/10">
                                       {categoryIcons[solution.category] || <Zap className="h-5 w-5 text-primary" />}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{solution.action}</p>
                                        <p className="text-sm text-muted-foreground">Est. Impact: {solution.estimatedImpact}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
