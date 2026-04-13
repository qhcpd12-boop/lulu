import { useState } from "react";
import { Box, Typography, TextField, Button, Radio, RadioGroup, FormControlLabel, Paper } from "@mui/material";

function RSVP() {
  const [form, setForm] = useState({ name: "", phone: "", attend: "yes", guests: 1 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    await fetch("http://localhost:3001/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSubmitted(true);
  };

  return (
    <Box sx={{ py: 8, px: 2, maxWidth: 500, mx: "auto" }}>
      <Typography variant="h4" textAlign="center" mb={4}>참석 여부 알려주세요 💌</Typography>
      {submitted ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6">감사합니다! 참석 정보가 전달되었습니다 🎉</Typography>
        </Paper>
      ) : (
        <Paper sx={{ p: 4, display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="이름" value={form.name} onChange={e => setForm({...form, name: e.target.value})} fullWidth />
          <TextField label="연락처" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} fullWidth />
          <RadioGroup row value={form.attend} onChange={e => setForm({...form, attend: e.target.value})}>
            <FormControlLabel value="yes" control={<Radio />} label="참석합니다" />
            <FormControlLabel value="no" control={<Radio />} label="불참합니다" />
          </RadioGroup>
          <TextField label="참석 인원" type="number" value={form.guests} onChange={e => setForm({...form, guests: e.target.value})} fullWidth />
          <Button variant="contained" onClick={handleSubmit} sx={{ bgcolor: "#E8406A", mt: 1 }}>제출하기</Button>
        </Paper>
      )}
    </Box>
  );
}
export default RSVP;
