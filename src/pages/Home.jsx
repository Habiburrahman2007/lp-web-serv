import { useEffect, useState, useRef, lazy, Suspense, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Cursor from '../components/Cursor';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import useLenis from '../hooks/useLenis';
import useScrollToGallery from '../hooks/useScrollToGallery';

const MarqueeBanner = lazy(() => import('../components/MarqueeBanner'));
const AboutSection = lazy(() => import('../components/AboutSection'));
const ProjectGallery = lazy(() => import('../components/ProjectGallery'));
const NoiseOverlay = lazy(() => import('../components/NoiseOverlay'));
const ProfessionalExperience = lazy(() => import('../components/ProfessionalExperience'));
const FAQContactSection = lazy(() => import('../components/FAQContactSection'));
const Footer = lazy(() => import('../components/Footer'));
const PreviewOfferSection = lazy(() => import('../components/PreviewOfferSection'));
const PreviewBenefitsSection = lazy(() => import('../components/PreviewBenefitsSection'));

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const galleryRef = useRef(null);

  /* Refactored Loading & Scroll Logic */
  const [enableNoiseOverlay, setEnableNoiseOverlay] = useState(false);

  useLenis(false);

  useScrollToGallery(galleryRef, false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setEnableNoiseOverlay(isFinePointer && !reduceMotion);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = '';
  }, []);

  const handleOpenProject = useCallback((project) => {
    if (!project?.slug) return;
    navigate(`/projects/${project.slug}`, {
      state: { backgroundLocation: location },
    });
  }, [navigate, location]);

  return (
    <div className="bg-[#FAF9F6] text-black selection:bg-cyan-400 selection:text-black relative">
      {enableNoiseOverlay && <Suspense fallback={null}><NoiseOverlay /></Suspense>}

      <Cursor />
      <Navbar />
      <HeroSection isRevealed={true} />
      <Suspense fallback={null}><MarqueeBanner /></Suspense>
      <Suspense fallback={null}><AboutSection /></Suspense>

      <div id="project-section" ref={galleryRef} className="bg-neutral-900">
        <Suspense fallback={<div className="h-screen bg-neutral-900" />}>
          <ProjectGallery onOpenProject={handleOpenProject} />
        </Suspense>
      </div>

      <Suspense fallback={null}><PreviewOfferSection /></Suspense>
      <Suspense fallback={null}><PreviewBenefitsSection /></Suspense>
      <Suspense fallback={null}><ProfessionalExperience /></Suspense>
      <Suspense fallback={null}><FAQContactSection /></Suspense>
      <Suspense fallback={null}><Footer /></Suspense>
    </div>
  );
}
