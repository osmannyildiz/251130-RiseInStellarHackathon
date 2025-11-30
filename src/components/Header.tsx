export function Header() {
  return (
    <header className="my-12">
      <h1 className="h-64 w-64 -rotate-12 rounded-full bg-radial from-pink-700 to-amber-700">
        <div className="ml-10 pt-1 text-8xl leading-19 font-bold">Gas</div>
        <div className="ml-16 text-6xl leading-19 font-bold">Me</div>
        <div className="ml-8 text-9xl leading-19 font-bold">Up!</div>
      </h1>

      <button
        type="button"
        className="mx-auto mt-12 block rounded-md bg-linear-to-r from-cyan-500 to-blue-500 px-4 py-2 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10"
      >
        Connect Wallet
      </button>
    </header>
  );
}
