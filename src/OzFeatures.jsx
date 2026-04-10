import { Box, Container, Typography, Paper, Chip, Stack } from "@mui/material";

const OzFeatures = () => {
    const stats = [
        { label: "제작된 청첩장", value: "20,000+" },
        { label: "평균 고객 만족도", value: "4.9" },
        { label: "재이용 추천율", value: "98%" },
        { label: "평균 제작 시간", value: "3분" },
    ];

    const features = [
        { emoji: "🎨", title: "프리미엄 디자인", desc: "트렌디한 10가지 이상의 디자인 템플릿으로 나만의 개성 있는 청첩장을 완성하세요.", bgColor: "#FFE4E6" },
        { emoji: "🎤", title: "음성 축하 메시지", desc: "하객들이 직접 녹음한 따뜻한 축하 음성을 받고, MP3로 영구 보관하세요.", bgColor: "#FEF3C7" },
        { emoji: "📦", title: "전체 데이터 백업", desc: "예식 후 사진, 방명록, 음성 메시지를 ZIP으로 다운로드하여 영원히 간직하세요.", bgColor: "#ECFDF5" },
    ];

    return (
        <Box sx={{ bgcolor: "#FEFCF9", py: 10, width: "100%" }}>
            {/* 1. 통계 섹션 (가로 정렬 및 중앙 집중) */}
            <Container maxWidth="lg" sx={{ mb: 15 }}>
                <Stack
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                    spacing={{ xs: 3, md: 10 }} // 수치들 사이의 간격
                    sx={{ flexWrap: "wrap" }}
                >
                    {stats.map((item, idx) => (
                        <Box key={idx} sx={{ textAlign: "center" }}>
                            <Typography
                                variant="h3"
                                sx={{
                                    color: "#F43F5E",
                                    fontWeight: 800,
                                    fontFamily: "'Noto Serif KR', serif"
                                }}
                            >
                                {item.value}
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#6B5B50", mt: 1 }}>
                                {item.label}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </Container>

            {/* 2. 핵심 기능 섹션 */}
            <Container maxWidth="lg">
                <Box sx={{ textAlign: "center", mb: 8 }}>
                    <Chip label="핵심 기능" sx={{ bgcolor: "#FFE4E6", color: "#E11D48", fontWeight: 700, mb: 2, px: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: "'Noto Serif KR', serif", mb: 2 }}>
                        왜 오즈청첩장인가요?
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#6B5B50" }}>
                        전문 업체 수준의 퀄리티를, 합리적인 가격에 만나보세요.
                    </Typography>
                </Box>

                <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={3}
                >
                    {features.map((feature, idx) => (
                        <Paper
                            key={idx}
                            elevation={0}
                            sx={{
                                p: 4,
                                flex: 1, // 카드 너비를 동일하게 맞춤
                                bgcolor: "#FFFBF7",
                                borderRadius: "24px",
                                border: "1px solid #F0E8E0",
                            }}
                        >
                            <Box sx={{
                                width: 56, height: 56, bgcolor: feature.bgColor,
                                borderRadius: "16px", display: "flex",
                                alignItems: "center", justifyContent: "center", fontSize: "28px", mb: 3
                            }}>
                                {feature.emoji}
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontFamily: "'Noto Serif KR', serif" }}>
                                {feature.title}
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#6B5B50", lineHeight: 1.7 }}>
                                {feature.desc}
                            </Typography>
                        </Paper>
                    ))}
                </Stack>
            </Container>
        </Box>
    );
};

export default OzFeatures;