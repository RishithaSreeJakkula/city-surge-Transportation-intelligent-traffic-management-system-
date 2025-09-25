import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingDown, TrendingUp, Clock, Car, Leaf, Zap } from "lucide-react";

interface MetricsDashboardProps {
  metrics: {
    avgWaitTime: number;
    throughput: number;
    efficiency: number;
    co2Saved: number;
  };
}

const MetricsDashboard = ({ metrics }: MetricsDashboardProps) => {
  const formatNumber = (num: number, decimals = 0) => {
    return num.toFixed(decimals);
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 85) return "text-success";
    if (efficiency >= 70) return "text-warning";
    return "text-destructive";
  };

  const getWaitTimeColor = (waitTime: number) => {
    if (waitTime <= 25) return "text-success";
    if (waitTime <= 40) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Real-Time Metrics</h3>
      
      {/* Average Wait Time */}
      <Card className="p-4 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="font-medium">Avg Wait Time</span>
          </div>
          <div className={`flex items-center gap-1 ${getWaitTimeColor(metrics.avgWaitTime)}`}>
            {metrics.avgWaitTime <= 30 ? (
              <TrendingDown className="h-4 w-4" />
            ) : (
              <TrendingUp className="h-4 w-4" />
            )}
            <span className="text-sm">
              {metrics.avgWaitTime <= 30 ? 'Improving' : 'Needs attention'}
            </span>
          </div>
        </div>
        <div className="text-2xl font-bold mb-2 text-foreground">
          {formatNumber(metrics.avgWaitTime)}s
        </div>
        <Progress 
          value={Math.max(0, 100 - (metrics.avgWaitTime / 60) * 100)} 
          className="h-2"
        />
        <div className="text-xs text-muted-foreground mt-1">
          Target: &lt;25s optimal
        </div>
      </Card>

      {/* Traffic Throughput */}
      <Card className="p-4 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Car className="h-5 w-5 text-primary" />
            <span className="font-medium">Throughput</span>
          </div>
          <div className="flex items-center gap-1 text-success">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm">Optimized</span>
          </div>
        </div>
        <div className="text-2xl font-bold mb-2 text-foreground">
          {formatNumber(metrics.throughput)}
        </div>
        <Progress 
          value={(metrics.throughput / 400) * 100} 
          className="h-2"
        />
        <div className="text-xs text-muted-foreground mt-1">
          vehicles/hour
        </div>
      </Card>

      {/* System Efficiency */}
      <Card className="p-4 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="font-medium">Efficiency</span>
          </div>
          <div className={`flex items-center gap-1 ${getEfficiencyColor(metrics.efficiency)}`}>
            {metrics.efficiency >= 80 ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span className="text-sm">
              {metrics.efficiency >= 80 ? 'Excellent' : 'Good'}
            </span>
          </div>
        </div>
        <div className="text-2xl font-bold mb-2 text-foreground">
          {formatNumber(metrics.efficiency)}%
        </div>
        <Progress 
          value={metrics.efficiency} 
          className="h-2"
        />
        <div className="text-xs text-muted-foreground mt-1">
          vs traditional system
        </div>
      </Card>

      {/* CO2 Savings */}
      <Card className="p-4 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-success" />
            <span className="font-medium">CO₂ Saved</span>
          </div>
          <div className="flex items-center gap-1 text-success">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm">Eco-friendly</span>
          </div>
        </div>
        <div className="text-2xl font-bold mb-2 text-success">
          {formatNumber(metrics.co2Saved, 1)}kg
        </div>
        <div className="text-xs text-muted-foreground">
          reduced emissions today
        </div>
      </Card>

      {/* Quick Stats */}
      <Card className="p-4 shadow-card">
        <h4 className="font-medium mb-3">Today's Impact</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Vehicles served:</span>
            <span className="font-medium">2,847</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Emergency priority:</span>
            <span className="font-medium text-success">12 vehicles</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">System uptime:</span>
            <span className="font-medium text-success">99.8%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">AI decisions:</span>
            <span className="font-medium">1,423</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MetricsDashboard;