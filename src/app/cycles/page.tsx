import { mockCycles } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, CheckCircle2, Clock } from "lucide-react";

export default function CyclesPage() {
    const getStatusIcon = (status: string) => {
        switch (status) {
            case "COMPLETED":
                return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
            case "INCOMPLETE":
                return <Clock className="h-4 w-4 text-rose-600" />;
            default:
                return <Play className="h-4 w-4 text-amber-600" />;
        }
    };

    const getStatusColor = (status: string) => {
        if (status === "COMPLETED") return "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400";
        if (status === "INCOMPLETE") return "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400";
        return "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold tracking-tight">Production Cycles</h2>
                    <p className="text-muted-foreground">Monitor real-time kiln production cycles.</p>
                </div>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Cycle ID</TableHead>
                            <TableHead>Facility</TableHead>
                            <TableHead>Start Time</TableHead>
                            <TableHead>End Time</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockCycles.map((cycle) => (
                            <TableRow key={cycle.id}>
                                <TableCell className="font-medium">#{cycle.id}</TableCell>
                                <TableCell>{cycle.facility_name}</TableCell>
                                <TableCell>
                                    {new Date(cycle.start_time * 1000).toLocaleString()}
                                </TableCell>
                                <TableCell>
                                    {cycle.end_time ? new Date(cycle.end_time * 1000).toLocaleString() : "-"}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        {getStatusIcon(cycle.progress_status)}
                                        <Badge className={getStatusColor(cycle.progress_status)} variant="outline">
                                            {cycle.progress_status.replace("_", " ")}
                                        </Badge>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Monitor</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
