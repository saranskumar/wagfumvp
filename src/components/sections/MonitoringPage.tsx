import { ArrowLeft, Activity, Heart, Thermometer, Weight } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface MonitoringPageProps {
  onBack: () => void;
}

const MonitoringPage = ({ onBack }: MonitoringPageProps) => {
  const healthMetrics = [
    {
      id: 1,
      metric: "Weight",
      value: "15.2 kg",
      change: "+0.3 kg",
      status: "normal",
      icon: Weight,
      color: "text-green-600",
    },
    {
      id: 2,
      metric: "Heart Rate",
      value: "88 bpm",
      change: "Normal",
      status: "normal",
      icon: Heart,
      color: "text-green-600",
    },
    {
      id: 3,
      metric: "Temperature",
      value: "38.5°C",
      change: "Normal",
      status: "normal",
      icon: Thermometer,
      color: "text-green-600",
    },
    {
      id: 4,
      metric: "Activity",
      value: "6,420 steps",
      change: "+15%",
      status: "good",
      icon: Activity,
      color: "text-blue-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 bg-background border-b px-4 py-3 flex items-center space-x-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-lg font-semibold">Pet Monitoring</h1>
      </div>

      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Buddy's Health Dashboard</h2>
          <p className="text-muted-foreground">
            Track your pet's vital signs and activity levels
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {healthMetrics.map((metric) => {
            const IconComponent = metric.icon;
            return (
              <Card key={metric.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <IconComponent size={20} className={metric.color} />
                  <Badge variant="secondary" className="text-xs">
                    {metric.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {metric.metric}
                  </p>
                  <p className="text-lg font-semibold">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">
                    {metric.change}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-4">
          <h3 className="font-semibold mb-3">Recent Activities</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Morning Walk</span>
              <span className="text-xs text-muted-foreground">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Meal Time</span>
              <span className="text-xs text-muted-foreground">4 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Play Session</span>
              <span className="text-xs text-muted-foreground">6 hours ago</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MonitoringPage;