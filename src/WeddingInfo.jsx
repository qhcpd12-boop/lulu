import { useState, useEffect } from "react";
import { Box, Typography, Paper, Divider } from "@mui/material";

function WeddingInfo() {
  const [wedding, setWedding] = useState({});
  const [dday, setDday] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/wedding")
      .then(res => res.json())
      .then(data => setWedding(data));
    fetch("http://localhost:3001/api/dday")
      .then(res => res.json())
      .then(data => setDday(data.message));
  }, []);

  return (
    <Box sx={{ py: 8, px: 2, maxWidth: 500, mx: "auto" }}>
      <Typography variant="h4" textAlign="center" mb={1}>우리의 결혼식 💍</Typography>
      <Typography variant="h5" textAlign="center" color="#E8406A" mb={4}>{dday}</Typography>
      <Paper sx={{ p: 4, display: "flex", flexDirection: "column", gap: 2 }}>
        <Box>
          <Typography color="gray" fontSize={14}>날짜</Typography>
          <Typography variant="h6">{wedding.date || "2026년 5월 1일"}</Typography>
        </Box>
        <Divider />
        <Box>
          <Typography color="gray" fontSize={14}>장소</Typography>
          <Typography variant="h6">{wedding.venue || "서울 웨딩홀"}</Typography>
        </Box>
        <Divider />
        <Box>
          <Typography color="gray" fontSize={14}>신랑</Typography>
          <Typography variant="h6">{wedding.groom || "신랑 이름"}</Typography>
        </Box>
        <Divider />
        <Box>
          <Typography color="gray" fontSize={14}>신부</Typography>
          <Typography variant="h6">{wedding.bride || "신부 이름"}</Typography>
        </Box>
      </Paper>
    </Box>
  );
}
export default WeddingInfo;
