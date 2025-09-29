import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MapPin, Clock } from "lucide-react";

const recentComplaints = [
  {
    id: "C001",
    category: "Pothole",
    location: "Main Street, Ward 5",
    status: "Received",
    priority: "High",
    timeAgo: "2 hours ago",
    description: "Large pothole causing traffic issues"
  },
  {
    id: "C002", 
    category: "Garbage",
    location: "Park Avenue, Ward 3",
    status: "Assigned",
    priority: "Medium",
    timeAgo: "4 hours ago",
    description: "Overflowing garbage bins"
  },
  {
    id: "C003",
    category: "Streetlight",
    location: "Central Road, Ward 7",
    status: "In Progress",
    priority: "Low",
    timeAgo: "6 hours ago",
    description: "Streetlight not working properly"
  },
  {
    id: "C004",
    category: "Water",
    location: "Housing Colony, Ward 2",
    status: "Completed",
    priority: "High",
    timeAgo: "1 day ago",
    description: "Water pipeline leakage"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Received": return "bg-blue-100 text-blue-700 border-blue-200";
    case "Assigned": return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "In Progress": return "bg-purple-100 text-purple-700 border-purple-200";
    case "Completed": return "bg-green-100 text-green-700 border-green-200";
    case "Closed": return "bg-gray-100 text-gray-700 border-gray-200";
    default: return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High": return "bg-red-100 text-red-700 border-red-200";
    case "Medium": return "bg-orange-100 text-orange-700 border-orange-200";
    case "Low": return "bg-green-100 text-green-700 border-green-200";
    default: return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

export function RecentComplaints() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Complaints</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentComplaints.map((complaint) => (
          <div key={complaint.id} className="flex items-start justify-between p-4 border border-border rounded-lg">
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">#{complaint.id}</span>
                <Badge className={getStatusColor(complaint.status)}>
                  {complaint.status}
                </Badge>
                <Badge className={getPriorityColor(complaint.priority)}>
                  {complaint.priority}
                </Badge>
              </div>
              
              <div>
                <h4 className="font-medium text-foreground">{complaint.category}</h4>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {complaint.description}
                </p>
              </div>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {complaint.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {complaint.timeAgo}
                </div>
              </div>
            </div>
            
            <Button variant="outline" size="sm">
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}