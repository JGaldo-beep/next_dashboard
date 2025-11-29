import { auth } from "@/auth";
import { AuthButton } from "@/components/dashboard/auth-button";
import { MetricCard } from "@/components/dashboard/metric-card";
import { analyticsService } from "@/services/analytics";
import { Eye, Heart, Users, Video } from "lucide-react";
import Image from "next/image";

export default async function TikTokPage() {
    const session = await auth();

    if (!session?.user) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
                <h1 className="text-2xl font-bold">Connect TikTok</h1>
                <p className="text-muted-foreground">Connect your TikTok account to view analytics.</p>
                <div className="w-48">
                    <AuthButton />
                </div>
            </div>
        );
    }

    // In a real app, we would use session.accessToken
    const metrics = await analyticsService.getTikTokMetrics("mock-token");

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center gap-4">
                {session.user.image && (
                    <Image
                        src={session.user.image}
                        alt={session.user.name || "User"}
                        width={64}
                        height={64}
                        className="rounded-full"
                    />
                )}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{session.user.name}</h1>
                    <p className="text-muted-foreground">TikTok Analytics</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                    title="Followers"
                    value={metrics.followers.toLocaleString()}
                    icon={<Users className="h-4 w-4 text-muted-foreground" />}
                />
                <MetricCard
                    title="Total Likes"
                    value={metrics.likes.toLocaleString()}
                    icon={<Heart className="h-4 w-4 text-muted-foreground" />}
                />
                <MetricCard
                    title="Video Views"
                    value={metrics.video_views.toLocaleString()}
                    icon={<Eye className="h-4 w-4 text-muted-foreground" />}
                />
                <MetricCard
                    title="Profile Views"
                    value={metrics.profile_views.toLocaleString()}
                    icon={<Users className="h-4 w-4 text-muted-foreground" />}
                />
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight">Recent Videos</h2>
                <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                    {metrics.videos.map((video) => (
                        <div key={video.id} className="group relative aspect-[9/16] overflow-hidden rounded-lg bg-muted">
                            <Image
                                src={video.cover}
                                alt={video.desc}
                                fill
                                className="object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-2 left-2 right-2 text-white text-xs">
                                <div className="flex items-center gap-2 mb-1">
                                    <Video className="h-3 w-3" />
                                    <span>{video.views.toLocaleString()}</span>
                                </div>
                                <p className="truncate">{video.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
