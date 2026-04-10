import { Box, Container, Typography, Button, Stack } from "@mui/material";

const FooterBanner = () => {
    return (
        <Box
            sx={{
                bgcolor: "#9F1239",
                py: 3, // ◀ 배너 자체의 위아래 높이를 아주 얇게 조절 (기존의 반의 반)
                textAlign: "center",
                borderRadius: { xs: "0", md: "40px 40px 0 0" },
                mx: { xs: 0, md: 4 },
                mt: 15, // ◀ 특징 섹션과 배너 사이의 바깥 간격을 넓혀서 답답함을 해소
            }}
        >
            <Container maxWidth="md">
                <Stack
                    direction={{ xs: "column", md: "row" }} // PC에서는 가로로 배치하여 높이를 더 줄임
                    justifyContent="center"
                    alignItems="center"
                    spacing={3} // 문구와 버튼 사이 간격
                >
                    <Typography
                        variant="h5"
                        sx={{
                            color: "white",
                            fontWeight: 700,
                            fontFamily: "'Noto Serif KR', serif",
                        }}
                    >
                        지금 바로 시작하세요
                    </Typography>

                    <Button
                        variant="contained"
                        sx={{
                            bgcolor: "white",
                            color: "#9F1239",
                            fontWeight: 800,
                            px: 4,
                            py: 1,
                            borderRadius: "50px",
                            "&:hover": { bgcolor: "#f8f8f8" }
                        }}
                    >
                        제작하기
                    </Button>
                </Stack>

                <Typography
                    variant="caption"
                    sx={{
                        color: "rgba(255,255,255,0.4)",
                        display: "block",
                        mt: 2,
                        fontSize: "0.7rem"
                    }}
                >
                    © OZ WEDDING. All rights reserved.
                </Typography>
            </Container>
        </Box>
    );
};

export default FooterBanner;