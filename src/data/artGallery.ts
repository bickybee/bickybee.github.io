export type Artwork = {
  src: string;
  alt: string;
  caption: string;
};

export type ArtworkGallery = {
  title: string;
  artworks: Artwork[];
};

export const ART_GALLERIES: ArtworkGallery[] = [
  {
    title: 'Digital Work',
    artworks: [
      {
        src: '/media/art/tastys.png',
        alt: "A fruit snack packaging illustration featuring cute, anthropomorphic fruit, for a brand called Tasty's.",
        caption: "Vector illustration mock-up for Tasty's Fruit Snacks.",
      },
      {
        src: '/media/art/lilywise.png',
        alt: 'A portrait illustration of a female island druid, with flowers and twigs in her hair.',
        caption: 'A tropical island druid, Lilywise.',
      },
      {
        src: '/media/art/jack-transparent.png',
        alt: 'A storybook illustration of Jack and the Beanstalk, if the characters were bugs.',
        caption: 'A storybook illustration of Jack and the Beanstalk, if the characters were bugs.',
      },
      {
        src: '/media/art/bard.png',
        alt: 'An illustration of a friendly bard, rendered cartoonishly.',
        caption: 'A blobby and mythical bard.',
      },
      {
        src: '/media/art/char1.jpg',
        alt: 'A full-body rendering of a female scuba-diver floating under the water, wearing non-realistic scuba gear.',
        caption: 'Scuba-diving scientist character concept.',
      },
      {
        src: '/media/art/bun-tringles.jpg',
        alt: 'A graphic illustration of 3 simplified rabbits.',
        caption: 'Exploring shapes through vector bunnies.',
      },
    ],
  },
  {
    title: 'Murals',
    artworks: [
      {
        src: 'media/art/camusleon.jpeg',
        alt: "mural",
        caption: "mural",
      },
      {
        src: '/media/art/tea-collage.png',
        alt: "A mural of a cyborg's face on an electrical box.",
        caption: 'Time for Tea! For Bell Box Murals in Toronto.',
      },
      {
        src: '/media/art/sheep1.jpg',
        alt: 'A mural of teacups on an electrical box.',
        caption: 'Do Androids Dream of Electric Sheep? For StreetARToronto.',
      },
    ],
  },
  {
    title: 'Sketches & Figure Drawings',
    artworks: [
      {
        src: '/media/art/longpose.jpg',
        alt: 'A figure drawing.',
        caption: 'Long-pose figure drawing in colour pencil.',
      },
      {
        src: '/media/art/orangey.png',
        alt: 'A figure drawing.',
        caption: 'Figure drawing in colour pencil.',
      },
      {
        src: '/media/art/ceramic.png',
        alt: 'A figure drawing.',
        caption: 'Figure drawing in colour pencil.',
      },
      {
        src: '/media/art/nap.png',
        alt: 'A figure drawing.',
        caption: 'Figure drawing in colour pencil.',
      },
      {
        src: '/media/art/multicolor.png',
        alt: 'A figure drawing.',
        caption: 'Figure drawing in multicolour pencil.',
      },
      {
        src: '/media/art/cottage.png',
        alt: 'A drawing of a woman sitting in a chair facing a lake, drawn from behind the woman.',
        caption: 'Kawartha Lakes, Ontario.',
      }
    ],
  },
];
