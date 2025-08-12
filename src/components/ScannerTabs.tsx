import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Link, Mail, QrCode, Upload, Scan } from "lucide-react";

interface ScanResult {
  status: 'safe' | 'warning' | 'danger';
  title: string;
  description: string;
  details: string[];
}

const ScannerTabs = () => {
  const [urlInput, setUrlInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  const simulateScan = async (type: string, input: string) => {
    setIsScanning(true);
    setScanResult(null);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock scan results
    const results: ScanResult[] = [
      {
        status: 'safe',
        title: 'Safe to Visit',
        description: 'This link appears to be legitimate and safe.',
        details: ['Verified SSL certificate', 'Domain registered 5+ years ago', 'No malware detected']
      },
      {
        status: 'warning',
        title: 'Potentially Suspicious',
        description: 'Exercise caution when visiting this link.',
        details: ['Recently registered domain', 'Mixed content detected', 'Similar to known phishing sites']
      },
      {
        status: 'danger',
        title: 'Dangerous - Do Not Visit',
        description: 'This link is identified as malicious.',
        details: ['Flagged by Google Safe Browsing', 'Contains malware', 'Active phishing campaign']
      }
    ];
    
    const randomResult = results[Math.floor(Math.random() * results.length)];
    setScanResult(randomResult);
    setIsScanning(false);
  };

  const renderScanResult = () => {
    if (!scanResult) return null;
    
    const statusColors = {
      safe: 'border-safe bg-safe-light',
      warning: 'border-warning bg-warning-light',
      danger: 'border-danger bg-danger-light'
    };

    const statusIcons = {
      safe: '✅',
      warning: '⚠️',
      danger: '❌'
    };

    return (
      <Card className={`mt-6 border-2 ${statusColors[scanResult.status]}`}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">{statusIcons[scanResult.status]}</span>
            {scanResult.title}
          </CardTitle>
          <CardDescription className="text-lg">
            {scanResult.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <h4 className="font-semibold">Analysis Details:</h4>
            <ul className="space-y-1">
              {scanResult.details.map((detail, index) => (
                <li key={index} className="text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-current rounded-full"></span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section id="scanner" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Security Scanner</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your scanning method and let us verify the safety of your links, emails, and QR codes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="url" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 h-14">
              <TabsTrigger value="url" className="flex items-center gap-2 text-base">
                <Link className="h-5 w-5" />
                URL Scanner
              </TabsTrigger>
              <TabsTrigger value="email" className="flex items-center gap-2 text-base">
                <Mail className="h-5 w-5" />
                Email Scanner
              </TabsTrigger>
              <TabsTrigger value="qr" className="flex items-center gap-2 text-base">
                <QrCode className="h-5 w-5" />
                QR Scanner
              </TabsTrigger>
            </TabsList>

            <TabsContent value="url">
              <Card>
                <CardHeader>
                  <CardTitle>URL Security Check</CardTitle>
                  <CardDescription>
                    Paste any URL or link to check if it's safe to visit
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="url-input">Enter URL</Label>
                    <div className="flex gap-2">
                      <Input
                        id="url-input"
                        placeholder="https://example.com"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        className="flex-1"
                      />
                      <Button 
                        variant="scan" 
                        onClick={() => simulateScan('url', urlInput)}
                        disabled={!urlInput || isScanning}
                      >
                        {isScanning ? (
                          <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                        ) : (
                          <Scan className="h-4 w-4" />
                        )}
                        {isScanning ? 'Scanning...' : 'Scan URL'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="email">
              <Card>
                <CardHeader>
                  <CardTitle>Email Security Analysis</CardTitle>
                  <CardDescription>
                    Paste email content or upload an email file to check for phishing attempts
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-input">Email Content</Label>
                    <Textarea
                      id="email-input"
                      placeholder="Paste your email content here..."
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      rows={6}
                      className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <Button 
                      variant="outline" 
                      className="flex items-center gap-2 hover:bg-accent transition-colors"
                      onClick={() => {
                        // Simulate file upload
                        const sampleEmail = "Subject: Urgent Account Verification\n\nDear Customer,\n\nYour account requires immediate verification. Click here to verify: https://secure-bank-verify.com\n\nThank you,\nSecurity Team";
                        setEmailInput(sampleEmail);
                      }}
                    >
                      <Upload className="h-4 w-4" />
                      Upload Sample Email
                    </Button>
                    <Button 
                      variant="scan"
                      onClick={() => simulateScan('email', emailInput)}
                      disabled={!emailInput || isScanning}
                      className="scan-button"
                    >
                      {isScanning ? (
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                      ) : (
                        <Scan className="h-4 w-4" />
                      )}
                      {isScanning ? 'Analyzing...' : 'Analyze Email'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="qr">
              <Card>
                <CardHeader>
                  <CardTitle>QR Code Scanner</CardTitle>
                  <CardDescription>
                    Use your camera to scan QR codes and verify their safety
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center hover:border-primary/50 transition-colors group">
                    <div className="text-center space-y-2">
                      <QrCode className="h-16 w-16 text-muted-foreground mx-auto group-hover:text-primary transition-colors" />
                      <p className="text-muted-foreground">Camera access requires HTTPS or localhost</p>
                      <div className="flex gap-2">
                        <Button 
                          variant="scan"
                          className="scan-button"
                          onClick={() => {
                            alert('Camera access requires HTTPS. Testing with sample malicious QR...');
                            const sampleQR = "https://malicious-qr-site.com/steal-data";
                            simulateScan('qr', sampleQR);
                          }}
                        >
                          Enable Camera
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            const safeQR = "https://github.com/user/repo";
                            simulateScan('qr', safeQR);
                          }}
                        >
                          Test Safe QR
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {renderScanResult()}
        </div>
      </div>
    </section>
  );
};

export default ScannerTabs;