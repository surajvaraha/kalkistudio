import { mockSites } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function SitesPage() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case "ACCEPTED":
                return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400";
            case "PENDING":
                return "bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-400";
            case "REJECTED":
                return "bg-rose-100 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400";
            case "COMPLETED":
                return "bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400";
            default:
                return "";
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold tracking-tight">Production Sites</h2>
                    <p className="text-muted-foreground">Manage and track biomass collection sites.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" /> Add Site
                </Button>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Site Name</TableHead>
                            <TableHead>Biomass Type</TableHead>
                            <TableHead>Start Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockSites.map((site) => (
                            <TableRow key={site.id}>
                                <TableCell className="font-medium">{site.name}</TableCell>
                                <TableCell>{site.biomass_name}</TableCell>
                                <TableCell>
                                    {new Date(site.excavation_start_date * 1000).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                    <Badge className={getStatusColor(site.status)} variant="outline">
                                        {site.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View</Button>
                                    <Button variant="ghost" size="sm" className="text-rose-600">Edit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
