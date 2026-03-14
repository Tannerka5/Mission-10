export default function Header() {
  return (
    <header className="bg-navy text-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <p className="font-body text-amber text-sm font-semibold tracking-widest uppercase mb-4">
          Fournier Bowling League
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Bowling League
          <br />
          Directory
        </h1>
        <div className="w-20 h-1.5 bg-amber rounded-full mt-6 mb-4" />
        <p className="text-white/70 text-lg max-w-md font-body">
          Team roster for the <span className="text-amber font-semibold">Marlins</span> and{" "}
          <span className="text-amber font-semibold">Sharks</span>.
        </p>
      </div>
    </header>
  );
}
