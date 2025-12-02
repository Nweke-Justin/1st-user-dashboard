"use client"
import { Area, AreaChart as RechartAreaChart, CartesianGrid, XAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

import chartData from "./data"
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
function AreaChart() {
  return (
    <div>
      
    </div>
  )
}

export default AreaChart
