/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import ContactFooterSection from './components/ContactFooterSection';
import DestinationsSection from './components/DestinationsSection';
import EnquirySection from './components/EnquirySection';
import EthosSection from './components/EthosSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProcessSection from './components/ProcessSection';
import ServicesSection from './components/ServicesSection';

export default function App() {
  const [preselectedType, setPreselectedType] = useState<string | undefined>(
    undefined,
  );
  const [preselectedDestination, setPreselectedDestination] = useState<
    string | undefined
  >(undefined);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleEnquireWithSelection = (
    enquiryType: string,
    destinationHint: string,
  ) => {
    setPreselectedType(enquiryType);
    setPreselectedDestination(destinationHint);
    scrollToSection('enquiry');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171B18]">
      <Header onPlanJourneyClick={() => scrollToSection('enquiry')} />

      <main>
        <HeroSection
          onPlanJourneyClick={() => scrollToSection('enquiry')}
          onExploreDestinationsClick={() => scrollToSection('destinations')}
        />

        <EthosSection />

        <ServicesSection onSelectService={handleEnquireWithSelection} />

        <DestinationsSection onEnquireCircuit={handleEnquireWithSelection} />

        <ProcessSection />

        <EnquirySection
          preselectedType={preselectedType}
          preselectedDestination={preselectedDestination}
        />
      </main>

      <ContactFooterSection />
    </div>
  );
}
