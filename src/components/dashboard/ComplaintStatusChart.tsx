import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Received", value: 45, color: "#6366f1" },
  { name: "Assigned", value: 30, color: "#f59e0b" },
  { name: "In Progress", value: 35, color: "#3b82f6" },
  { name: "Completed", value: 60, color: "#10b981" },
  { name: "Closed", value: 25, color: "#6b7280" },
];

export function ComplaintStatusChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Complaint Status Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}