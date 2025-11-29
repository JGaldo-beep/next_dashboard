"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

interface GrowthChartProps {
    data: any[];
    title: string;
    description?: string;
}

const chartConfig = {
    tiktok: {
        label: "TikTok",
        color: "hsl(var(--chart-1))",
    },
    instagram: {
        label: "Instagram",
        color: "hsl(var(--chart-2))",
    },
    linkedin: {
        label: "LinkedIn",
        color: "hsl(var(--chart-3))",
    },
    leads: {
        label: "Leads",
        color: "hsl(var(--chart-4))",
    },
} satisfies ChartConfig;

export function GrowthChart({ data, title, description }: GrowthChartProps) {
    const [activeSeries, setActiveSeries] = React.useState<string[]>(["tiktok", "instagram", "linkedin", "leads"]);

    const toggleSeries = (series: string) => {
        setActiveSeries((prev) =>
            prev.includes(series) ? prev.filter((s) => s !== series) : [...prev, series]
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
                <div className="flex gap-2 mt-2">
                    {Object.entries(chartConfig).map(([key, config]) => (
                        <button
                            key={key}
                            onClick={() => toggleSeries(key)}
                            className={`px-3 py-1 text-xs rounded-full border transition-colors ${activeSeries.includes(key)
                                    ? "bg-secondary text-secondary-foreground border-transparent"
                                    : "text-muted-foreground border-border hover:bg-muted"
                                }`}
                            style={{
                                borderColor: activeSeries.includes(key) ? config.color : undefined,
                                backgroundColor: activeSeries.includes(key) ? `${config.color}20` : undefined, // 20 is hex opacity
                                color: activeSeries.includes(key) ? config.color : undefined
                            }}
                        >
                            {config.label}
                        </button>
                    ))}
                </div>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[350px] w-full">
                    <LineChart
                        accessibilityLayer
                        data={data}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(5)} // Show MM-DD
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            width={40}
                        />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        {activeSeries.includes("tiktok") && (
                            <Line
                                dataKey="tiktok"
                                type="monotone"
                                stroke="var(--color-tiktok)"
                                strokeWidth={2}
                                dot={false}
                            />
                        )}
                        {activeSeries.includes("instagram") && (
                            <Line
                                dataKey="instagram"
                                type="monotone"
                                stroke="var(--color-instagram)"
                                strokeWidth={2}
                                dot={false}
                            />
                        )}
                        {activeSeries.includes("linkedin") && (
                            <Line
                                dataKey="linkedin"
                                type="monotone"
                                stroke="var(--color-linkedin)"
                                strokeWidth={2}
                                dot={false}
                            />
                        )}
                        {activeSeries.includes("leads") && (
                            <Line
                                dataKey="leads"
                                type="monotone"
                                stroke="var(--color-leads)"
                                strokeWidth={2}
                                dot={false}
                            />
                        )}
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
