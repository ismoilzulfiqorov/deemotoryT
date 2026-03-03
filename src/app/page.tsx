"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, CheckSquare, Layers, TrendingUp } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from 'recharts';

const statsData = [
  { name: 'Du', kelgan: 145, kelmagan: 12 },
  { name: 'Se', kelgan: 148, kelmagan: 9 },
  { name: 'Ch', kelgan: 142, kelmagan: 15 },
  { name: 'Pa', kelgan: 150, kelmagan: 7 },
  { name: 'Ju', kelgan: 135, kelmagan: 22 },
  { name: 'Sha', kelgan: 120, kelmagan: 37 },
  { name: 'Yak', kelgan: 110, kelmagan: 47 },
];

const floorStats = [
  { name: '1-qavat', count: 38, capacity: 40 },
  { name: '2-qavat', count: 35, capacity: 40 },
  { name: '3-qavat', count: 32, capacity: 35 },
  { name: '4-qavat', count: 34, capacity: 35 },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Umumiy ko'rinish</h1>
          <p className="text-muted-foreground">Xush kelibsiz, Admin. Bugungi holat bilan tanishing.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami talabalar</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">157</div>
              <p className="text-xs text-muted-foreground">O'tgan haftadan +2 ta ko'p</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bugun kelganlar</CardTitle>
              <CheckSquare className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">142</div>
              <p className="text-xs text-muted-foreground">90.4% davomat ko'rsatkichi</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami qavatlar</CardTitle>
              <Layers className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">2 erkak, 2 ayol qavati</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bandlik</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground">Bo'sh joylar kam</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Haftalik davomat tendensiyasi</CardTitle>
              <CardDescription>Kelgan va kelmagan talabalar soni.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={statsData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="kelgan" name="Kelgan" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="kelmagan" name="Kelmagan" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Qavatlar bo'yicha bandlik</CardTitle>
              <CardDescription>Talabalar soni va umumiy sig'im.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {floorStats.map((floor) => (
                  <div key={floor.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{floor.name}</span>
                      <span className="text-muted-foreground">{floor.count} / {floor.capacity}</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-500" 
                        style={{ width: `${(floor.count / floor.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
