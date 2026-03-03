"use client"

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Loader2, Info } from "lucide-react";
import { aiRoomFloorAssignment, AiRoomFloorAssignmentOutput } from "@/ai/flows/ai-room-floor-assignment";
import { MOCK_FLOORS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function AIAssignmentPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiRoomFloorAssignmentOutput | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    gender: "Male" as "Male" | "Female",
  });

  const handleSuggest = async () => {
    setLoading(true);
    try {
      // Transforming mock data into format required by the GenAI flow
      const dormitoryConfig = MOCK_FLOORS.map(f => ({
        floorNumber: f.id,
        genderAssignment: f.genderAssignment as any,
        rooms: [
          { roomNumber: `${f.id}01`, capacity: 4, currentOccupancy: 2 },
          { roomNumber: `${f.id}02`, capacity: 4, currentOccupancy: 4 }, // Full
          { roomNumber: `${f.id}03`, capacity: 4, currentOccupancy: 1 },
        ]
      }));

      const response = await aiRoomFloorAssignment({
        newStudentGender: formData.gender,
        dormitoryConfig
      });
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Room Suggestion</h1>
          <p className="text-muted-foreground">Intelligent placement for new students based on occupancy and rules.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>New Student Details</CardTitle>
              <CardDescription>Enter basic info to get a recommendation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Michael Chen" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select 
                  value={formData.gender} 
                  onValueChange={(val: any) => setFormData({...formData, gender: val})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                className="w-full bg-accent hover:bg-accent/90 shadow-md" 
                onClick={handleSuggest}
                disabled={loading || !formData.name}
              >
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Get AI Recommendation
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-primary/5 relative overflow-hidden">
            {/* Background design element */}
            <div className="absolute -right-8 -bottom-8 text-primary/10">
              <Sparkles size={160} />
            </div>
            
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Recommendation Result
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="h-48 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed rounded-xl border-primary/20">
                  <div className="rounded-full bg-primary/10 p-3 mb-3">
                    <Info className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your recommendation will appear here after analysis.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  {result.suggestedFloorNumber ? (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <p className="text-xs text-muted-foreground uppercase font-semibold">Floor</p>
                          <p className="text-2xl font-bold text-primary">{result.suggestedFloorNumber}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <p className="text-xs text-muted-foreground uppercase font-semibold">Room</p>
                          <p className="text-2xl font-bold text-accent">{result.suggestedRoomNumber}</p>
                        </div>
                      </div>
                      <div className="bg-white/80 p-4 rounded-lg border border-primary/10">
                        <p className="text-sm font-semibold mb-2 flex items-center gap-1">
                          <Info className="h-3 w-3" /> AI Reasoning
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {result.reasoning}
                        </p>
                      </div>
                      <Button className="w-full" variant="outline">
                        Confirm Assignment
                      </Button>
                    </>
                  ) : (
                    <div className="p-4 bg-destructive/10 text-destructive rounded-lg border border-destructive/20 text-sm">
                      <p className="font-bold mb-1">No Optimal Room Found</p>
                      <p>{result.reasoning}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}