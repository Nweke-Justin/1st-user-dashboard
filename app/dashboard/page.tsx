import BarChart from "@/components/bar-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {TotalDesktop,TotalMobile,Total} from "@/components/data";
import PieChart from "@/components/pie-chart";
export default function DashboardPage() {
  return (
    <div className=" h-[80%] my-auto w-[90%] mx-auto ">
      <h2 className="text-3xl font-bold mb-[10px]">Dashboard</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 justify-between mb-[10px]">
        <div className="my-auto">
          <h4>
            Report & Analytics
          </h4>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 justify-between text-[14px] gap-[10px] ">
          <Card >
            <CardHeader >
              <CardDescription>Desktop Sales</CardDescription>
              <CardTitle className="font-semibold ">${TotalDesktop}</CardTitle>
            </CardHeader>
          </Card>
            <Card >
            <CardHeader >
              <CardDescription>Mobile Sales</CardDescription>
              <CardTitle className="font-semibold ">${TotalMobile}</CardTitle>
            </CardHeader>
          </Card>
            <Card >
            <CardHeader >
              <CardDescription>Overall Sales</CardDescription>
              <CardTitle className="font-semibold ">${Total}</CardTitle>
            </CardHeader>
          </Card>
        </div>
      </div>
      <div className=" grid grid-cols-1 lg:grid-cols-2 gap-4 justify-between mb-[10px]">
        <Card>
          <CardHeader>
            <CardTitle> Sales Overview</CardTitle>
          </CardHeader>
          <CardContent className="p-[0px]">
            <BarChart />
          </CardContent>
        </Card>
        <Card>
          <div >
            <CardTitle className="text-center mb-[5px]">Average Sales of Gadgets</CardTitle>
            <CardContent>
              <PieChart/>
            </CardContent>
          </div>
        </Card>
      </div>
    </div>
  );
}
