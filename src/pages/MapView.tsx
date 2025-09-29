import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MapPin, 
  Search, 
  Filter, 
  Navigation,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize,
  RefreshCw
} from "lucide-react";

const complaints = [
  {
    id: "C001",
    category: "Pothole",
    location: "Main Street, Ward 5",
    coordinates: { lat: 40.7128, lng: -74.0060 },
    status: "Received",
    priority: "High",
    timeAgo: "2 hours ago"
  },
  {
    id: "C002", 
    category: "Garbage",
    location: "Park Avenue, Ward 3",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    status: "Assigned",
    priority: "Medium",
    timeAgo: "4 hours ago"
  },
  {
    id: "C003",
    category: "Streetlight",
    location: "Central Road, Ward 7",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    status: "In Progress",
    priority: "Low",
    timeAgo: "6 hours ago"
  },
  {
    id: "C004",
    category: "Water",
    location: "Housing Colony, Ward 2",
    coordinates: { lat: 40.7282, lng: -74.0776 },
    status: "Completed",
    priority: "High",
    timeAgo: "1 day ago"
  },
  {
    id: "C005",
    category: "Sewage",
    location: "Industrial Area, Ward 8",
    coordinates: { lat: 40.7831, lng: -73.9712 },
    status: "Received",
    priority: "High",
    timeAgo: "3 hours ago"
  }
];

const wards = [
  { id: 1, name: "Ward 1 - City Center", complaints: 12, color: "#3b82f6" },
  { id: 2, name: "Ward 2 - Residential North", complaints: 8, color: "#10b981" },
  { id: 3, name: "Ward 3 - Commercial District", complaints: 15, color: "#f59e0b" },
  { id: 4, name: "Ward 4 - Industrial Zone", complaints: 6, color: "#ef4444" },
  { id: 5, name: "Ward 5 - Downtown", complaints: 22, color: "#8b5cf6" }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Received": return "bg-blue-100 text-blue-700 border-blue-200";
    case "Assigned": return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "In Progress": return "bg-purple-100 text-purple-700 border-purple-200";
    case "Completed": return "bg-green-100 text-green-700 border-green-200";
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

export default function MapView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Map View</h1>
          <p className="text-muted-foreground">Geographic visualization of complaints and municipal operations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Layers className="h-4 w-4 mr-2" />
            Layers
          </Button>
          <Button>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px]">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Interactive Map
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search location..." className="pl-9 w-48" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Navigation className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-full p-0">
              {/* Map Placeholder */}
              <div className="relative h-full bg-gradient-to-br from-blue-50 to-green-50 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 mx-auto text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground">
                      Integration with Google Maps/OpenStreetMap would show:
                    </p>
                    <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                      <li>• Real-time complaint locations</li>
                      <li>• Ward boundaries and zones</li>
                      <li>• Worker locations and routes</li>
                      <li>• Heat maps for complaint density</li>
                    </ul>
                  </div>
                </div>
                
                {/* Mock Map Pins */}
                <div className="absolute top-20 left-20 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                <div className="absolute top-32 right-32 w-4 h-4 bg-yellow-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                <div className="absolute bottom-20 left-32 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                <div className="absolute bottom-32 right-20 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Legend */}
          <Card>
            <CardHeader>
              <CardTitle>Map Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="text-sm">High Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Medium Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm">Low Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Completed</span>
              </div>
            </CardContent>
          </Card>

          {/* Ward Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Ward Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {wards.map((ward) => (
                <div key={ward.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: ward.color }}
                    ></div>
                    <span className="text-sm font-medium">{ward.name}</span>
                  </div>
                  <Badge variant="outline">{ward.complaints}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Complaints */}
          <Card>
            <CardHeader>
              <CardTitle>Nearby Complaints</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {complaints.slice(0, 3).map((complaint) => (
                <div key={complaint.id} className="space-y-2 p-3 border border-border rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">#{complaint.id}</span>
                    <Badge className={getStatusColor(complaint.status)}>
                      {complaint.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{complaint.category}</p>
                    <p className="text-xs text-muted-foreground">{complaint.location}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className={getPriorityColor(complaint.priority)}>
                      {complaint.priority}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{complaint.timeAgo}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}