import AboutUs from "@/components/aboutUs/AboutUs";
import { Suspense } from "react";
import Banner from "@/components/banner/Banner";
import ClientProblem from "@/components/clientProblemSolution/ClientProblem";
import DigitalDisplay from "@/components/digitalDisplay/DigitalDisplay";
import Gellery from "@/components/productGelery/Gellery";
import Projects from "@/components/projects/Projects";
import QA from "@/components/QA/QA";
import SectionTitle from "@/components/shared/sectionTitle/SectionTitle";
import State from "@/components/state/State";
import Testimonials from "@/components/testimonials/Testimonials";
import WhyChoose from "@/components/whyChoose/WhyChoose";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* banner section */}
      <div>
        <Banner></Banner>
      </div>

      {/* body main section */}
      <div className="max-w-7xl mx-auto px-2 lg:px-6 lg:px-10">

        {/* recently delivery product photo gallary */}
        <div className="bg-white rounded-lg p-2 my-16">
            <Suspense fallback={<p className="text-center py-10">Loading Gallery...</p>}>
                <Gellery />
            </Suspense>
        </div>

        {/* abount section */}
        <div className="bg-white rounded-lg p-2 my-16">
          <AboutUs></AboutUs>
        </div>


        {/* why Choose Us section */}
        <div className="bg-white rounded-lg p-2 my-16">
          <WhyChoose></WhyChoose>
        </div>

        {/* Recently complated projects */}
        <div className="bg-white rounded-lg p-2 my-16">
          <Projects></Projects>
        </div>

        {/* state */}
        <div className="bg-white my-6 md:my-12 lg:my-16">
          <State></State>
        </div>

        {/* testimonials section */}
        <div className="bg-white rounded-lg p-2 my-16 overflow-hidden">
          <Testimonials></Testimonials>
        </div>
        
        {/* digital display section */}
        <div className="bg-white rounded-lg">
          <DigitalDisplay></DigitalDisplay>
        </div>

        {/* client problem and solution */}
        <div className="bg-white rounded-lg p-2 my-16">
          <ClientProblem></ClientProblem>
        </div>

        {/* QA section */}
        <div className="bg-white rounded-lg p-2 my-16">
          <QA></QA>
        </div>
      </div>
    </div>
  );
}
