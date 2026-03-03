"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_FLOORS } from "@/lib/mock-data";
import { Plus, Settings, Users, ArrowUpRight, Layers } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function FloorsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dormitory Floors</h1>
            <p className="text-muted-foreground">Configure floor structure and gender rules.</p>
          </div>
          <Button className="shadow-md bg-primary">
            <Plus className="mr-2 h-4 w-4" />
            Add New Floor
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_FLOORS.map((floor) => {
            // Mock occupancy percentage
            const occupancy = Math.floor(Math.random() * 30) + 70;
            return (
              <Card key={floor.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Layers className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className={cn(
                      "font-semibold",
                      floor.genderAssignment === 'Male' && "text-blue-600 bg-blue-50 border-blue-200",
                      floor.genderAssignment === 'Female' && "text-pink-600 bg-pink-50 border-pink-200",
                      floor.genderAssignment === 'Mixed' && "text-purple-600 bg-purple-50 border-purple-200",
                    )}>
                      {floor.genderAssignment}
                    </Badge>
                  </div>
                  <CardTitle className="pt-4 text-xl">{floor.name}</CardTitle>
                  <CardDescription>Total Capacity: {floor.capacity} students</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Users className="h-3 w-3" /> Occupancy
                      </span>
                      <span className="font-bold">{occupancy}%</span>
                    </div>
                    <Progress value={occupancy} className="h-1.5" />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 pt-4 flex gap-2">
                  <Button variant="ghost" size="sm" className="flex-1 h-8 text-xs font-semibold">
                    <Settings className="mr-1 h-3 w-3" /> Edit
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1 h-8 text-xs font-semibold">
                    <ArrowUpRight className="mr-1 h-3 w-3" /> Rooms
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

import { cn } from "@/lib/utils";