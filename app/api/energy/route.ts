import { NextResponse } from "next/server";

export async function GET() {
  // Mock energy data
  const mockData = {
    chartData: {
      labels: [
        "00:00",
        "01:00",
        "02:00",
        "03:00",
        "04:00",
        "05:00",
        "06:00",
        "07:00",
        "08:00",
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00",
        "18:00",
        "19:00",
        "20:00",
        "21:00",
        "22:00",
        "23:00",
      ],
      values: [
        2.5, 2.1, 1.8, 1.6, 1.5, 1.7, 2.2, 3.5, 5.2, 6.8, 7.5, 8.1, 8.5, 8.2,
        7.8, 7.2, 6.5, 5.8, 5.2, 4.8, 4.5, 4.2, 3.8, 3.2,
      ],
    },
    totalUsage: 125.5,
    peakHour: "12:00",
    devicesActive: 8,
  };

  return NextResponse.json(mockData);
}

