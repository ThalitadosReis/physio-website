import Hero from "../components/home/Hero";
import FirstVisit from "../components/home/FirstVisit";
import Treatments from "../components/home/Treatments";
import Practitioner from "../components/home/Practitioner";
import BeforeYouBook from "../components/home/BeforeYouBook";
import BookingBand from "../components/home/BookingBand";

export default function Homepage() {
  return (
    <>
      <Hero />
      <FirstVisit />
      <Treatments />
      <Practitioner />
      <BeforeYouBook />
      <BookingBand />
    </>
  );
}
