import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4">
      <div className="text-center">
        <h2 className="text-white text-3xl md:text-2xl font-amatic mb-6">Greška</h2>
        
        {/* YouTube embed matching original */}
        <div className="flex justify-center mb-8">
          <iframe
            width="350"
            height="350"
            src="https://www.youtube.com/embed/PpW7J7IXJQM?&autoplay=1"
            title="404 Video"
            className="rounded-full opacity-80"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p className="text-white text-xl md:text-lg font-comfortaa mb-8">
          Ne možemo da pronađemo stranicu
        </p>

        <Link
          href="/"
          className="inline-block bg-primary hover:bg-primary-dark text-white font-amatic text-xl px-6 py-3 rounded-3xl transition-colors no-underline"
        >
          nazad
        </Link>
      </div>
    </div>
  );
}
