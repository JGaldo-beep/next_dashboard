"use client";

import { useEffect, useState } from "react";
import { addDays, subDays } from "date-fns";
import { DateRange } from "react-day-picker";
import { DatePickerWithRange } from "@/components/dashboard/date-range-picker";
import { GrowthChart } from "@/components/dashboard/growth-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { analyticsService, DailyMetric, Lead } from "@/services/analytics";
import { Activity, CreditCard, Users, MousePointerClick } from "lucide-react";
import { DataTable } from "@/components/dashboard/leads-table/data-table";
import { columns } from "@/components/dashboard/leads-table/columns";

export default function DashboardPage() {
    const [date, setDate] = useState<DateRange | undefined>({
        from: subDays(new Date(), 30),
        to: new Date(),
    });

    const [socialMetrics, setSocialMetrics] = useState<DailyMetric[]>([]);
    const [leadsData, setLeadsData] = useState<{ date: string; leads: number; sales: number }[]>([]);
    const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            if (date?.from && date?.to) {
                setLoading(true);
                try {
                    const [social, leads, recent] = await Promise.all([
                        analyticsService.getSocialMetrics(date.from, date.to),
                        analyticsService.getDailyLeads(date.from, date.to),
                        analyticsService.getRecentLeads(),
                    ]);
                    setSocialMetrics(social);
                    setLeadsData(leads);
                    setRecentLeads(recent);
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
            leads: leadDay.leads,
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

            <div className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight">Recent Leads</h2>
                <DataTable columns={columns} data={recentLeads} />
            </div>
        </div>
    );
}
