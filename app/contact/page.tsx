const HomePage = () => {
  return (
    <div className="text-center">
      <img
        src="/hero.jpg"
        alt="Home Banner"
        className="rounded-2xl shadow-md mx-auto mb-6"
      />
      <h2 className="text-3xl font-bold mb-2">Welcome to Home</h2>
      <p className="text-lg text-gray-600">
        This is the homepage built with Next.js 15 + TypeScript + Tailwind.
      </p>
    </div>
  );
};

export default HomePage;
