import { Routes, Route, useLocation } from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import PageTransition from "../components/shared/PageTransition";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import ServiceDetail from "../pages/ServiceDetail";
import MarketAnalyses from "../pages/MarketAnalyses";

import Portfolio from "../pages/Portfolio";

import Testimonials from "../pages/Testimonials";
import Process from "../pages/Process";

import Contact from "../pages/Contact";

import CreateAccount from "../pages/CreateAccount/CreateAccount";
import BusinessType from "../pages/CreateAccount/BusinessType";
import BasicDetails from "../pages/CreateAccount/BesicDetails";
import IndustryBuyer from "../pages/CreateAccount/IndustryBuyer";
import ProductListing from "../pages/CreateAccount/ProductListing";
import Plans from "../pages/CreateAccount/Plans";
import Success from "../pages/CreateAccount/Success";

import Privacy from "../pages/legal/Privacy";
import Terms from "../pages/legal/Terms";
import Refund from "../pages/legal/Refund";
import Cookie from "../pages/legal/Cookie";

import OurTeam from "../components/sections/OurTeam";
import TradeIntelligence from "../pages/TradeIntelligence";
import CurrencyMarketIntelligence from "../components/sections/trade-intelligence/marketIntelligence/CurrencyMarketIntelligence";
import CommodityMarketDetails from "../components/sections/trade-intelligence/global-commodity-market/CommodityMarketDetails";
import CountryIntelligence from "../components/sections/trade-intelligence/explore-by-country/CountryIntelligence";
import StateIntelligence from "../components/sections/trade-intelligence/explore-by-country/explore-by-state/StateIntelligence";
import RFQDetailPage from "../components/sections/home/InternationalRFQ/RFQDetailPage";
import CompanyAnalysisDashboard from "../components/sections/home/AnalyzeCompany/CompanyAnalysisDashboard";
import MarketingPR from "../pages/MarketingPR";
import BrandingServicePage from "../components/sections/home/MarketingPR/services/BrandingServicePage";
import DigitalMarketingServicePage from "../components/sections/home/MarketingPR/services/DigitalMarketingServicePage";
import PerformanceMarketingServicePage from "../components/sections/home/MarketingPR/services/PerformanceMarketingServicePage";
import ContentCommunicationServicePage from "../components/sections/home/MarketingPR/services/ContentCommunicationServicePage";
import PublicRelationsServicePage from "../components/sections/home/MarketingPR/services/PublicRelationsServicePage";
import SeoAnalyticsServicePage from "../components/sections/home/MarketingPR/services/SeoAnalyticsServicePage";
import Studios from "../pages/Studios";
import Publishers from "../pages/Publishers";
import FactoryTours from "../pages/FactoryTours";
import FactoryTourEnquiry from "../pages/FactoryTourEnquiry";
import DigitalMarketplace from "../pages/DigitalMarketplace";
import PublisherSignup from "../components/sections/home/GlobalPublishers/PublisherSignup/PublisherSignup";
import AuthorDashboard from "../components/sections/home/GlobalPublishers/AuthorDashboard/AuthorDashboard";
import ReaderAccountPage from "../components/sections/home/GlobalPublishers/Readers/ReaderAccountPage";
import ReaderHomePage from "../components/sections/home/GlobalPublishers/Readers/ReaderHomePage";
import ReaderBookDetailPage from "../components/sections/home/GlobalPublishers/Readers/ReaderBookDetailPage";
import ReaderCartPage from "../components/sections/home/GlobalPublishers/Readers/ReaderCartPage";
import ReaderCheckoutPage from "../components/sections/home/GlobalPublishers/Readers/ReaderCheckoutPage";
import ReaderOrderConfirmationPage from "../components/sections/home/GlobalPublishers/Readers/ReaderOrderConfirmationPage";
import ReaderLibraryPage from "../components/sections/home/GlobalPublishers/Readers/ReaderLibraryPage";
import ReaderBookReaderPage from "../components/sections/home/GlobalPublishers/Readers/ReaderBookReaderPage";
import COORegistration from "../components/sections/home/AICOO/COORegistration";
import IGBNAIWorkforceLanding from "../components/sections/home/AICOO/IGBNAIWorkforceLanding";
import ChemicalsMarketAnalysis from "../components/sections/marketanalyses/chemicals/ChemicalsMarketAnalysis";
import BaseChemicalsMarketAnalysis from "../components/sections/marketanalyses/chemicals/BaseChemicalsMarketAnalysis";
import FoodProcessingMarketAnalysis from "../components/sections/marketanalyses/foodprocessing/FoodProcessingMarketAnalysis";
import ProcessedFruitsVegetablesMarketAnalysis from "../components/sections/marketanalyses/foodprocessing/ProcessedFruitsVegetablesMarketAnalysis";

export default function Router() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/ai-workforce"
          element={
            <PageTransition>
              <IGBNAIWorkforceLanding />
            </PageTransition>
          }
        />

        <Route
          path="/ai-coo"
          element={
            <PageTransition>
              <COORegistration />
            </PageTransition>
          }
        />

        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />

        <Route
          path="/rfq/:id"
          element={
            <PageTransition>
              <RFQDetailPage />
            </PageTransition>
          }
        />

        <Route
          path="/company-analysis"
          element={
            <PageTransition>
              <CompanyAnalysisDashboard />
            </PageTransition>
          }
        />

        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />

        <Route
          path="/services"
          element={
            <PageTransition>
              <Services />
            </PageTransition>
          }
        />

        <Route
          path="/digital-solutions"
          element={
            <PageTransition>
              <DigitalMarketplace />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr"
          element={
            <PageTransition>
              <MarketingPR />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr/services/branding"
          element={
            <PageTransition>
              <BrandingServicePage />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr/services/digital-marketing"
          element={
            <PageTransition>
              <DigitalMarketingServicePage />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr/services/performance-marketing"
          element={
            <PageTransition>
              <PerformanceMarketingServicePage />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr/services/content-communication"
          element={
            <PageTransition>
              <ContentCommunicationServicePage />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr/services/public-relations"
          element={
            <PageTransition>
              <PublicRelationsServicePage />
            </PageTransition>
          }
        />

        <Route
          path="/marketing-pr/services/seo-analytics"
          element={
            <PageTransition>
              <SeoAnalyticsServicePage />
            </PageTransition>
          }
        />

        <Route
          path="/studios"
          element={
            <PageTransition>
              <Studios />
            </PageTransition>
          }
        />

        <Route
          path="/publishers"
          element={
            <PageTransition>
              <Publishers />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/create-account"
          element={
            <PageTransition>
              <PublisherSignup />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers"
          element={
            <PageTransition>
              <ReaderAccountPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/home"
          element={
            <PageTransition>
              <ReaderHomePage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/library"
          element={
            <PageTransition>
              <ReaderLibraryPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/read/:bookId"
          element={
            <PageTransition>
              <ReaderBookReaderPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/books/:bookId"
          element={
            <PageTransition>
              <ReaderBookDetailPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/cart"
          element={
            <PageTransition>
              <ReaderCartPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/checkout"
          element={
            <PageTransition>
              <ReaderCheckoutPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/readers/confirmation"
          element={
            <PageTransition>
              <ReaderOrderConfirmationPage />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/author/dashboard"
          element={
            <PageTransition>
              <AuthorDashboard />
            </PageTransition>
          }
        />

        <Route
          path="/publishers/author/upload-book"
          element={
            <PageTransition>
              <AuthorDashboard initialView="Upload New Book" />
            </PageTransition>
          }
        />

        <Route
          path="/factory-tours"
          element={
            <PageTransition>
              <FactoryTours />
            </PageTransition>
          }
        />

        <Route
          path="/factory-tours/enquiry"
          element={
            <PageTransition>
              <FactoryTourEnquiry />
            </PageTransition>
          }
        />

        <Route
          path="/services/:slug"
          element={
            <PageTransition>
              <ServiceDetail />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses/food-processing/processed-fruits-vegetables"
          element={
            <PageTransition>
              <ProcessedFruitsVegetablesMarketAnalysis />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses/food-processing/segment/:slug"
          element={
            <PageTransition>
              <ProcessedFruitsVegetablesMarketAnalysis />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses/food-processing"
          element={
            <PageTransition>
              <FoodProcessingMarketAnalysis />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses/chemicals/base-chemicals"
          element={
            <PageTransition>
              <BaseChemicalsMarketAnalysis />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses/chemicals/sector/:sectorSlug"
          element={
            <PageTransition>
              <BaseChemicalsMarketAnalysis />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses/chemicals"
          element={
            <PageTransition>
              <ChemicalsMarketAnalysis />
            </PageTransition>
          }
        />

        <Route
          path="/market-analyses"
          element={
            <PageTransition>
              <MarketAnalyses />
            </PageTransition>
          }
        />
        <Route
          path="/trade-intelligence"
          element={
            <PageTransition>
              <TradeIntelligence/>
            </PageTransition>
          }
        />
        <Route
            path="/trade-intelligence/currency/:code"
          element={
            <PageTransition>
              <CurrencyMarketIntelligence />
            </PageTransition>
          }
        />

        <Route
            path="/commodity-market/:commodityId"
          element={
            <PageTransition>
              <CommodityMarketDetails />
            </PageTransition>
          }
        />
        <Route
           path="/trade-intelligence/country/:id"
          element={
            <PageTransition>
              <CountryIntelligence />
            </PageTransition>
          }
        />

        <Route
            path="/explore-by-country/:code/states"
          element={
            <PageTransition>
              <StateIntelligence />
            </PageTransition>
          }
        />
        {/* OR */}
       <Route
  path="/explore-by-country/:code/states/:stateCode?"
  element={
    <PageTransition>
      <StateIntelligence />
    </PageTransition>
  }
/>

        

        {/* <Route
          path="/clients"
          element={
            <PageTransition>
              <Clients />
            </PageTransition>
          }
        /> */}

        <Route
          path="/testimonials"
          element={
            <PageTransition>
              <Testimonials />
            </PageTransition>
          }
        />

        <Route
          path="/process"
          element={
            <PageTransition>
              <Process />
            </PageTransition>
          }
        />

        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        <Route
          path="/create-account"
          element={
            <PageTransition>
              <CreateAccount />
            </PageTransition>
          }
        />
        <Route
          path="/create-account"
          element={
            <PageTransition>
              <BusinessType />
            </PageTransition>
          }
        />

        <Route
          path="/create-account/basic-details"
          element={
            <PageTransition>
              <BasicDetails />
            </PageTransition>
          }
        />

        <Route
          path="/create-account/industry-buyer"
          element={
            <PageTransition>
              <IndustryBuyer />
            </PageTransition>
          }
        />

        <Route
          path="/create-account/products"
          element={
            <PageTransition>
              <ProductListing />
            </PageTransition>
          }
        />

        <Route
          path="/create-account/plans"
          element={
            <PageTransition>
              <Plans />
            </PageTransition>
          }
        />

        <Route
          path="/create-account/success"
          element={
            <PageTransition>
              <Success />
            </PageTransition>
          }
        />

        <Route
          path="/team"
          element={
            <PageTransition>
              <OurTeam />
            </PageTransition>
          }
        />

        <Route path="/privacy-policy" element={<Privacy />} />

        <Route path="/terms-and-conditions" element={<Terms />} />

        <Route path="/refund-policy" element={<Refund />} />

        <Route path="/cookie-policy" element={<Cookie />} />
      </Routes>
    </AnimatePresence>
  );
}
