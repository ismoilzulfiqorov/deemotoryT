"use client"

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_STUDENTS } from "@/lib/mock-data";
import { AttendanceStatus } from "@/lib/types";
import { Calendar as CalendarIcon, Save } from "lucide-react";
import { format } from "date-fns";
import { uz } from "date-fns/locale";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(
    Object.fromEntries(MOCK_STUDENTS.map(s => [s.id, 'Kelgan']))
  );

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = () => {
    toast({
      title: "Davomat saqlandi",
      description: `${format(new Date(), 'PPP', { locale: uz })} sanasi uchun davomat muvaffaqiyatli qayd etildi.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Kunlik davomat</h1>
            <p className="text-muted-foreground">Barcha talabalar uchun bugungi davomatni belgilang.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm text-sm font-medium border">
              <CalendarIcon className="h-4 w-4 text-primary" />
              {format(new Date(), 'd-MMMM, yyyy', { locale: uz })}
            </div>
            <Button onClick={handleSave} className="shadow-sm">
              <Save className="mr-2 h-4 w-4" />
              Davomatni saqlash
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Talabalar ro'yxati</CardTitle>
            <CardDescription>Davomatni belgilash uchun tugmalardan foydalaning.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Talaba F.I.SH</TableHead>
                  <TableHead>Qavat / Xona</TableHead>
                  <TableHead>Joriy holat</TableHead>
                  <TableHead className="text-right pr-6">Amal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_STUDENTS.map((student) => (
                  <TableRow key={student.id} className="group transition-colors">
                    <TableCell className="pl-6 py-4 font-medium">{student.fio}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {student.floorId}-qavat • {student.roomNumber}-xona
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "transition-all duration-200",
                          attendance[student.id] === 'Kelgan' && "bg-green-50 text-green-700 border-green-200",
                          attendance[student.id] === 'Sababsiz kelmagan' && "bg-red-50 text-red-700 border-red-200",
                          attendance[student.id] === 'Ariza bilan kelmagan' && "bg-blue-50 text-blue-700 border-blue-200",
                        )}
                      >
                        {attendance[student.id]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <Button 
                          size="sm" 
                          variant={attendance[student.id] === 'Kelgan' ? 'default' : 'outline'}
                          onClick={() => handleStatusChange(student.id, 'Kelgan')}
                          title="Kelgan"
                          className="h-8 px-3"
                        >
                          K
                        </Button>
                        <Button 
                          size="sm" 
                          variant={attendance[student.id] === 'Sababsiz kelmagan' ? 'destructive' : 'outline'}
                          onClick={() => handleStatusChange(student.id, 'Sababsiz kelmagan')}
                          title="Sababsiz kelmagan"
                          className="h-8 px-3"
                        >
                          SK
                        </Button>
                        <Button 
                          size="sm" 
                          variant={attendance[student.id] === 'Ariza bilan kelmagan' ? 'secondary' : 'outline'}
                          onClick={() => handleStatusChange(student.id, 'Ariza bilan kelmagan')}
                          title="Ariza bilan kelmagan"
                          className="h-8 px-3"
                        >
                          AK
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
