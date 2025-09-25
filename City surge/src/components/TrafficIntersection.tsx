import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";

interface TrafficIntersectionProps {
  isRunning: boolean;
  aiEnabled: boolean;
  emergencyActive: boolean;
}

interface TrafficLight {
  id: string;
  direction: string;
  state: 'red' | 'yellow' | 'green';
  timeRemaining: number;
  queueLength: number;
}

const TrafficIntersection = ({ isRunning, aiEnabled, emergencyActive }: TrafficIntersectionProps) => {
  const [lights, setLights] = useState<TrafficLight[]>([
    { id: 'north', direction: 'North', state: 'red', timeRemaining: 30, queueLength: 8 },
    { id: 'south', direction: 'South', state: 'red', timeRemaining: 30, queueLength: 6 },
    { id: 'east', direction: 'East', state: 'green', timeRemaining: 20, queueLength: 3 },
    { id: 'west', direction: 'West', state: 'green', timeRemaining: 20, queueLength: 4 },
  ]);

  const [cars, setCars] = useState<Array<{ id: string; direction: string; type: 'car' | 'bus' | 'emergency' }>>([]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setLights(prev => prev.map(light => {
        let newState = light.state;
        let newTime = light.timeRemaining - 1;
        let newQueue = light.queueLength;

        // Emergency vehicle priority
        if (emergencyActive && (light.direction === 'North' || light.direction === 'South')) {
          newState = 'green';
          newTime = 15;
          newQueue = Math.max(0, newQueue - 2);
        } else if (emergencyActive) {
          newState = 'red';
          newTime = 15;
        } else {
          // AI adaptive logic
          if (aiEnabled) {
            // AI considers queue length for optimization
            if (newTime <= 0) {
              if (light.state === 'green') {
                newState = 'yellow';
                newTime = 3;
              } else if (light.state === 'yellow') {
                newState = 'red';
                newTime = Math.max(10, 40 - light.queueLength * 3); // Shorter red for longer queues
              } else {
                newState = 'green';
                newTime = Math.max(15, 30 + light.queueLength * 2); // Longer green for longer queues
              }
            }
            
            // Update queue based on light state
            if (light.state === 'green') {
              newQueue = Math.max(0, newQueue - Math.random() * 2);
            } else {
              newQueue = Math.min(12, newQueue + Math.random() * 0.5);
            }
          } else {
            // Traditional fixed timing
            if (newTime <= 0) {
              if (light.state === 'green') {
                newState = 'yellow';
                newTime = 3;
              } else if (light.state === 'yellow') {
                newState = 'red';
                newTime = 30;
              } else {
                newState = 'green';
                newTime = 25;
              }
            }
            
            if (light.state === 'green') {
              newQueue = Math.max(0, newQueue - Math.random() * 1.2);
            } else {
              newQueue = Math.min(12, newQueue + Math.random() * 0.8);
            }
          }
        }

        return {
          ...light,
          state: newState,
          timeRemaining: newTime,
          queueLength: Math.round(newQueue)
        };
      }));

      // Add random cars
      if (Math.random() < 0.3) {
        const directions = ['north', 'south', 'east', 'west'];
        const types: Array<'car' | 'bus' | 'emergency'> = ['car', 'car', 'car', 'bus', 'emergency'];
        setCars(prev => [
          ...prev.slice(-10), // Keep only last 10 cars
          {
            id: Date.now().toString(),
            direction: directions[Math.floor(Math.random() * directions.length)],
            type: types[Math.floor(Math.random() * types.length)]
          }
        ]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, aiEnabled, emergencyActive]);

  const getTrafficLightColor = (state: string) => {
    switch (state) {
      case 'red': return 'bg-traffic-red';
      case 'yellow': return 'bg-traffic-yellow';
      case 'green': return 'bg-traffic-green';
      default: return 'bg-muted';
    }
  };

  const getQueueIndicator = (length: number) => {
    if (length > 8) return 'bg-destructive';
    if (length > 5) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <div className="relative">
      {/* Intersection Grid */}
      <div className="relative w-full h-96 bg-muted/20 rounded-lg overflow-hidden">
        {/* Roads */}
        <div className="absolute inset-0">
          {/* Horizontal road */}
          <div className="absolute top-1/2 left-0 right-0 h-24 bg-muted/40 transform -translate-y-1/2">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-warning transform -translate-y-1/2 opacity-60" />
          </div>
          {/* Vertical road */}
          <div className="absolute left-1/2 top-0 bottom-0 w-24 bg-muted/40 transform -translate-x-1/2">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-warning transform -translate-x-1/2 opacity-60" />
          </div>
        </div>

        {/* Traffic Lights */}
        {lights.map(light => {
          const positions = {
            north: 'top-4 left-1/2 transform -translate-x-1/2',
            south: 'bottom-4 left-1/2 transform -translate-x-1/2',
            east: 'right-4 top-1/2 transform -translate-y-1/2',
            west: 'left-4 top-1/2 transform -translate-y-1/2'
          };

          return (
            <div key={light.id} className={`absolute ${positions[light.id as keyof typeof positions]}`}>
              <div className="flex flex-col items-center gap-1 p-2 bg-card rounded-lg shadow-card">
                <div className={`w-4 h-4 rounded-full ${getTrafficLightColor(light.state)} ${light.state !== 'red' ? 'animate-traffic-pulse' : ''}`} />
                <div className="text-xs font-mono text-muted-foreground">{light.timeRemaining}s</div>
              </div>
            </div>
          );
        })}

        {/* Queue Indicators */}
        {lights.map(light => {
          const queuePositions = {
            north: 'top-16 left-1/2 transform -translate-x-1/2',
            south: 'bottom-16 left-1/2 transform -translate-x-1/2',
            east: 'right-16 top-1/2 transform -translate-y-1/2',
            west: 'left-16 top-1/2 transform -translate-y-1/2'
          };

          return (
            <div key={`queue-${light.id}`} className={`absolute ${queuePositions[light.id as keyof typeof queuePositions]}`}>
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${getQueueIndicator(light.queueLength)}`} />
                <span className="text-xs text-muted-foreground">{light.queueLength}</span>
              </div>
            </div>
          );
        })}

        {/* Moving Cars */}
        {cars.slice(-6).map((car, index) => (
          <div
            key={car.id}
            className={`absolute w-3 h-6 rounded-sm animate-car-move ${
              car.type === 'emergency' 
                ? 'bg-emergency animate-emergency-flash' 
                : car.type === 'bus' 
                  ? 'bg-warning' 
                  : 'bg-primary'
            }`}
            style={{
              top: car.direction.includes('north') || car.direction.includes('south') ? '45%' : '40%',
              left: car.direction.includes('east') || car.direction.includes('west') ? '45%' : '40%',
              animationDelay: `${index * 0.5}s`
            }}
          />
        ))}

        {emergencyActive && (
          <div className="absolute inset-0 bg-emergency/10 animate-emergency-flash pointer-events-none" />
        )}
      </div>

      {/* Traffic Light Status Panel */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {lights.map(light => (
          <Card key={light.id} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{light.direction}</span>
              <div className={`w-3 h-3 rounded-full ${getTrafficLightColor(light.state)}`} />
            </div>
            <div className="text-sm text-muted-foreground">
              <div>Time: {light.timeRemaining}s</div>
              <div>Queue: {light.queueLength} vehicles</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TrafficIntersection;