import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

function BarChartComponent({ data }) {
  return (
    <div>
      <h2 className="text-[28px] text-white italic mb-2 text-center md:text-left">Top Expenses</h2>
      <div className="bg-white rounded-[10px] px-5 py-1">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} layout="vertical">
            <XAxis type="number" axisLine={false} display="none" />
            <YAxis
              type="category"
              width={100}
              dataKey="name"
              axisLine={false}
            />
            <Bar dataKey="value" fill="#8884d8" barSize={25} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
export default BarChartComponent;