import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Building2, 
  Users, 
  FileText, 
  CheckCircle,
  Search,
  Plus,
  Edit,
  Eye
} from "lucide-react";

const departments = [
  {
    id: "DEPT001",
    name: "Public Works",
    head: "John Smith",
    workers: 12,
    activeComplaints: 45,
    completedThisMonth: 89,
    categories: ["Potholes", "Road Maintenance", "Sidewalks"],
    status: "Active",
    contact: "+1-555-0101"
  },
  {
    id: "DEPT002", 
    name: "Sanitation",
    head: "Sarah Johnson",
    workers: 18,
    activeComplaints: 32,
    completedThisMonth: 156,
    categories: ["Garbage Collection", "Street Cleaning", "Waste Management"],
    status: "Active",
    contact: "+1-555-0102"
  },
  {
    id: "DEPT003",
    name: "Water & Sewage",
    head: "Mike Davis",
    workers: 8,
    activeComplaints: 23,
    completedThisMonth: 67,
    categories: ["Water Leaks", "Sewage Issues", "Drainage"],
    status: "Active",
    contact: "+1-555-0103"
  },
  {
    id: "DEPT004",
    name: "Electrical Services",
    head: "Lisa Wong",
    workers: 6,
    activeComplaints: 19,
    completedThisMonth: 43,
    categories: ["Street Lighting", "Traffic Signals", "Power Issues"],
    status: "Active",
    contact: "+1-555-0104"
  },
  {
    id: "DEPT005",
    name: "Parks & Recreation",
    head: "Robert Brown",
    workers: 10,
    activeComplaints: 8,
    completedThisMonth: 25,
    categories: ["Park Maintenance", "Playgrounds", "Green Spaces"],
    status: "Active",
    contact: "+1-555-0105"
  }
];

export default function Departments() {
  const totalWorkers = departments.reduce((sum, dept) => sum + dept.workers, 0);
  const totalActive = departments.reduce((sum, dept) => sum + dept.activeComplaints, 0);
  const totalCompleted = departments.reduce((sum, dept) => sum + dept.completedThisMonth, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Departments</h1>
          <p className="text-muted-foreground">Manage municipal departments and their operations</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Department
        </Button>
      </div>

      {/* Department Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{departments.length}</p>
                <p className="text-sm text-muted-foreground">Total Departments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{totalWorkers}</p>
                <p className="text-sm text-muted-foreground">Total Workers</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{totalActive}</p>
                <p className="text-sm text-muted-foreground">Active Complaints</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{totalCompleted}</p>
                <p className="text-sm text-muted-foreground">Completed This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Department Directory</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search departments..." className="pl-9 w-64" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department</TableHead>
                <TableHead>Department Head</TableHead>
                <TableHead>Workers</TableHead>
                <TableHead>Active Cases</TableHead>
                <TableHead>Completed</TableHead>
                <TableHead>Categories</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departments.map((dept) => (
                <TableRow key={dept.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{dept.name}</div>
                      <div className="text-sm text-muted-foreground">{dept.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{dept.head}</div>
                      <div className="text-sm text-muted-foreground">{dept.contact}</div>
                    </div>
                  </TableCell>
                  <TableCell>{dept.workers}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                      {dept.activeComplaints}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {dept.completedThisMonth}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {dept.categories.slice(0, 2).map((category) => (
                        <Badge key={category} variant="secondary" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                      {dept.categories.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{dept.categories.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      {dept.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}