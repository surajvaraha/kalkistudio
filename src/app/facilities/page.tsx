import { mockFacilities } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Factory } from "lucide-react";

export default function FacilitiesPage() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case "ACTIVE":
                return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400";
            case "PENDING_APPROVAL":
                return "bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-400";
            case "INACTIVE":
                return "bg-rose-100 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400";
            default:
                return "";
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold tracking-tight">Production Facilities</h2>
                    <p className="text-muted-foreground">Monitor and manage biochar production units.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" /> Add Facility
                </Button>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Facility Name</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Biomass</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockFacilities.map((facility) => (
                            <TableRow key={facility.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-2">
                                        <Factory className="h-4 w-4 text-muted-foreground" />
                                        {facility.name}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {facility.district}, {facility.state}
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className="font-normal uppercase text-[10px]">
                                        {facility.type}
                                    </Badge>
                                </TableCell>
                                <TableCell>{facility.biomass_name}</TableCell>
                                <TableCell>
                                    <Badge className={getStatusColor(facility.status)} variant="outline">
                                        {facility.status.replace("_", " ")}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Manage</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
