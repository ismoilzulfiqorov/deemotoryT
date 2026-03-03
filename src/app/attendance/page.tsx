"use client"

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_STUDENTS, MOCK_FLOORS } from "@/lib/mock-data";
import { AttendanceStatus } from "@/lib/types";
import { Calendar as CalendarIcon, Save } from "lucide-react";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(
    Object.fromEntries(MOCK_STUDENTS.map(s => [s.id, 'Present']))
  );

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = () => {
    toast({
      title: "Attendance Saved",
      description: `Attendance for ${format(new Date(), 'PPP')} has been recorded successfully.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Daily Attendance</h1>
            <p className="text-muted-foreground">Mark attendance for all students for today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm text-sm font-medium border">
              <CalendarIcon className="h-4 w-4 text-primary" />
              {format(new Date(), 'MMMM d, yyyy')}
            </div>
            <Button onClick={handleSave} className="shadow-sm">
              <Save className="mr-2 h-4 w-4" />
              Save Attendance
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Students List</CardTitle>
            <CardDescription>Click on a status to mark attendance for each student.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Student Name</TableHead>
                  <TableHead>Floor / Room</TableHead>
                  <TableHead>Current Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_STUDENTS.map((student) => (
                  <TableRow key={student.id} className="group transition-colors">
                    <TableCell className="pl-6 py-4 font-medium">{student.fio}</TableCell>
                    <TableCell className="text-muted-foreground">
                      Floor {student.floorId} • Room {student.roomNumber}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "transition-all duration-200",
                          attendance[student.id] === 'Present' && "bg-green-50 text-green-700 border-green-200",
                          attendance[student.id] === 'Absent without reason' && "bg-red-50 text-red-700 border-red-200",
                          attendance[student.id] === 'Absent with application' && "bg-blue-50 text-blue-700 border-blue-200",
                        )}
                      >
                        {attendance[student.id]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <Button 
                          size="sm" 
                          variant={attendance[student.id] === 'Present' ? 'default' : 'outline'}
                          onClick={() => handleStatusChange(student.id, 'Present')}
                          className="h-8 px-3"
                        >
                          P
                        </Button>
                        <Button 
                          size="sm" 
                          variant={attendance[student.id] === 'Absent without reason' ? 'destructive' : 'outline'}
                          onClick={() => handleStatusChange(student.id, 'Absent without reason')}
                          className="h-8 px-3"
                        >
                          AW
                        </Button>
                        <Button 
                          size="sm" 
                          variant={attendance[student.id] === 'Absent with application' ? 'secondary' : 'outline'}
                          onClick={() => handleStatusChange(student.id, 'Absent with application')}
                          className="h-8 px-3"
                        >
                          AA
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

import { cn } from "@/lib/utils";