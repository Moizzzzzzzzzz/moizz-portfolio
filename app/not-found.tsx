import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page" style={{ paddingBlock: "12vh 20vh" }}>
      <h1 className="display">This page doesn&apos;t exist.</h1>
      <p style={{ marginTop: 32 }}>
        <Link href="/" className="link">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
