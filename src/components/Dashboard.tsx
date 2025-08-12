import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, AlertTriangle, CheckCircle, TrendingUp, RefreshCw, Activity } from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalScans: 15243,
    safeItems: 12891,
    suspiciousItems: 1876,
    dangerousItems: 476,
    todayScans: 234
  });
  
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalScans: prev.totalScans + Math.floor(Math.random() * 5) + 1,
        todayScans: prev.todayScans + Math.floor(Math.random() * 3) + 1,
        safeItems: prev.safeItems + Math.floor(Math.random() * 4) + 1
      }));
      setLastUpdate(new Date());
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const refreshData = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setStats(prev => ({
      totalScans: prev.totalScans + Math.floor(Math.random() * 20) + 5,
      safeItems: prev.safeItems + Math.floor(Math.random() * 15) + 3,
      suspiciousItems: prev.suspiciousItems + Math.floor(Math.random() * 3),
      dangerousItems: prev.dangerousItems + Math.floor(Math.random() * 2),
      todayScans: prev.todayScans + Math.floor(Math.random() * 10) + 2
    }));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  const [recentScans, setRecentScans] = useState([
    { url: "google.com", status: "safe", time: "2 minutes ago" },
    { url: "suspicious-link.xyz", status: "warning", time: "5 minutes ago" },
    { url: "phishing-site.com", status: "danger", time: "12 minutes ago" },
    { url: "github.com", status: "safe", time: "18 minutes ago" },
    { url: "fake-bank.net", status: "danger", time: "25 minutes ago" }
  ]);

  // Simulate new scans appearing
  useEffect(() => {
    const interval = setInterval(() => {
      const newScan = {
        url: `scan-${Date.now()}.com`,
        status: ['safe', 'warning', 'danger'][Math.floor(Math.random() * 3)],
        time: 'Just now'
      };
      setRecentScans(prev => [newScan, ...prev.slice(0, 4)]);
    }, 15000); // New scan every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (status: string) => {
    const variants = {
      safe: "bg-safe text-safe-foreground",
      warning: "bg-warning text-warning-foreground", 
      danger: "bg-danger text-danger-foreground"
    };
    
    const icons = {
      safe: <CheckCircle className="h-3 w-3" />,
      warning: <AlertTriangle className="h-3 w-3" />,
      danger: <Shield className="h-3 w-3" />
    };

    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {icons[status as keyof typeof icons]}
        {status === 'safe' ? 'Safe' : status === 'warning' ? 'Suspicious' : 'Dangerous'}
      </Badge>
    );
  };

  return (
    <section id="dashboard" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <h2 className="text-4xl font-bold text-foreground">Security Dashboard</h2>
            <Activity className="h-6 w-6 text-primary animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Real-time statistics and insights from our global security scanning network.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={refreshData}
              disabled={isRefreshing}
              className="h-8"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary group-hover:scale-105 transition-transform">{stats.totalScans.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.todayScans} today
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-safe/5 to-safe/10 border-safe/20 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safe Items</CardTitle>
              <CheckCircle className="h-4 w-4 text-safe group-hover:scale-110 transition-transform" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-safe group-hover:scale-105 transition-transform">{stats.safeItems.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((stats.safeItems / stats.totalScans) * 100)}% of total
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Suspicious</CardTitle>
              <AlertTriangle className="h-4 w-4 text-warning group-hover:scale-110 transition-transform" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning group-hover:scale-105 transition-transform">{stats.suspiciousItems.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((stats.suspiciousItems / stats.totalScans) * 100)}% of total
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-danger/5 to-danger/10 border-danger/20 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Dangerous</CardTitle>
              <Shield className="h-4 w-4 text-danger group-hover:scale-110 transition-transform" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-danger group-hover:scale-105 transition-transform">{stats.dangerousItems.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((stats.dangerousItems / stats.totalScans) * 100)}% of total
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Scans</CardTitle>
              <CardDescription>Latest security checks from our network</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentScans.map((scan, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{scan.url}</div>
                      <div className="text-sm text-muted-foreground">{scan.time}</div>
                    </div>
                    <div className="ml-4">
                      {getStatusBadge(scan.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Threat Intelligence</CardTitle>
              <CardDescription>Latest security insights and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-danger/10 border border-danger/20">
                  <div className="font-medium text-danger">Active Phishing Campaign</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    New banking phishing emails detected. Exercise extra caution with financial communications.
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                  <div className="font-medium text-warning">QR Code Scams Rising</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    45% increase in malicious QR codes targeting mobile users this month.
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-safe/10 border border-safe/20">
                  <div className="font-medium text-safe">Security Update</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Enhanced detection algorithms deployed. Detection accuracy improved by 12%.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;