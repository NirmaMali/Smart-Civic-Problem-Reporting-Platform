import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Users as UsersIcon, 
  UserCheck, 
  UserX, 
  Shield,
  Search,
  Plus,
  Edit,
  Eye,
  MoreHorizontal
} from "lucide-react";

const users = [
  {
    id: "USR001",
    name: "John Smith",
    email: "john.smith@municipal.gov",
    role: "Municipal Admin",
    department: "Administration",
    status: "Active",
    lastLogin: "2 hours ago",
    complaintsHandled: 145,
    joinDate: "2023-01-15"
  },
  {
    id: "USR002", 
    name: "Sarah Johnson",
    email: "sarah.j@municipal.gov",
    role: "Department Head",
    department: "Sanitation",
    status: "Active",
    lastLogin: "1 day ago",
    complaintsHandled: 89,
    joinDate: "2023-03-22"
  },
  {
    id: "USR003",
    name: "Mike Davis",
    email: "mike.davis@municipal.gov",
    role: "Department Head",
    department: "Water & Sewage",
    status: "Active",
    lastLogin: "3 hours ago",
    complaintsHandled: 67,
    joinDate: "2023-02-10"
  },
  {
    id: "USR004",
    name: "Lisa Wong",
    email: "lisa.wong@municipal.gov",
    role: "Department Head",
    department: "Electrical Services",
    status: "Active",
    lastLogin: "5 hours ago",
    complaintsHandled: 43,
    joinDate: "2023-04-08"
  },
  {
    id: "USR005",
    name: "Robert Brown",
    email: "robert.b@municipal.gov",
    role: "Department Head",
    department: "Parks & Recreation",
    status: "Active",
    lastLogin: "1 hour ago",
    complaintsHandled: 25,
    joinDate: "2023-05-12"
  },
  {
    id: "USR006",
    name: "Emily Chen",
    email: "emily.chen@municipal.gov",
    role: "Field Worker",
    department: "Public Works",
    status: "Active",
    lastLogin: "30 minutes ago",
    complaintsHandled: 78,
    joinDate: "2023-06-20"
  },
  {
    id: "USR007",
    name: "David Kumar",
    email: "david.kumar@municipal.gov",
    role: "Field Worker",
    department: "Sanitation",
    status: "Inactive",
    lastLogin: "1 week ago",
    complaintsHandled: 34,
    joinDate: "2023-07-15"
  },
  {
    id: "USR008",
    name: "Maria Rodriguez",
    email: "maria.r@municipal.gov",
    role: "Field Worker",
    department: "Water & Sewage",
    status: "Active",
    lastLogin: "2 hours ago",
    complaintsHandled: 56,
    joinDate: "2023-08-03"
  }
];

const getRoleColor = (role: string) => {
  switch (role) {
    case "Municipal Admin": return "bg-purple-100 text-purple-700 border-purple-200";
    case "Department Head": return "bg-blue-100 text-blue-700 border-blue-200";
    case "Field Worker": return "bg-green-100 text-green-700 border-green-200";
    default: return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active": return "bg-green-100 text-green-700 border-green-200";
    case "Inactive": return "bg-red-100 text-red-700 border-red-200";
    case "Suspended": return "bg-yellow-100 text-yellow-700 border-yellow-200";
    default: return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

export default function Users() {
  const activeUsers = users.filter(user => user.status === "Active").length;
  const totalComplaints = users.reduce((sum, user) => sum + user.complaintsHandled, 0);
  const adminUsers = users.filter(user => user.role === "Municipal Admin").length;
  const departmentHeads = users.filter(user => user.role === "Department Head").length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground">Manage municipal staff and their access permissions</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* User Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UsersIcon className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UserCheck className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{activeUsers}</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{adminUsers + departmentHeads}</p>
                <p className="text-sm text-muted-foreground">Admin & Heads</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UserX className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{users.length - activeUsers}</p>
                <p className="text-sm text-muted-foreground">Inactive Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Directory */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>User Directory</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search users..." className="pl-9 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="head">Dept Head</SelectItem>
                  <SelectItem value="worker">Worker</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Cases Handled</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRoleColor(user.role)}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(user.status)}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {user.lastLogin}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {user.complaintsHandled}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(user.joinDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <MoreHorizontal className="h-3 w-3" />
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