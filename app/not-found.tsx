import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center bg-cream px-gutter text-center text-forest">
      <p className="label mb-6 text-forest/60">Return to sender</p>
      <h1 className="display h-xl">This postcard got <em>lost</em>.</h1>
      <Link href="/" className="mt-10 rounded-full bg-forest px-8 py-4 text-sm text-cream hover:bg-blush hover:text-forest">Back home</Link>
    </section>
  );
}
