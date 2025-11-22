import CategorySection from "../components/category";
import Features from "../components/Features";
import Header from "../components/Header";
import Herosection from "../components/Herosection";
import ML from "../assets/ML.png";
import LC from "../assets/LC.png";
import CM from "../assets/CM.png";
import Flower from "../assets/Flowers.jpg";
import FAQSection from "../components/FAQs";
import ReviewsSection from "../components/reviews";
import CTASection from "../components/CTA";
import Footer from "../components/footer";

const Home: React.FC = () => {
  return (
    <main className="">
      <Header />
      <Herosection />
      <CategorySection
        leftCard={{
          id: "left",
          title: "Body Butter",
          imageSrc: ML,
          bgClass: "bg-[#4C7501A8]",
        }}
        middleBottomCard={{
          id: "mid",
          title: "Moisturizer",
          imageSrc: LC,
          bgClass: "bg-[#627F2B]/80",
        }}
        rightTopCard={{
          id: "rt",
          title: "Face Cream",
          imageSrc: CM,
          bgClass: "bg-[#B6C796]",
        }}
        rightBottomCard={{
          id: "rb",
          title: "Sunscreen",
          imageSrc: Flower,
          bgClass: "bg-[#f7f7f7]",
        }}
        onExplore={() => console.log("go")}
      />

      <Features />
      <FAQSection />
      <ReviewsSection />
      <CTASection />
      <Footer />
    </main>
  );
};
export default Home;
