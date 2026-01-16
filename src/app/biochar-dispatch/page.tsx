import { mockBiocharDispatches } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Leaf } from "lucide-react";

export default function BiocharDispatchPage() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case "DELIVERED":
                return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400";
            case "TRANSIT":
                return "bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400";
            default:
                return "";
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold tracking-tight">Biochar Dispatches</h2>
                    <p className="text-muted-foreground">Track outbound biochar from facilities.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" /> Record Dispatch
                </Button>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Vehicle No</TableHead>
                            <TableHead>Facility</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Quantity (t)</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockBiocharDispatches.map((dispatch) => (
                            <TableRow key={dispatch.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-2">
                                        <Leaf className="h-4 w-4 text-emerald-600" />
                                        {dispatch.vehicle_no}
                                    </div>
                                </TableCell>
                                <TableCell>{dispatch.facility_name}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className="font-normal uppercase text-[10px]">
                                        {dispatch.type}
                                    </Badge>
                                </TableCell>
                                <TableCell>{dispatch.quantity}</TableCell>
                                <TableCell>
                                    <Badge className={getStatusColor(dispatch.status)} variant="outline">
                                        {dispatch.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Details</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
