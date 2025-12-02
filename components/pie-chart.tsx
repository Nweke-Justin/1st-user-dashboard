"use client"
import { Label, Pie, PieChart as RechartsPieChart } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent , ChartLegend,
    ChartLegendContent} from "./ui/chart"
import { TotalDesktop, TotalMobile } from "./data"
function PieChart() {
  const pieData = [
    { sales: TotalDesktop, device: "desktop", fill: "#60a5fa" },
    { sales: TotalMobile, device: "mobile", fill: "#2d55aaff" }
  ]
  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "#60a5fa",
    },
    mobile: {
      label: "Mobile",
      color: "#2d55aaff",
    }
  } satisfies ChartConfig
  return (
    <div>
      <ChartContainer  config={chartConfig} >
        <RechartsPieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent />}
          />
          <Pie
            data={pieData}
            dataKey="sales"
            nameKey="device"
            innerRadius="50%"
            outerRadius="100%"
            strokeWidth={5}
            color="#2d55aaff"
          >
            {/* <Label
              position="center"
              content={({ viewBox }) => {
                if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) return null

                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      className="fill-white text-lg font-semibold"
                      x={viewBox.cx}
                      y={viewBox.cy}
                    >
                      Sales of Gadgets
                    </tspan>
                  </text>
                )
              }}
            /> for refrence */}
          </Pie>
          <ChartLegend content={<ChartLegendContent />}   />
        </RechartsPieChart>
      </ChartContainer>
    </div>
  )
}

export default PieChart
