import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ModuleRoadmapViewProps {
  title: string;
  description: string;
  phase: number;
  capabilities: string[];
}

export function ModuleRoadmapView({
  title,
  description,
  phase,
  capabilities,
}: ModuleRoadmapViewProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        badge={<Badge variant="info">Scheduled · Phase {phase}</Badge>}
        actions={
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Module Scope</CardTitle>
            <CardDescription>
              Planned database-backed workflows for this module
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-slate-700">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Implementation Status</CardTitle>
            <CardDescription>Phase-by-phase delivery status</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Layers className="h-4 w-4" />}
              title={`Phase ${phase} Module Workspace`}
              description="Phase 1 establishes the navigation shell and design system. Database models, server actions, and workflows for this module are implemented in its scheduled phase."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
