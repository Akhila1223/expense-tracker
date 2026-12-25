import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ExpenseTrends({ expenses }) {
  const categories = ["Food", "Entertainment", "Travel"];

  const data = categories.map((category) => ({
    name: category,
    amount: expenses
      .filter((expense) => expense.category === category)
      .reduce((total, expense) => total + Number(expense.price), 0),
  }));

  return (
    <div className="bar-chart">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            top: 20,
            right: 20,
            left: 25,
            bottom: 20,
          }}
        >
          <XAxis type="number" hide />

          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            width={100}
            tick={{ fontSize: 12 }}
          />

          <Tooltip />

          <Bar
            dataKey="amount"
            fill="#8784D2"
            barSize={25}
            radius={[0, 15, 15, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}