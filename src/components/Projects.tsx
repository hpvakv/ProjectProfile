import { useScrollReveal } from "@/hooks/useScrollReveal";
import { User, Award, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface Project {
  _id: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  order: number;
}

const Projects = () => {
  const titleRef = useScrollReveal<HTMLDivElement>("bottom");
  const containerRef = useScrollReveal<HTMLDivElement>("bottom", 0.2);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
      }
    };

    const scrollElement = scrollContainerRef.current;
    if (scrollElement) {
      handleScroll();
      scrollElement.addEventListener('scroll', handleScroll);
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, [projects]);

  const fetchProjects = async () => {
    try {
      console.log('Fetching projects from backend...');
      const response = await fetch('http://localhost:5000/v1/ankitverma969/projects');
      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (response.ok) {
        setProjects(data.projects || []);
        console.log('Projects loaded:', data.projects?.length || 0);
      } else {
        console.error('Failed to load projects:', data);
        setError(`Failed to load projects: ${data.error || 'Unknown error'}`);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError(`Connection error: ${err instanceof Error ? err.message : 'Cannot connect to backend server. Make sure it is running on port 5000.'}`);
    } finally {
      setLoading(false);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="projects"
      className="pb-[120px]"
      style={{
        background: "linear-gradient(to bottom, hsl(187 25% 94%) 60%, hsl(0 0% 100%) 60%)",
      }}
    >
      <div className="container mx-auto">
        <div ref={titleRef} className="reveal reveal-bottom text-center mb-16">
          <p className="text-verdigris font-medium uppercase tracking-wider mb-2">
            My Projects
          </p>
          <h2 className="headline-md">Latest Work</h2>
        </div>

        {loading && (
          <div className="text-center py-12">
            <p className="text-midnight-green text-lg">Loading projects...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-midnight-green text-lg">No projects available yet.</p>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <div ref={containerRef} className="reveal reveal-bottom relative">
            {canScrollLeft && (
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-verdigris text-white p-3 rounded-full shadow-lg hover:bg-eerie-black transition-colors duration-300"
                aria-label="Scroll left"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {canScrollRight && (
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-verdigris text-white p-3 rounded-full shadow-lg hover:bg-eerie-black transition-colors duration-300"
                aria-label="Scroll right"
              >
                <ChevronRight size={24} />
              </button>
            )}

            <div
              ref={scrollContainerRef}
              className="overflow-x-auto scrollbar-hide flex gap-8 pb-4"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {projects.map((project) => (
                <article
                  key={project._id}
                  className="blog-card rounded-xl p-12 cursor-pointer group border-2 border-alice-blue flex-shrink-0 w-[400px]"
                >
                  <div className="flex flex-wrap gap-4 mb-3">
                    <div className="flex items-center gap-2 blog-card-text text-midnight-green transition-colors duration-500">
                      <User size={18} />
                      <span className="uppercase text-[1.3rem]">By Ankit</span>
                    </div>
                    {project.featured && (
                      <div className="flex items-center gap-2 blog-card-text text-midnight-green transition-colors duration-500">
                        <Award size={18} />
                        <span className="text-[1.3rem]">Featured Project</span>
                      </div>
                    )}
                  </div>

                  <h3 className="headline-sm font-oswald blog-card-text text-midnight-green transition-colors duration-500 mb-4">
                    {project.title}
                  </h3>

                  <time className="block blog-card-text text-space-cadet font-bold uppercase opacity-50 mb-4 transition-colors duration-500">
                    {project.date}
                  </time>

                  <p className="blog-card-text text-foreground leading-relaxed mb-4 transition-colors duration-500">
                    {project.description}
                  </p>

                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-alice-blue text-midnight-green px-3 py-1 rounded-md text-[1.2rem]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 blog-card-text text-verdigris font-medium transition-colors duration-500"
                    >
                      GitHub
                      <ExternalLink size={16} />
                    </a>
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 blog-card-text text-verdigris font-medium transition-colors duration-500"
                    >
                      Live Demo
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
