"use client"

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_STUDENTS } from "@/lib/mock-data";
import { Plus, Search, FileDown, MoreVertical, Edit, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = MOCK_STUDENTS.filter(s => 
    s.fio.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.phone.includes(searchQuery) ||
    s.roomNumber.includes(searchQuery)
  );

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "F.I.SH,Telefon,Qavat,Xona,Jinsi,Holati\n"
      + filteredStudents.map(s => `${s.fio},${s.phone},${s.floorId},${s.roomNumber},${s.gender},${s.status}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "talabalar_ruyxati.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Talabalar</h1>
            <p className="text-muted-foreground">Talaba ma'lumotlarini boshqarish va kuzatish.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleExport} className="shadow-sm">
              <FileDown className="mr-2 h-4 w-4" />
              Excelga yuklash
            </Button>
            <Button className="shadow-md bg-primary">
              <Plus className="mr-2 h-4 w-4" />
              Talaba qo'shish
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-3 border-b bg-white/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>Ma'lumotlar bazasi</CardTitle>
                <CardDescription>Barcha talabalar haqida ma'lumotlarni ko'rish va tahrirlash.</CardDescription>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  placeholder="Talabalarni qidirish..." 
                  className="pl-9 h-10 border-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="pl-6 font-semibold">F.I.SH</TableHead>
                  <TableHead className="font-semibold">Telefon</TableHead>
                  <TableHead className="font-semibold">Qavat / Xona</TableHead>
                  <TableHead className="font-semibold">Jinsi</TableHead>
                  <TableHead className="font-semibold">Holati</TableHead>
                  <TableHead className="text-right pr-6"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id} className="group hover:bg-muted/20 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="font-medium">{student.fio}</div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{student.phone}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="font-normal">{student.floorId}-qavat</Badge>
                        <span className="text-sm font-medium">{student.roomNumber}-xona</span>
                      </div>
                    </TableCell>
                    <TableCell>{student.gender}</TableCell>
                    <TableCell>
                      <Badge variant={student.status === 'faol' ? 'default' : 'outline'} className={student.status === 'faol' ? "bg-green-500 hover:bg-green-600" : ""}>
                        {student.status === 'faol' ? 'Faol' : 'Ketgan'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-32">
                          <DropdownMenuItem className="cursor-pointer">
                            <Edit className="mr-2 h-4 w-4" /> Tahrirlash
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> O'chirish
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredStudents.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">Qidiruv bo'yicha talabalar topilmadi.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
