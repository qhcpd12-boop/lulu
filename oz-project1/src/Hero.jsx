import { Box, Typography, Button, Container, Stack } from "@mui/material";

const Hero = () => {
    return (
        <Box sx={{ bgcolor: "#FEFCF9", pt: 10, pb: 5, textAlign: "center" }}>
            <Container maxWidth="md">
                {/* 상단 문구 */}
                <Typography variant="h3" sx={{ fontWeight: 800, fontFamily: 'serif', mb: 2, lineHeight: 1.3 }}>
                    우리만의 특별한 순간을<br />
                    아름다운 청첩장으로<br />
                    영원히 간직하세요
                </Typography>

                <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 4, mb: 6 }}>
                    <Button variant="contained" sx={{ bgcolor: "#F43F5E", borderRadius: "50px", px: 4 }}>
                        제작하기
                    </Button>
                    <Button variant="outlined" sx={{ color: "#6B5B50", borderColor: "#6B5B50", borderRadius: "50px", px: 4 }}>
                        샘플보기
                    </Button>
                </Stack>

                {/* 휴대폰 목업 이미지 영역 (이미지가 있다면 img 태그로 대체하세요) */}
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 5 }}>
                    {/* 왼쪽 휴대폰 */}
                    <Box sx={{ width: 140, height: 280, bgcolor: "#2D2D2D", borderRadius: "24px", border: "4px solid #000" }} />
                    {/* 가운데 휴대폰 (강조) */}
                    <Box sx={{ width: 150, height: 300, bgcolor: "#F43F5E", borderRadius: "24px", border: "4px solid #000", mt: -2 }} />
                    {/* 오른쪽 휴대폰 */}
                    <Box sx={{ width: 140, height: 280, bgcolor: "#E5E7EB", borderRadius: "24px", border: "4px solid #000" }} />
                </Box>
            </Container>
        </Box>
    );
};

export default Hero;