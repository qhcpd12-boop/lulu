import Hero from "./Hero";             // 상단 배너
import OzFeatures from "./OzFeatures"; // 특징/통계 섹션
import Reviews from "./Reviews";       // 후기 섹션
import FooterBanner from "./FooterBanner"; // 하단 레드 배너
import { CssBaseline, Box } from "@mui/material";

function App() {
    return (
        // 전체 배경색을 이미지와 같은 미색(#FEFCF9)으로 설정
        <Box sx={{ bgcolor: "#FEFCF9", minHeight: "100vh", width: "100%" }}>
            <CssBaseline />

            {/* 1. 상단 휴대폰 배너 섹션 */}
            <Hero />

            {/* 2. 제작된 청첩장 수치 및 특징 섹션 */}
            <OzFeatures />

            {/* 3. 신랑 신부님들의 생생한 후기 섹션 */}
            <Reviews />

            {/* 4. 하단 붉은색 시작하기 배너 */}
            <FooterBanner />
        </Box>
    );
}

export default App;