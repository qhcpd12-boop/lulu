import { useState, useEffect } from "react";
import { Box, Typography, TextField, Button, Paper, Stack } from "@mui/material";

function Guestbook() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ name: "", message: "" });

  useEffect(() => {
    fetch("http://localhost:3001/api/guestbook")
      .then(res => res.json())
      .then(data => setMessages(data));
  }, []);

  const handleSubmit = async () => {
    await fetch("http://localhost:3001/api/guestbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", message: "" });
    const res = await fetch("http://localhost:3001/api/guestbook");
    setMessages(await res.json());
  };

  return (
    <Box sx={{ py: 8, px: 2, maxWidth: 600, mx: "auto" }}>
      <Typography variant="h4" textAlign="center" mb={4}>방명록 💝</Typography>
      <Paper sx={{ p: 3, mb: 4, display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField label="이름" value={form.name} onChange={e => setForm({...form, name: e.target.value})} fullWidth />
        <TextField label="축하 메시지" value={form.message} onChange={e => setForm({...form, message: e.target.value})} multiline rows={3} fullWidth />
        <Button variant="contained" onClick={handleSubmit} sx={{ bgcolor: "#E8406A" }}>작성하기</Button>
      </Paper>
      <Stack spacing={2}>
        {messages.map(msg => (
          <Paper key={msg.id} sx={{ p: 2 }}>
            <Typography fontWeight="bold">{msg.name}</Typography>
            <Typography>{msg.message}</Typography>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}
export default Guestbook;
