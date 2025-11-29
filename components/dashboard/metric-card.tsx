import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "lucide-react";

interface MetricCardProps {
    title: string;
    value: string | number;
    trend?: number; // Percentage change
    icon?: React.ReactNode;
    description?: string;
}

export function MetricCard({ title, value, trend, icon, description }: MetricCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                {icon && <div className="text-muted-foreground">{icon}</div>}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {(trend !== undefined || description) && (
                    <p className="text-xs text-muted-foreground mt-1 flex items-center">
                        {trend !== undefined && (
                            <span
                                className={`flex items-center mr-2 ${trend > 0
                                        ? "text-green-500"
                                        : trend < 0
                                            ? "text-red-500"
                                            : "text-gray-500"
                                    }`}
                            >
                                {trend > 0 ? (
                                    <ArrowUpIcon className="h-3 w-3 mr-1" />
                                ) : trend < 0 ? (
                                    <ArrowDownIcon className="h-3 w-3 mr-1" />
                                ) : (
                                    <MinusIcon className="h-3 w-3 mr-1" />
                                )}
                                {Math.abs(trend)}%
                            </span>
                        )}
                        {description}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
