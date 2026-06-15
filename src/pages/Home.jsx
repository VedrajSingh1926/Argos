import { useEffect } from 'react';
import Navbar from '@/components/argos/Navbar';
import CustomCursor from '@/components/argos/CustomCursor';
import Hero from '@/components/argos/Hero';
import FeaturedOn from '@/components/argos/FeaturedOn';
import Movement from '@/components/argos/Movement';
import CraftedForMilestones from '@/components/argos/CraftedForMilestones';
import CollectionGallery from '@/components/argos/CollectionGallery';
import OwnershipExperience from '@/components/argos/OwnershipExperience';
import StoriesPreview from '@/components/argos/StoriesPreview';
import FeaturedWatches from '@/components/argos/FeaturedWatches';
import BrandStory from '@/components/argos/BrandStory';
import Footer from '@/components/argos/Footer';

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="bg-[#0A0A0C] text-[#E4E4E7] min-h-screen">
      <CustomCursor />
      <Navbar />
      <Hero />
      <FeaturedOn />
      <Movement />
      <CraftedForMilestones />
      <CollectionGallery />
      <OwnershipExperience />
      <StoriesPreview />
      <FeaturedWatches />
      <BrandStory />
      <Footer />
    </div>
  );
}