"use client"
import { Bar, BarChart as RechartsBarChart, Brush, CartesianGrid, XAxis, YAxis, } from "recharts"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent
} from "@/components/ui/chart"
import chartData from "./data"
    
function BarChart() {

    const chartConfig = {
        desktop: {
            label: "Desktop",
            color: "#60a5fa",
        },
        mobile: {
            label: "Mobile",
            color: "#2563eb",
        }
    } satisfies ChartConfig
    return (
        <div>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full ml-[-15px]">
                <RechartsBarChart accessibilityLayer data={chartData} barSize={10} barCategoryGap={60} barGap={20}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="date"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(5)}
                    />
                    <YAxis />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent />}
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="desktop" fill="#60a5fa" radius={4} />
                    <Bar dataKey="mobile" fill="#2563eb" radius={4} />
                    <Brush dataKey="date" height={30} stroke="#000000" />
                </RechartsBarChart>
            </ChartContainer>
        </div>
    )
}

export default BarChart
