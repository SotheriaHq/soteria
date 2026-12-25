import Image from 'next/image';

// Approved product wordmark, unchanged in its native purple. Soteria controls stay green.
export function AruWordmark() {
  return <Image src="/images/aru/aru-wordmark.png" alt="ARu" width={720} height={272} className="aru-wordmark" unoptimized/>;
}

export function AruEditorial() {
  return <figure className="aru-editorial">
    <div className="aru-editorial-media">
      <picture>
        <source type="image/webp" srcSet="/images/aru/lagos-atelier-640.webp 640w, /images/aru/lagos-atelier-1024.webp 1024w, /images/aru/lagos-atelier-1400.webp 1400w" sizes="(max-width: 767px) 92vw, (max-width: 1400px) 51vw, 680px"/>
        <Image src="/images/aru/lagos-atelier-1400.webp" alt="Illustration of a Nigerian fashion designer and a client discussing indigo and ivory aso-oke couture in a contemporary Lagos studio" width={1400} height={1120} unoptimized/>
      </picture>
    </div>
    <figcaption>Illustrative fashion editorial</figcaption>
  </figure>;
}

export function AruRunwayProof() {
  return <figure className="aru-runway-proof">
    <h2>A look in Runway</h2>
    <div className="aru-runway-media">
      <Image src="/images/aru/filani-runway.webp" width={407} height={538} alt="ARu Runway preview featuring a model wearing Ebi’s Line’s cream and blue Filani design" unoptimized/>
    </div>
    <figcaption><strong>Filani by Ebi’s Line</strong><span>Authentic product preview capture</span></figcaption>
  </figure>;
}
