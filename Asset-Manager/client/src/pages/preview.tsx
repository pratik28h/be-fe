import { useState, useMemo } from "react";
import { 
  useReactTable, 
  getCoreRowModel, 
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  SortingState
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  ArrowUpDown, 
  Search, 
  Filter, 
  Download, 
  Save,
  Wand2,
  AlertTriangle,
  CheckCircle2,
  MoreHorizontal
} from "lucide-react";
import { Link } from "wouter";

// Mock Data
const MOCK_DATA = Array.from({ length: 50 }).map((_, i) => ({
  id: i + 1,
  customer_id: `CUST-${1000 + i}`,
  name: ["John Doe", "Jane Smith", "Alice Johnson", "Bob Brown", "Charlie Davis"][i % 5],
  email: `user${i}@example.com`,
  region: ["North", "South", "East", "West"][i % 4],
  sales: Math.floor(Math.random() * 10000),
  status: ["Active", "Inactive", "Pending"][i % 3],
  last_active: new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0],
}));

type Customer = typeof MOCK_DATA[0];

const columnHelper = createColumnHelper<Customer>();

const columns = [
  columnHelper.accessor("id", {
    header: "ID",
    cell: info => info.getValue(),
  }),
  columnHelper.accessor("customer_id", {
    header: "Customer ID",
    cell: info => <span className="font-mono text-xs">{info.getValue()}</span>,
  }),
  columnHelper.accessor("name", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4 h-8"
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  }),
  columnHelper.accessor("email", {
    header: "Email",
  }),
  columnHelper.accessor("region", {
    header: "Region",
    cell: info => <Badge variant="secondary" className="font-normal">{info.getValue()}</Badge>
  }),
  columnHelper.accessor("sales", {
    header: "Sales ($)",
    cell: info => <div className="text-right font-medium">${info.getValue().toLocaleString()}</div>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: info => {
      const status = info.getValue();
      return (
        <div className="flex items-center gap-2">
          <div className={`size-2 rounded-full ${
            status === 'Active' ? 'bg-emerald-500' : 
            status === 'Inactive' ? 'bg-red-500' : 'bg-amber-500'
          }`} />
          {status}
        </div>
      )
    }
  }),
];

export default function PreviewPage() {
  const [data, setData] = useState(MOCK_DATA);
  const [sorting, setSorting] = useState<SortingState>([]);
  
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
  });

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex-1 flex flex-col min-w-0 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-display font-bold tracking-tight">sales_data_q1.csv</h1>
            <p className="text-sm text-muted-foreground">50 rows • 8 columns • 24KB</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 size-4" />
              Export
            </Button>
            <Link href="/chat">
              <Button size="sm">
                <CheckCircle2 className="mr-2 size-4" />
                Approve & Analyze
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 py-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filter data..."
              className="pl-8"
            />
          </div>
          <Button variant="secondary" size="sm">
            <Wand2 className="mr-2 size-4" />
            Auto-Clean
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 size-4" />
            Filter
          </Button>
        </div>

        <div className="rounded-md border flex-1 overflow-auto bg-card">
          <Table>
            <TableHeader className="sticky top-0 bg-secondary/50 backdrop-blur-sm z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>

      <div className="w-80 shrink-0 hidden xl:block space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Data Quality</CardTitle>
            <CardDescription>Automated health check</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between">
               <span className="text-sm font-medium">Score</span>
               <span className="text-xl font-bold text-emerald-600">92%</span>
             </div>
             <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
               <div className="h-full bg-emerald-500 w-[92%]" />
             </div>
             
             <div className="space-y-2 pt-4">
                <div className="flex items-start gap-2 text-sm p-2 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 rounded">
                   <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                   <div>
                     <div className="font-semibold">Missing Values</div>
                     <div className="text-xs opacity-90">3 rows in 'Region' are empty</div>
                   </div>
                   <Button size="icon" variant="ghost" className="h-6 w-6 ml-auto hover:bg-amber-100 dark:hover:bg-amber-900/40">
                      <Wand2 className="size-3" />
                   </Button>
                </div>
                <div className="flex items-start gap-2 text-sm p-2 bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 rounded">
                   <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                   <div>
                     <div className="font-semibold">Type Mismatch</div>
                     <div className="text-xs opacity-90">2 values in 'Sales' are strings</div>
                   </div>
                   <Button size="icon" variant="ghost" className="h-6 w-6 ml-auto hover:bg-blue-100 dark:hover:bg-blue-900/40">
                      <Wand2 className="size-3" />
                   </Button>
                </div>
             </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Column Stats</CardTitle>
            <CardDescription>Distribution for 'Sales'</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1 border-b">
                   <span className="text-muted-foreground">Mean</span>
                   <span className="font-mono">$5,240</span>
                </div>
                <div className="flex justify-between py-1 border-b">
                   <span className="text-muted-foreground">Median</span>
                   <span className="font-mono">$4,890</span>
                </div>
                <div className="flex justify-between py-1 border-b">
                   <span className="text-muted-foreground">Min</span>
                   <span className="font-mono">$120</span>
                </div>
                <div className="flex justify-between py-1">
                   <span className="text-muted-foreground">Max</span>
                   <span className="font-mono">$9,980</span>
                </div>
             </div>
             <div className="h-32 mt-4 flex items-end justify-between gap-1">
                {[40, 65, 32, 78, 45, 90, 55, 30].map((h, i) => (
                   <div key={i} style={{ height: `${h}%` }} className="w-full bg-primary/20 hover:bg-primary/40 rounded-t transition-colors cursor-pointer" />
                ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
