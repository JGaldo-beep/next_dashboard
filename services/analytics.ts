import { addDays, format, subDays } from "date-fns";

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

export interface Lead {
    id: string;
    name: string;
    email: string;
    status: "New" | "Contacted" | "Closed" | "Lost";
    amount: number;
    date: string;
    source: "Typeform" | "Manual" | "Import";
}

export interface TikTokMetrics {
    followers: number;
    likes: number;
    video_views: number;
    profile_views: number;
    videos: {
        id: string;
        cover: string;
        desc: string;
        views: number;
        likes: number;
    }[];
}

export interface AnalyticsService {
    getSocialMetrics(startDate: Date, endDate: Date): Promise<DailyMetric[]>;
    getSalesGoals(year: number): Promise<SalesGoal[]>;
    getDailyLeads(startDate: Date, endDate: Date): Promise<{ date: string; leads: number; sales: number }[]>;
    getRecentLeads(): Promise<Lead[]>;
    getTikTokMetrics(accessToken: string): Promise<TikTokMetrics>;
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

    async getRecentLeads(): Promise<Lead[]> {
        return Array.from({ length: 20 }, (_, i) => ({
            id: `lead-${i}`,
            name: `Lead User ${i + 1}`,
            email: `user${i + 1}@example.com`,
            status: Math.random() > 0.7 ? "Closed" : Math.random() > 0.4 ? "Contacted" : "New" as any,
            amount: Math.floor(Math.random() * 500) + 50,
            date: format(subDays(new Date(), i), "yyyy-MM-dd"),
            source: "Typeform",
        }));
    }

    async getTikTokMetrics(accessToken: string): Promise<TikTokMetrics> {
        // Mock data mimicking TikTok API response
        return {
            followers: 12500,
            likes: 45000,
            video_views: 120000,
            profile_views: 3400,
            videos: Array.from({ length: 6 }, (_, i) => ({
                id: `video-${i}`,
                cover: "https://placehold.co/150x200/222/fff?text=Video",
                desc: `TikTok Video #${i + 1} Description`,
                views: Math.floor(Math.random() * 5000) + 500,
                likes: Math.floor(Math.random() * 500) + 50,
            })),
        };
    }
}

export const analyticsService = new MockAnalyticsService();
