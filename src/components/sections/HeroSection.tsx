import Image from 'next/image';

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[24vh] items-center justify-center overflow-hidden bg-white px-6 pb-16 pt-40 md:pb-28 md:pt-52 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,27,45,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,27,45,0.06)_1px,transparent_1px)] bg-[size:32px_32px] md:bg-[size:48px_48px]" />

      <h1 className="sr-only">Portfolio Martina</h1>

      <div className="relative mx-auto w-full max-w-sm md:max-w-lg">
        <Image
          src="/images/banner.png"
          alt="Portfolio Martina"
          width={920}
          height={320}
          priority
          className="mx-auto h-auto w-full"
        />
      </div>
    </section>
  );
}
