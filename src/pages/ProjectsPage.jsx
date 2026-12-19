import { useState } from 'react';
import ProjectsHero from '../components/sections/projects/ProjectsHero';
import ProjectFilterTabs from '../components/sections/projects/ProjectFilterTabs';
import FeaturedProjectCard from '../components/sections/projects/FeaturedProjectCard';
import ProjectsGrid from '../components/sections/projects/ProjectsGrid';
import ProjectsDeliveryAssurance from '../components/sections/projects/ProjectsDeliveryAssurance';
import ProjectsCtaBanner from '../components/sections/projects/ProjectsCtaBanner';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="w-full">
      <ProjectsHero />
      <FeaturedProjectCard />
      {/* wrapper keeps the sticky tabs limited to the portfolio grid */}
      <div>
        <ProjectFilterTabs
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <ProjectsGrid activeCategory={activeCategory} />
      </div>
      <ProjectsDeliveryAssurance />
      <ProjectsCtaBanner />
    </div>
  );
}

