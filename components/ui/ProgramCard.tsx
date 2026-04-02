import Image from 'next/image';
import Card from './Card';

interface ProgramCardProps {
  image: string;
  title: string;
  description: string;
  className?: string;
}

export default function ProgramCard({ image, title, description, className = '' }: ProgramCardProps) {
  return (
    <div className={`program-card ${className}`}>
      <Card
        className="magic-surface !p-0 w-full overflow-hidden rounded-[10px]"
        enableTilt={true}
      >
        <div className="relative w-full h-[220px] sm:h-[250px] lg:h-[300px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Card>

      <h1 className="program-card-title text-white">{title}</h1>
      <p className="program-card-description text-white">{description}</p>
    </div>
  );
}
