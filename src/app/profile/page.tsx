"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Shield, Key } from "lucide-react";
import { MOCK_ADMIN } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your information has been saved successfully.",
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Profile</h1>
          <p className="text-muted-foreground">Manage your personal settings and account security.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1 border-none shadow-sm h-fit">
            <CardHeader className="text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <User size={48} />
              </div>
              <CardTitle>{MOCK_ADMIN.fio}</CardTitle>
              <CardDescription>{MOCK_ADMIN.role}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                <Mail className="h-4 w-4" />
                {MOCK_ADMIN.email}
              </div>
              <div className="pt-4 border-t">
                <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10">
                  Logout Securely
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-2 space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" /> Personal Information
                </CardTitle>
                <CardDescription>Update your public profile details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fio">Full Name</Label>
                    <Input id="fio" defaultValue={MOCK_ADMIN.fio} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" defaultValue={MOCK_ADMIN.email} disabled />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Admin Role</Label>
                  <div className="flex items-center gap-2 text-sm font-semibold bg-primary/5 p-2 rounded-lg border border-primary/10">
                    <Shield className="h-4 w-4 text-primary" />
                    {MOCK_ADMIN.role}
                  </div>
                </div>
                <Button onClick={handleSave} className="bg-primary shadow-sm">Save Changes</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-accent" /> Security
                </CardTitle>
                <CardDescription>Change your password to keep your account safe.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current">Current Password</Label>
                  <Input id="current" type="password" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="new">New Password</Label>
                    <Input id="new" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm">Confirm New Password</Label>
                    <Input id="confirm" type="password" />
                  </div>
                </div>
                <Button variant="outline" className="shadow-sm">Update Password</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}