import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Factory, Map, Truck } from "lucide-react";

export default function Home() {
  const stats = [
    {
      title: "Total Sites",
      value: "12",
      description: "Active biochar production sites",
      icon: Map,
    },
    {
      title: "Production Facilities",
      value: "48",
      description: "Functional kilns and plants",
      icon: Factory,
    },
    {
      title: "Total Biochar Produced",
      value: "1,240 Tons",
      description: "+12.5% from last month",
      icon: Truck,
    },
    {
      title: "Carbon Offset",
      value: "3,100 tCO2e",
      description: "Certified carbon removals",
      icon: BarChart3,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
        <p className="text-muted-foreground">
          Real-time metrics for Kalki Biochar production and MRV.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest dispatches and cycle completions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Dispatch #102{i} - Deliverd to Site Omega
                    </p>
                    <p className="text-sm text-muted-foreground">
                      2.{i} tons of biochar - 2 hours ago
                    </p>
                  </div>
                  <div className="ml-auto font-medium text-emerald-600">
                    +0.{i}4 tCO2e
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Facility Status</CardTitle>
            <CardDescription>
              Current status of production units.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none text-emerald-600">Active (34)</p>
                  <p className="text-sm text-muted-foreground">Units currently producing</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none text-amber-600">Maintenance (8)</p>
                  <p className="text-sm text-muted-foreground">Scheduled checks</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none text-rose-600">Offline (6)</p>
                  <p className="text-sm text-muted-foreground">Awaiting repair</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
