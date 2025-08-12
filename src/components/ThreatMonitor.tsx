import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, Activity, Eye, EyeOff } from "lucide-react";

interface ThreatAlert {
  id: string;
  type: 'phishing' | 'malware' | 'suspicious';
  title: string;
  description: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  location: string;
}

const ThreatMonitor = () => {
  const [threats, setThreats] = useState<ThreatAlert[]>([
    {
      id: '1',
      type: 'phishing',
      title: 'Banking Phishing Campaign',
      description: 'New phishing emails targeting major banks detected',
      timestamp: new Date(Date.now() - 300000),
      severity: 'high',
      location: 'Global'
    },
    {
      id: '2',
      type: 'malware',
      title: 'Malicious QR Codes',
      description: 'QR codes redirecting to malware sites found',
      timestamp: new Date(Date.now() - 600000),
      severity: 'medium',
      location: 'North America'
    }
  ]);

  const [isMonitoring, setIsMonitoring] = useState(true);
  const [newThreatCount, setNewThreatCount] = useState(0);

  // Simulate real-time threat detection
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const threatTypes = ['phishing', 'malware', 'suspicious'] as const;
      const severities = ['low', 'medium', 'high'] as const;
      const locations = ['Global', 'North America', 'Europe', 'Asia Pacific'];
      const titles = [
        'Cryptocurrency Scam Detected',
        'Fake Shopping Site Alert',
        'Social Media Phishing',
        'Email Spoofing Campaign',
        'Suspicious Link Activity'
      ];

      const newThreat: ThreatAlert = {
        id: Date.now().toString(),
        type: threatTypes[Math.floor(Math.random() * threatTypes.length)],
        title: titles[Math.floor(Math.random() * titles.length)],
        description: 'New security threat detected by our monitoring system',
        timestamp: new Date(),
        severity: severities[Math.floor(Math.random() * severities.length)],
        location: locations[Math.floor(Math.random() * locations.length)]
      };

      setThreats(prev => [newThreat, ...prev.slice(0, 9)]);
      setNewThreatCount(prev => prev + 1);
    }, 20000); // New threat every 20 seconds

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-danger text-danger-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-safe text-safe-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'phishing': return '🎣';
      case 'malware': return '🦠';
      case 'suspicious': return '⚠️';
      default: return '🔍';
    }
  };

  const clearNewThreats = () => {
    setNewThreatCount(0);
  };

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className={`h-6 w-6 ${isMonitoring ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
                <CardTitle>Live Threat Monitor</CardTitle>
                {newThreatCount > 0 && (
                  <Badge variant="destructive" className="animate-pulse">
                    {newThreatCount} new
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsMonitoring(!isMonitoring)}
                  className="flex items-center gap-2"
                >
                  {isMonitoring ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  {isMonitoring ? 'Monitoring' : 'Paused'}
                </Button>
                {newThreatCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearNewThreats}
                  >
                    Clear
                  </Button>
                )}
              </div>
            </div>
            <CardDescription>
              Real-time security threats detected across our global network
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {threats.map((threat, index) => (
                <div
                  key={threat.id}
                  className={`p-4 rounded-lg border transition-all duration-300 hover:shadow-md cursor-pointer ${
                    index < newThreatCount ? 'bg-primary/5 border-primary/20 animate-fade-in' : 'bg-card'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="text-2xl">{getTypeIcon(threat.type)}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-sm">{threat.title}</h4>
                          <Badge className={getSeverityColor(threat.severity)}>
                            {threat.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {threat.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{threat.location}</span>
                          <span>{threat.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Shield className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ThreatMonitor;