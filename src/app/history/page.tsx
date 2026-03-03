"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const trendData = [
  { date: '2024-01-01', rate: 92 },
  { date: '2024-01-02', rate: 94 },
  { date: '2024-01-03', rate: 91 },
  { date: '2024-01-04', rate: 95 },
  { date: '2024-01-05', rate: 88 },
  { date: '2024-01-06', rate: 82 },
  { date: '2024-01-07', rate: 75 },
  { date: '2024-01-08', rate: 93 },
  { date: '2024-01-09', rate: 96 },
  { date: '2024-01-10', rate: 94 },
];

const historyLogs = [
  { date: '2024-03-20', present: 145, absentNoReason: 5, absentApp: 7 },
  { date: '2024-03-19', present: 142, absentNoReason: 8, absentApp: 7 },
  { date: '2024-03-18', present: 148, absentNoReason: 2, absentApp: 7 },
  { date: '2024-03-17', present: 110, absentNoReason: 35, absentApp: 12 },
  { date: '2024-03-16', present: 120, absentNoReason: 25, absentApp: 12 },
];

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance History</h1>
          <p className="text-muted-foreground">Comprehensive statistics and historical tracking.</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/50 p-1 border shadow-sm">
            <TabsTrigger value="overview">Overview Trends</TabsTrigger>
            <TabsTrigger value="daily">Daily Logs</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <div className="grid gap-6">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>Attendance Rate over Time</CardTitle>
                  <CardDescription>Percentage of students present during the last 10 days.</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="date" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#888', fontSize: 11}}
                        tickFormatter={(val) => format(new Date(val), 'MMM d')}
                      />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 11}} />
                      <Tooltip />
                      <Area type="monotone" dataKey="rate" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRate)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="daily">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="pl-6">Date</TableHead>
                      <TableHead>Present</TableHead>
                      <TableHead>Absent (No Reason)</TableHead>
                      <TableHead>Absent (Application)</TableHead>
                      <TableHead className="text-right pr-6">Daily Rate</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historyLogs.map((log) => {
                      const total = log.present + log.absentNoReason + log.absentApp;
                      const rate = Math.round((log.present / total) * 100);
                      return (
                        <TableRow key={log.date} className="hover:bg-muted/20">
                          <TableCell className="pl-6 font-medium">{format(new Date(log.date), 'MMMM d, yyyy')}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">{log.present}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-100">{log.absentNoReason}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">{log.absentApp}</Badge>
                          </TableCell>
                          <TableCell className="text-right pr-6 font-bold text-primary">{rate}%</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}