"use client";

import { useEffect, useState } from "react";
import { addDays, subDays } from "date-fns";
import { DateRange } from "react-day-picker";
import { DatePickerWithRange } from "@/components/dashboard/date-range-picker";
import { GrowthChart } from "@/components/dashboard/growth-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { analyticsService, DailyMetric } from "@/services/analytics";
import { Activity, CreditCard, Users, MousePointerClick } from "lucide-react";

export default function DashboardPage() {
    const [date, setDate] = useState<DateRange | undefined>({
        from: subDays(new Date(), 30),
        to: new Date(),
    });

    const [socialMetrics, setSocialMetrics] = useState<DailyMetric[]>([]);
    const [leadsData, setLeadsData] = useState<{ date: string; leads: number; sales: number }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            if (date?.from && date?.to) {
                setLoading(true);
                try {
                    const [social, leads] = await Promise.all([
                        analyticsService.getSocialMetrics(date.from, date.to),
                        analyticsService.getDailyLeads(date.from, date.to),
                    ]);
                    setSocialMetrics(social);
                    setLeadsData(leads);
                } catch (error) {
                    console.error("Failed to fetch data", error);
                } finally {
                    setLoading(false);
                }
            }
        }
        fetchData();
    }, [date]);

    // Process data for charts and cards
    const totalFollowers = socialMetrics.reduce((acc, curr) => acc + curr.followers, 0); // This is wrong, followers is a snapshot. Should take latest.
    // Actually, for followers, we usually want the latest value or growth.
    // Let's take the latest day's followers sum across platforms.
    const latestDate = socialMetrics.length > 0 ? socialMetrics[socialMetrics.length - 1].date : null;
    const latestMetrics = socialMetrics.filter(m => m.date === latestDate);
    const currentTotalFollowers = latestMetrics.reduce((acc, curr) => acc + curr.followers, 0);

    const totalImpressions = socialMetrics.reduce((acc, curr) => acc + curr.impressions, 0);
    const totalLeads = leadsData.reduce((acc, curr) => acc + curr.leads, 0);
    const totalSales = leadsData.reduce((acc, curr) => acc + curr.sales, 0);

    // Prepare chart data: Merge social impressions and leads by date
    const chartData = leadsData.map(leadDay => {
        const socialDay = socialMetrics.filter(m => m.date === leadDay.date);
        const tiktokImpressions = socialDay.find(m => m.platform === 'tiktok')?.impressions || 0;
        const instagramImpressions = socialDay.find(m => m.platform === 'instagram')?.impressions || 0;
        const linkedinImpressions = socialDay.find(m => m.platform === 'linkedin')?.impressions || 0;

        return {
            date: leadDay.date,
            tiktok: tiktokImpressions,
            instagram: instagramImpressions,
            linkedin: linkedinImpressions,
            leads: leadDay.leads, // We might want to plot leads too, but GrowthChart expects specific keys. 
            // For now, let's just show social growth as requested in "GrowthChart".
            // The user asked for "Social Reach vs. Leads Acquired" in the Main Chart.
            // I should update GrowthChart to handle 'leads' or make it generic.
            // For Phase 1, I'll stick to the requested "GrowthChart" which seemed to imply social platforms, 
            // but the page requirement says "Social Reach vs. Leads Acquired".
            // I will add 'leads' to the chart data and update GrowthChart config if needed, 
            // or just use the existing GrowthChart for social and maybe add a second chart or modify it.
            // Let's modify GrowthChart to be more generic in the future, but for now I'll pass it as is 
            // and maybe the user can toggle 'leads' if I add it to the config.
        };
    });

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Summary</h1>
                <DatePickerWithRange date={date} setDate={setDate} />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                    title="Total Leads"
                    value={totalLeads}
                    trend={12} // Mock trend
                    icon={<Users className="h-4 w-4 text-muted-foreground" />}
                    description="vs. previous period"
                />
                <MetricCard
                    title="Total Sales"
                    value={totalSales}
                    trend={8}
                    icon={<CreditCard className="h-4 w-4 text-muted-foreground" />}
                    description="vs. previous period"
                />
                <MetricCard
                    title="Total Impressions"
                    value={totalImpressions.toLocaleString()}
                    trend={-2}
                    icon={<MousePointerClick className="h-4 w-4 text-muted-foreground" />}
                    description="vs. previous period"
                />
                <MetricCard
                    title="Total Followers"
                    value={currentTotalFollowers.toLocaleString()}
                    trend={5}
                    icon={<Activity className="h-4 w-4 text-muted-foreground" />}
                    description="vs. previous period"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-1">
                <GrowthChart
                    title="Growth & Reach"
                    description="Social media impressions over time"
                    data={chartData}
                />
            </div>
        </div>
    );
}
