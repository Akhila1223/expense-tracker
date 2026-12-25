import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#A000FF", "#FFBB28", "#FF8042"];

export default function ExpenseSummary({ expenses }) {
  const categories = ["Food", "Entertainment", "Travel"];

  const data = categories.map((category) => ({
    name: category,
    value: expenses
      .filter((expense) => expense.category === category)
      .reduce((total, expense) => total + Number(expense.price), 0),
  }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="pie-chart">
      {total === 0 ? (
        <div className="empty-chart">No expenses yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              outerRadius={80}
              labelLine={false}
              label={({ percent }) =>
                percent > 0
                  ? `${(percent * 100).toFixed(0)}%`
                  : ""
              }
            >
              {data.map((item, index) => (
                <Cell
                  key={item.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}