"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Car, Bike, Bus, Utensils, Sun, Wind, Bolt, Home, ShoppingCart, Recycle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { cn } from '@/lib/utils';

type Choice = 'commute' | 'diet' | 'energy' | 'shopping';

const options = {
  commute: [
    { id: 'car', label: 'Gas Car', icon: Car, co2: 4600 },
    { id: 'bus', label: 'Public Transit', icon: Bus, co2: 1200 },
    { id: 'bike', label: 'Bike/Walk', icon: Bike, co2: 0 },
  ],
  diet: [
    { id: 'high_meat', label: 'High Meat', icon: Utensils, co2: 3300 },
    { id: 'low_meat', label: 'Low Meat', icon: Utensils, co2: 1800 },
    { id: 'vegetarian', label: 'Vegetarian', icon: Utensils, co2: 1500 },
  ],
  energy: [
    { id: 'fossil', label: 'Standard Grid', icon: Bolt, co2: 2500 },
    { id: 'mixed', label: 'Mixed Renewables', icon: Wind, co2: 1000 },
    { id: 'full_renewable', label: '100% Renewable', icon: Sun, co2: 200 },
  ],
  shopping: [
    { id: 'fast_fashion', label: 'Typical Consumer', icon: ShoppingCart, co2: 1200 },
    { id: 'conscious_consumer', label: 'Conscious Consumer', icon: Recycle, co2: 600 },
    { id: 'minimalist', label: 'Minimalist / Second-hand', icon: Home, co2: 200 },
  ]
};

const initialChoices = {
  commute: 'car',
  diet: 'high_meat',
  energy: 'fossil',
  shopping: 'fast_fashion'
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-card border rounded-md shadow-lg">
        <p className="font-bold">{`${label}`}</p>
        <p className="text-primary">{`CO₂: ${payload[0].value} kg/year`}</p>
      </div>
    );
  }
  return null;
};

export default function SimulatorPage() {
  const [choices, setChoices] = useState(initialChoices);

  const handleChoiceChange = (category: Choice, value: string) => {
    setChoices(prev => ({ ...prev, [category]: value }));
  };

  const totalCO2 = useMemo(() => {
    return Object.values(choices).reduce((total, choiceId, index) => {
        const category = Object.keys(options)[index] as Choice;
        const option = options[category].find(o => o.id === choiceId);
        return total + (option?.co2 ?? 0);
    }, 0);
  }, [choices]);
  
  const chartData = useMemo(() => [
      { name: 'Commute', co2: options.commute.find(o => o.id === choices.commute)?.co2 ?? 0 },
      { name: 'Diet', co2: options.diet.find(o => o.id === choices.diet)?.co2 ?? 0 },
      { name: 'Energy', co2: options.energy.find(o => o.id === choices.energy)?.co2 ?? 0 },
      { name: 'Shopping', co2: options.shopping.find(o => o.id === choices.shopping)?.co2 ?? 0 },
  ], [choices]);

  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Daily Choices Simulator</h1>
            <p className="text-muted-foreground">See how your daily habits impact your annual carbon footprint.</p>
        </div>
        <Card>
            <div className="grid md:grid-cols-2">
                <CardContent className="p-6 space-y-8">
                    <div className="grid sm:grid-cols-2 gap-8">
                        {Object.entries(options).map(([key, categoryOptions]) => (
                            <div key={key}>
                                <h3 className="text-lg font-semibold font-headline mb-4 capitalize">{key}</h3>
                                <RadioGroup value={choices[key as Choice]} onValueChange={(value) => handleChoiceChange(key as Choice, value)} className="gap-2">
                                    {categoryOptions.map(option => (
                                        <Label key={option.id} htmlFor={option.id} className={cn("flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors", choices[key as Choice] === option.id ? "border-primary bg-primary/10" : "hover:bg-accent/50")}>
                                            <RadioGroupItem value={option.id} id={option.id} className="sr-only" />
                                            <option.icon className="h-6 w-6 mr-4 text-primary" />
                                            <div className="flex-grow">
                                                <p className="font-semibold">{option.label}</p>
                                                <p className="text-sm text-muted-foreground">{option.co2} kg CO₂/year</p>
                                            </div>
                                        </Label>
                                    ))}
                                </RadioGroup>
                            </div>
                        ))}
                    </div>
                </CardContent>
                <div className="p-6 bg-card rounded-r-lg flex flex-col justify-center items-center gap-6 border-l">
                     <CardHeader className="text-center">
                        <CardDescription>Your Estimated Annual Footprint</CardDescription>
                        <CardTitle className="text-5xl font-bold text-primary">{totalCO2.toLocaleString()} kg CO₂</CardTitle>
                    </CardHeader>
                    <div className="w-full h-80">
                        <ResponsiveContainer>
                            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                <Tooltip content={<CustomTooltip />} cursor={{fill: 'hsl(var(--accent) / 0.3)'}} />
                                <Bar dataKey="co2" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-xs text-muted-foreground text-center max-w-sm">Estimates are based on average US & European data and are for educational purposes. Sources: EPA, EEA, Our World in Data.</p>
                </div>
            </div>
        </Card>
    </div>
  )
}
