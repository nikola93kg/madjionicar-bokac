import ProgramCard from '@/components/ui/ProgramCard';
import Reveal from '@/components/ui/Reveal';
import { PROGRAMS, PROGRAMS_INTRO } from '@/lib/constants';

export default function ProgramsSection() {
  return (
    <section className="bg-gradient-dark bg-center bg-cover bg-no-repeat w-full">
      <div className="container-app py-12 sm:py-16">
        <Reveal>
          <h1 className="heading-section">Programi</h1>
          <p className="mt-5 text-center font-comfortaa tracking-wide text-sm leading-6 sm:text-base sm:leading-6 lg:text-lg lg:leading-7 text-white">
            {PROGRAMS_INTRO}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 place-items-center md:grid-cols-2 lg:grid-cols-3 pb-16">
          {PROGRAMS.map((program, index) => (
            <Reveal key={index} delayMs={120 * index}>
              <ProgramCard
                image={program.image}
                title={program.title}
                description={program.description}
                className="w-full max-w-[420px]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
