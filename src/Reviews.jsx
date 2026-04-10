import { Box, Container, Typography, Paper, Avatar, Stack, Grid } from "@mui/material";

// ✅ 이 부분에 데이터가 들어있어야 에러가 나지 않습니다.
const reviewData = [
    {
        name: "김민수 & 박지은",
        date: "2025.03.15",
        text: "디자인이 너무 예쁘고, 부모님도 정말 만족하셨어요!"
    },
    {
        name: "이준호 & 최수진",
        date: "2025.04.02",
        text: "모바일 청첩장 퀄리티가 기대 이상이었어요. 강추합니다 👍"
    },
    {
        name: "박서준 & 한예린",
        date: "2025.05.10",
        text: "상담도 친절하고 제작 과정도 빠르게 진행되어서 좋았어요."
    }
];

const Reviews = () => {
    return (
        <Box sx={{ bgcolor: "#FEFCF9", py: 10 }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: "center", mb: 6 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: 'serif', mb: 2 }}>
                        신랑·신부님들의 생생한 후기
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        많은 분들이 오즈청첩장과 소중한 시작을 함께했습니다.
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {reviewData.map((review, idx) => (
                        <Grid item xs={12} md={4} key={idx}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    borderRadius: "24px",
                                    border: "1px solid #F0E8E0",
                                    height: '100%',
                                    bgcolor: 'white'
                                }}
                            >
                                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                                    <Avatar sx={{ bgcolor: "#FFE4E6", color: "#F43F5E" }}>❤️</Avatar>
                                    <Box sx={{ textAlign: "left" }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{review.name}</Typography>
                                        <Typography variant="caption" color="text.disabled">{review.date}</Typography>
                                    </Box>
                                </Stack>
                                <Typography variant="body2" sx={{ textAlign: "left", color: "#6B5B50", lineHeight: 1.7 }}>
                                    "{review.text}"
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Reviews;