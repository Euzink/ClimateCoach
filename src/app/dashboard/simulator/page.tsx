"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Car, Bike, Bus, Utensils, Sun, Wind, Bolt, Home, ShoppingCart, Recycle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LabelList } from 'recharts';
import { cn } from '@/lib/utils';

type Category = 'commute' | 'diet' | 'energy' | 'shopping';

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

const initialPercentages: Record<Category, number[]> = {
  commute: [60, 30, 10],
  diet: [50, 30, 20],
  energy: [80, 15, 5],
  shopping: [70, 25, 5]
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-card border rounded-md shadow-lg">
        <p className="font-bold">{`${label}`}</p>
        <p className="text-primary">{`CO₂: ${payload[0].value.toFixed(0)} kg/year`}</p>
      </div>
    );
  }
  return null;
};

export default function SimulatorPage() {
  const [percentages, setPercentages] = useState(initialPercentages);

  const handleSliderChange = (category: Category, sliderIndex: number, newValue: number[]) => {
    const newCategoryPercentages = [...percentages[category]];
    const oldValue = newCategoryPercentages[sliderIndex];
    const difference = newValue[0] - oldValue;

    newCategoryPercentages[sliderIndex] = newValue[0];

    // Distribute the difference among other sliders
    const otherSlidersCount = newCategoryPercentages.length - 1;
    let remainingDifference = difference;
    
    // Adjust other sliders proportionally
    for (let i = 0; i < newCategoryPercentages.length; i++) {
        if (i !== sliderIndex) {
            let adjustment = -difference / otherSlidersCount;
            newCategoryPercentages[i] += adjustment;
        }
    }
    
    // Ensure total is exactly 100 and no value is negative or over 100
    let currentTotal = newCategoryPercentages.reduce((a, b) => a + b, 0);
    let error = 100 - currentTotal;

    // Correct rounding errors
    newCategoryPercentages[sliderIndex] += error;

    // Clamp values between 0 and 100
    let clampedPercentages = newCategoryPercentages.map(p => Math.max(0, Math.min(100, p)));
    let finalTotal = clampedPercentages.reduce((a, b) => a + b, 0);
    let finalError = 100 - finalTotal;
    clampedPercentages[sliderIndex] += finalError;

    setPercentages(prev => ({
      ...prev,
      [category]: clampedPercentages.map(p => Math.round(p))
    }));
  };

  const categoryCO2 = useMemo(() => {
    const result = {} as Record<Category, number>;
    for (const catKey in options) {
        const category = catKey as Category;
        const categoryOptions = options[category];
        const categoryPercentages = percentages[category];
        
        result[category] = categoryOptions.reduce((total, option, index) => {
            return total + (option.co2 * (categoryPercentages[index] / 100));
        }, 0);
    }
    return result;
  }, [percentages]);
  
  const totalCO2 = useMemo(() => {
    return Object.values(categoryCO2).reduce((total, co2) => total + co2, 0);
  }, [categoryCO2]);
  
  const chartData = useMemo(() => [
      { name: 'Commute', co2: categoryCO2.commute },
      { name: 'Diet', co2: categoryCO2.diet },
      { name: 'Energy', co2: categoryCO2.energy },
      { name: 'Shopping', co2: categoryCO2.shopping },
  ], [categoryCO2]);

  return (
    <div className="space-y-6 animate-fade-in-up">
        <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Lifestyle Mixer</h1>
            <p className="text-muted-foreground">Mix and match your habits to see how they combine to affect your annual carbon footprint.</p>
        </div>
        <Card>
            <div className="grid md:grid-cols-2">
                <CardContent className="p-6 md:p-8 space-y-10">
                    {Object.entries(options).map(([key, categoryOptions]) => (
                        <div key={key}>
                            <h3 className="text-lg font-semibold font-headline mb-4 capitalize">{key}</h3>
                            <div className="space-y-6">
                                {categoryOptions.map((option, index) => (
                                    <div key={option.id} className="grid grid-cols-4 items-center gap-4">
                                        <div className="col-span-1 flex items-center gap-2 text-sm">
                                            <option.icon className="h-5 w-5 text-primary" />
                                            <span className="hidden sm:inline">{option.label}</span>
                                        </div>
                                        <div className="col-span-2">
                                            <Slider
                                                value={[percentages[key as Category][index]]}
                                                onValueChange={(value) => handleSliderChange(key as Category, index, value)}
                                                max={100}
                                                step={1}
                                            />
                                        </div>
                                        <div className="col-span-1 text-right">
                                            <span className="font-semibold text-primary">{percentages[key as Category][index]}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </CardContent>
                <div className="p-6 md:p-8 bg-card rounded-r-lg flex flex-col justify-center items-center gap-6 border-l">
                     <CardHeader className="text-center">
                        <CardDescription>Your Estimated Annual Footprint</CardDescription>
                        <CardTitle className="text-5xl font-bold text-primary">{totalCO2.toLocaleString(undefined, {maximumFractionDigits: 0})} kg CO₂</CardTitle>
                    </CardHeader>
                    <div className="w-full h-80">
                        <ResponsiveContainer>
                            <BarChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 5 }} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                                <Tooltip content={<CustomTooltip />} cursor={{fill: 'hsl(var(--accent) / 0.3)'}} />
                                <Bar dataKey="co2" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]}>
                                  <LabelList dataKey="co2" position="right" formatter={(value: number) => value.toFixed(0)} className="fill-foreground" fontSize={12} />
                                </Bar>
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
