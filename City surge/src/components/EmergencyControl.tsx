import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Ambulance, Truck, Shield, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EmergencyControlProps {
  emergencyActive: boolean;
  setEmergencyActive: (active: boolean) => void;
  isRunning: boolean;
}

const EmergencyControl = ({ emergencyActive, setEmergencyActive, isRunning }: EmergencyControlProps) => {
  const { toast } = useToast();

  const handleEmergencyToggle = () => {
    if (!isRunning) {
      toast({
        title: "System Not Running",
        description: "Please start the simulation first",
        variant: "destructive",
      });
      return;
    }

    setEmergencyActive(!emergencyActive);
    toast({
      title: emergencyActive ? "Emergency Mode Deactivated" : "Emergency Mode Activated",
      description: emergencyActive 
        ? "Normal traffic flow resumed" 
        : "Priority corridor established for emergency vehicle",
      variant: emergencyActive ? "default" : "destructive",
    });
  };

  const simulateEmergencyScenario = (type: string) => {
    if (!isRunning) {
      toast({
        title: "System Not Running",
        description: "Please start the simulation first",
        variant: "destructive",
      });
      return;
    }

    setEmergencyActive(true);
    toast({
      title: `${type} Emergency Simulated`,
      description: "Green corridor activated, ETA reduced by 45%",
    });

    // Auto-deactivate after 30 seconds
    setTimeout(() => {
      setEmergencyActive(false);
      toast({
        title: "Emergency Cleared",
        description: "Normal traffic operations resumed",
      });
    }, 30000);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Emergency Vehicle Control</h3>
      
      {/* Emergency Status */}
      <Card className={`p-4 ${emergencyActive ? 'shadow-emergency border-emergency' : 'shadow-card'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className={`h-5 w-5 ${emergencyActive ? 'text-emergency animate-emergency-flash' : 'text-muted-foreground'}`} />
            <span className="font-medium">Emergency Status</span>
          </div>
          <Badge variant={emergencyActive ? "destructive" : "secondary"}>
            {emergencyActive ? "ACTIVE" : "STANDBY"}
          </Badge>
        </div>

        {emergencyActive && (
          <div className="mb-4 p-3 bg-emergency/10 rounded-lg border border-emergency/20">
            <div className="flex items-center gap-2 text-emergency mb-2">
              <Clock className="h-4 w-4" />
              <span className="font-medium">Priority Corridor Active</span>
            </div>
            <div className="text-sm text-muted-foreground">
              • All lights on North-South route set to GREEN
              • Cross-traffic held to minimize delays
              • Estimated time savings: 45-60%
            </div>
          </div>
        )}

        <Button
          onClick={handleEmergencyToggle}
          variant={emergencyActive ? "destructive" : "default"}
          className="w-full"
          disabled={!isRunning}
        >
          {emergencyActive ? "Deactivate Emergency Mode" : "Activate Emergency Mode"}
        </Button>
      </Card>

      {/* Emergency Scenarios */}
      <Card className="p-4 shadow-card">
        <h4 className="font-medium mb-3">Simulate Emergency Scenarios</h4>
        <div className="space-y-2">
          <Button
            onClick={() => simulateEmergencyScenario("Ambulance")}
            variant="outline"
            className="w-full justify-start"
            disabled={!isRunning || emergencyActive}
          >
            <Ambulance className="mr-2 h-4 w-4" />
            Ambulance Response
          </Button>
          
          <Button
            onClick={() => simulateEmergencyScenario("Fire Truck")}
            variant="outline"
            className="w-full justify-start"
            disabled={!isRunning || emergencyActive}
          >
            <Truck className="mr-2 h-4 w-4" />
            Fire Department
          </Button>
          
          <Button
            onClick={() => simulateEmergencyScenario("Police")}
            variant="outline"
            className="w-full justify-start"
            disabled={!isRunning || emergencyActive}
          >
            <Shield className="mr-2 h-4 w-4" />
            Police Response
          </Button>
        </div>
      </Card>

      {/* Emergency Statistics */}
      <Card className="p-4 shadow-card">
        <h4 className="font-medium mb-3">Emergency Response Stats</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Response Time Improvement</span>
            <span className="font-medium text-success">-45%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Emergency Calls Today</span>
            <span className="font-medium">12</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Average Clearance Time</span>
            <span className="font-medium">2.3 min</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Success Rate</span>
            <span className="font-medium text-success">98.5%</span>
          </div>
        </div>
      </Card>

      {/* How It Works */}
      <Card className="p-4 shadow-card">
        <h4 className="font-medium mb-3">How Emergency Priority Works</h4>
        <div className="text-sm text-muted-foreground space-y-2">
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
            <span>Detects emergency vehicle via GPS/radio signal</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
            <span>Creates green corridor along optimal route</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
            <span>Holds cross-traffic temporarily</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
            <span>Resumes normal operations after passage</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmergencyControl;