import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TrafficIntersection from "@/components/TrafficIntersection";
import MetricsDashboard from "@/components/MetricsDashboard";
import EmergencyControl from "@/components/EmergencyControl";
import { Play, Pause, RotateCcw, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-traffic-intersection.jpg";

const Index = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [metrics, setMetrics] = useState({
    avgWaitTime: 45,
    throughput: 287,
    efficiency: 78,
    co2Saved: 124
  });
  const { toast } = useToast();

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setMetrics(prev => ({
          avgWaitTime: Math.max(15, prev.avgWaitTime + (Math.random() - 0.6) * 5),
          throughput: Math.max(200, prev.throughput + (Math.random() - 0.4) * 20),
          efficiency: Math.min(95, Math.max(60, prev.efficiency + (Math.random() - 0.3) * 3)),
          co2Saved: prev.co2Saved + Math.random() * 2
        }));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isRunning, aiEnabled]);

  const handleStart = () => {
    setIsRunning(!isRunning);
    toast({
      title: isRunning ? "Simulation Paused" : "Simulation Started",
      description: isRunning ? "Traffic system paused" : "AI traffic optimization active",
    });
  };

  const handleReset = () => {
    setIsRunning(false);
    setEmergencyActive(false);
    setMetrics({
      avgWaitTime: 45,
      throughput: 287,
      efficiency: 78,
      co2Saved: 124
    });
    toast({
      title: "System Reset",
      description: "All metrics and simulation reset to initial state",
    });
  };

  const toggleAI = () => {
    setAiEnabled(!aiEnabled);
    toast({
      title: aiEnabled ? "AI Disabled" : "AI Enabled",
      description: aiEnabled ? "Switched to traditional fixed timers" : "AI traffic optimization activated",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-tech overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative z-10 container mx-auto px-6 py-16">
          <div className="text-center animate-fade-in-up">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              🚦 AI-Powered Traffic Management
            </Badge>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Intelligent Traffic Management System
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Real-time AI optimization reducing wait times by up to 40%, improving traffic flow, 
              and prioritizing emergency vehicles for smarter cities.
            </p>
            
            {/* Control Panel */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <Button
                onClick={handleStart}
                variant={isRunning ? "destructive" : "default"}
                size="lg"
                className="shadow-glow"
              >
                {isRunning ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
                {isRunning ? "Pause Simulation" : "Start Simulation"}
              </Button>
              
              <Button onClick={handleReset} variant="outline" size="lg">
                <RotateCcw className="mr-2 h-5 w-5" />
                Reset
              </Button>
              
              <Button
                onClick={toggleAI}
                variant={aiEnabled ? "default" : "secondary"}
                size="lg"
                className={aiEnabled ? "shadow-glow" : ""}
              >
                <Zap className="mr-2 h-5 w-5" />
                {aiEnabled ? "AI Enabled" : "AI Disabled"}
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-traffic-green animate-traffic-pulse' : 'bg-muted'}`} />
                <span>System Status: {isRunning ? 'Active' : 'Standby'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${aiEnabled ? 'bg-primary animate-traffic-pulse' : 'bg-warning'}`} />
                <span>Mode: {aiEnabled ? 'AI Adaptive' : 'Fixed Timer'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Traffic Simulation */}
          <div className="xl:col-span-2">
            <Card className="p-6 shadow-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Live Traffic Simulation</h2>
                <Badge variant={emergencyActive ? "destructive" : "secondary"}>
                  {emergencyActive ? "🚨 Emergency Active" : "🚦 Normal Operations"}
                </Badge>
              </div>
              <TrafficIntersection 
                isRunning={isRunning} 
                aiEnabled={aiEnabled}
                emergencyActive={emergencyActive}
              />
            </Card>
          </div>

          {/* Metrics & Controls */}
          <div className="space-y-6">
            <MetricsDashboard metrics={metrics} />
            <EmergencyControl 
              emergencyActive={emergencyActive}
              setEmergencyActive={setEmergencyActive}
              isRunning={isRunning}
            />
          </div>
        </div>

        {/* Performance Comparison */}
        <Card className="mt-8 p-6 shadow-card">
          <h3 className="text-xl font-semibold mb-4">AI vs Traditional System Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-success">-40%</div>
              <div className="text-sm text-muted-foreground">Wait Time Reduction</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-success">+35%</div>
              <div className="text-sm text-muted-foreground">Traffic Throughput</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-success">-25%</div>
              <div className="text-sm text-muted-foreground">CO₂ Emissions</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-success">90%</div>
              <div className="text-sm text-muted-foreground">Emergency Response</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Index;