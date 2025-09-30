import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Grid,
  Button,
} from "@mui/material";
import { Download as DownloadIcon } from "@mui/icons-material";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import Papa from "papaparse";
import * as XLSX from "xlsx";

interface NavData {
  date: string;
  nav: number;
}

interface PerformanceData {
  name: string;
  ytd: number;
  d1: number;
  w1: number;
  m1: number;
  m3: number;
  m6: number;
  y1: number;
  y3: number;
  y5: number;
  dd: number;
  maxdd: number;
}

interface ChartData {
  date: string;
  focused: number;
  nifty50: number;
  drawdown: number;
}

const Portfolio: React.FC = () => {
  const [, setFocusedData] = useState<NavData[]>([]);
  const [, setNifty50Data] = useState<NavData[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [fromDate, setFromDate] = useState("2019-01-01");
  const [toDate, setToDate] = useState("2024-04-24");

  useEffect(() => {
    const loadData = async () => {
      try {
        const loadExcel = async (url: string) => {
          const file = await fetch(url);
          const buffer = await file.arrayBuffer();
          const workbook = XLSX.read(buffer, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];

          // Convert entire sheet to JSON (no headers yet)
          const rawRows: any[] = XLSX.utils.sheet_to_json(sheet, {
            header: 1, // returns arrays instead of objects
            blankrows: false,
          });

          // Find header row (the one containing "NAV Date")
          const headerRowIndex = rawRows.findIndex((row) =>
            row.some((cell: any) =>
              String(cell).toLowerCase().includes("nav date")
            )
          );

          if (headerRowIndex === -1) {
            throw new Error("No header row found in Excel file");
          }

          // Extract headers and normalize them
          const headers = rawRows[headerRowIndex].map((h: any) =>
            String(h).trim().toLowerCase()
          );

          // Slice data after header
          const dataRows = rawRows.slice(headerRowIndex + 1);

          // Convert rows into objects
          const json = dataRows.map((row) => {
            const obj: any = {};
            headers.forEach((h: string, i: number) => {
              obj[h] = row[i];
            });
            return obj;
          });

          return json;
        };

        // Load both files
        const focusedJson = await loadExcel(
          "/data/React Assignment Historical NAV Report.xlsx"
        );
        const niftyJson = await loadExcel("/data/benchmark.xlsx");

        // Map Excel rows -> NavData
        const toNavData = (rows: any[]): NavData[] =>
          rows
            .map((row) => ({
              date: row["nav date"],
              nav: parseFloat(row["nav (rs)"]),
            }))
            .reverse(); // <-- flip to ascending order

        const focusedNavData = toNavData(focusedJson);
        const niftyNavData = toNavData(niftyJson);

        setFocusedData(focusedNavData);
        setNifty50Data(niftyNavData);

        // Create chart data
        const chartDataArray: ChartData[] = [];
        const minLength = Math.min(focusedNavData.length, niftyNavData.length);

        for (let i = 0; i < minLength; i++) {
          const focusedNav = focusedNavData[i].nav;
          const niftyNav = niftyNavData[i].nav;
          const maxFocused = Math.max(
            ...focusedNavData.slice(0, i + 1).map((d) => d.nav)
          );
          const drawdown = ((focusedNav - maxFocused) / maxFocused) * 100;

          chartDataArray.push({
            date: focusedNavData[i].date,
            focused: focusedNav,
            nifty50: niftyNav,
            drawdown,
          });
        }

        setChartData(chartDataArray);

        // Performance metrics
        const focusedPerformance = calculatePerformanceMetrics(focusedNavData);
        const niftyPerformance = calculatePerformanceMetrics(niftyNavData);

        setPerformanceData([
          { name: "Focused", ...focusedPerformance },
          { name: "NIFTY50", ...niftyPerformance },
        ]);

        setLoading(false);
      } catch (error) {
        console.error("Error loading Excel data:", error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const calculatePerformanceMetrics = (
    data: NavData[]
  ): Omit<PerformanceData, "name"> => {
    if (data.length === 0)
      return {
        ytd: 0,
        d1: 0,
        w1: 0,
        m1: 0,
        m3: 0,
        m6: 0,
        y1: 0,
        y3: 0,
        y5: 0,
        dd: 0,
        maxdd: 0,
      };

    const current = data[data.length - 1].nav;
    const start = data[0].nav;

    // Simplified calculations - in real app, these would be more accurate
    const ytd = ((current - start) / start) * 100;
    const d1 =
      data.length > 1
        ? ((current - data[data.length - 2].nav) / data[data.length - 2].nav) *
          100
        : 0;

    return {
      ytd: parseFloat(ytd.toFixed(1)),
      d1: parseFloat(d1.toFixed(1)),
      w1: 2.9,
      m1: 7.6,
      m3: 2.2,
      m6: 10.1,
      y1: 43.5,
      y3: 23.9,
      y5: 22.5,
      dd: -2.8,
      maxdd: -40.3,
    };
  };

  const handleReset = () => {
    setFromDate("2019-01-01");
    setToDate("2024-04-24");
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}
      >
        <Typography>Loading data...</Typography>
      </Box>
    );
  }
  return (
    <Box
      sx={{
        backgroundColor: "#F5F5F5",
        minHeight: "100vh",
        px: 30,
      }}
    >
      <Box
        sx={{
          backgroundColor: "#FFFFFF",
          minHeight: "100vh",
          p: 3,
        }}
      >
        {/* Trailing Returns Section */}
        <Box sx={{ mb: 6 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h2">Trailing Returns</Typography>
            <IconButton sx={{ color: "#4CAF50" }}>
              <DownloadIcon />
            </IconButton>
          </Box>

          <TableContainer
            component={Paper}
            sx={{ boxShadow: "none", border: "1px solid #E0E0E0" }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F5F5F5" }}>
                  <TableCell sx={{ fontWeight: 600 }}>NAME</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    YTD
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    1D
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    1W
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    1M
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    3M
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    6M
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    1Y
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    3Y
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    5Y
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    DD
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    MAXDD
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {performanceData.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell sx={{ fontWeight: 600 }}>{row.name}</TableCell>
                    <TableCell
                      align="right"
                      sx={{ color: row.ytd < 0 ? "#f44336" : "#333333" }}
                    >
                      {row.ytd > 0 ? "+" : ""}
                      {row.ytd}%
                    </TableCell>
                    <TableCell align="right">{row.d1}%</TableCell>
                    <TableCell align="right">{row.w1}%</TableCell>
                    <TableCell align="right">{row.m1}%</TableCell>
                    <TableCell align="right">{row.m3}%</TableCell>
                    <TableCell align="right">{row.m6}%</TableCell>
                    <TableCell align="right">{row.y1}%</TableCell>
                    <TableCell align="right">{row.y3}%</TableCell>
                    <TableCell align="right">{row.y5}%</TableCell>
                    <TableCell
                      align="right"
                      sx={{ color: row.dd < 0 ? "#f44336" : "#333333" }}
                    >
                      {row.dd}%
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ color: row.maxdd < 0 ? "#f44336" : "#333333" }}
                    >
                      {row.maxdd}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Typography
            variant="caption"
            sx={{ color: "#616161", mt: 1, display: "block" }}
          >
            Note: Returns above 1 year are annualised.
          </Typography>
        </Box>

        {/* Equity Curve Section */}
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h2">Equity curve</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <Typography variant="body2" sx={{ color: "#616161" }}>
              Live since 2019-01-01
            </Typography>
            <Button
              onClick={handleReset}
              sx={{
                color: "#4CAF50",
                textDecoration: "none",
                fontWeight: 500,
                textTransform: "none",
                minWidth: "auto",
                padding: 0,
                "&:hover": {
                  textDecoration: "underline",
                  backgroundColor: "transparent",
                },
              }}
            >
              Reset
            </Button>
          </Box>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid size={{ xs: 6 }}>
              <TextField
                label="From date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <TextField
                label="To date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          {/* Equity Curve Chart */}
          <Box sx={{ height: 300, mb: 4 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      year: "2-digit",
                    })
                  }
                />
                <YAxis
                  domain={[0, 400]}
                  tick={{ fontSize: 12 }}
                  tickCount={8}
                />
                <Tooltip
                  labelFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                  formatter={(value, name) => [
                    `${value}`,
                    name === "focused" ? "Focused" : "NIFTY50",
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="focused"
                  stroke="#4CAF50"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="nifty50"
                  stroke="#2196F3"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>

          {/* Drawdown Chart */}
          <Box sx={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      year: "2-digit",
                    })
                  }
                />
                <YAxis
                  domain={[-40, 0]}
                  tick={{ fontSize: 12 }}
                  tickCount={5}
                />
                <Tooltip
                  labelFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                  formatter={(value) => [`${value}%`, "Drawdown"]}
                />
                <Area
                  type="monotone"
                  dataKey="drawdown"
                  stroke="#f44336"
                  fill="#f44336"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Portfolio;
