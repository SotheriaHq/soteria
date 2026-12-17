import Image from 'next/image';

const assets = {
  filani: {
    src: '/images/aru/filani-runway.webp',
    width: 407,
    height: 538,
    alt: 'A model wearing Ebi’s Line’s cream and blue Filani design on a runway',
    caption: 'Filani by Ebi’s Line · ARu Runway',
  },
  catalog: {
    src: '/images/aru/ebis-line-catalog.jpg',
    width: 596,
    height: 590,
    alt: 'Ebi’s Line’s public catalog on the ARu website, showing the brand’s design cards',
    caption: 'Ebi’s Line · Public catalog on ARu',
  },
};

export function AruFigure({kind = 'filani'}) {
  const {caption, ...image} = assets[kind];
  return (
    <figure className={`aru-figure aru-figure-${kind}`}>
      <Image {...image} unoptimized />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
