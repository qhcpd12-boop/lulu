import Hero from "./Hero";
import OzFeatures from "./OzFeatures";
import Reviews from "./Reviews";
import FooterBanner from "./FooterBanner";
import RSVP from "./RSVP";
import Guestbook from "./Guestbook";
import WeddingInfo from "./WeddingInfo";
import { CssBaseline, Box } from "@mui/material";

function App() {
  return (
    <Box sx={{ bgcolor: "#FEFCF9", minHeight: "100vh", width: "100%" }}>
      <CssBaseline />
      <Hero />
      <WeddingInfo />
      <OzFeatures />
      <RSVP />
      <Guestbook />
      <Reviews />
      <FooterBanner />
    </Box>
  );
}
export default App;
