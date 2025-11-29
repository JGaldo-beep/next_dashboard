import { addDays, format } from "date-fns";

export type Platform = "tiktok" | "instagram" | "linkedin";

export interface DailyMetric {
    date: string;
    platform: Platform;
    followers: number;
    impressions: number;
    interactions: number;
    posts_count: number;
}

export interface SalesGoal {
    month: string;
    revenue_target: number;
    leads_target: number;
}

export interface AnalyticsService {
    getSocialMetrics(startDate: Date, endDate: Date): Promise<DailyMetric[]>;
    getSalesGoals(year: number): Promise<SalesGoal[]>;
    getDailyLeads(startDate: Date, endDate: Date): Promise<{ date: string; leads: number; sales: number }[]>;
}

export class MockAnalyticsService implements AnalyticsService {
    async getSocialMetrics(startDate: Date, endDate: Date): Promise<DailyMetric[]> {
        const days = [];
        let currentDate = startDate;

        // Generate data for each day in range
        while (currentDate <= endDate) {
            const dateStr = format(currentDate, "yyyy-MM-dd");

            // Base values with some random variation
            const platforms: Platform[] = ["tiktok", "instagram", "linkedin"];

            platforms.forEach(platform => {
                let baseFollowers = 0;
                let baseImpressions = 0;

                if (platform === 'tiktok') {
                    baseFollowers = 12000 + Math.random() * 500;
                    baseImpressions = 5000 + Math.random() * 2000;
                } else if (platform === 'instagram') {
                    baseFollowers = 8000 + Math.random() * 200;
                    baseImpressions = 3000 + Math.random() * 1000;
                } else {
                    baseFollowers = 2000 + Math.random() * 50;
                    baseImpressions = 500 + Math.random() * 200;
                }

                days.push({
                    date: dateStr,
                    platform,
                    followers: Math.floor(baseFollowers),
                    impressions: Math.floor(baseImpressions),
                    interactions: Math.floor(baseImpressions * 0.05), // 5% engagement
                    posts_count: Math.random() > 0.7 ? 1 : 0, // Random posting schedule
                });
            });

            currentDate = addDays(currentDate, 1);
        }

        return days;
    }

    async getSalesGoals(year: number): Promise<SalesGoal[]> {
        // Mock goals for the year
        return Array.from({ length: 12 }, (_, i) => ({
            month: format(new Date(year, i, 1), "yyyy-MM-dd"),
            revenue_target: 5000 + (i * 500), // Growing target
            leads_target: 100 + (i * 10),
        }));
    }

    async getDailyLeads(startDate: Date, endDate: Date): Promise<{ date: string; leads: number; sales: number }[]> {
        const days = [];
        let currentDate = startDate;
        while (currentDate <= endDate) {
            const dateStr = format(currentDate, "yyyy-MM-dd");
            const leads = Math.floor(Math.random() * 20) + 5;
            days.push({
                date: dateStr,
                leads,
                sales: Math.floor(leads * 0.2), // 20% conversion
            });
            currentDate = addDays(currentDate, 1);
        }
        return days;
    }
}

export const analyticsService = new MockAnalyticsService();
