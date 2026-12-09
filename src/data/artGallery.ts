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
    title: 'Digital Illustration',
    artworks: [
      {
        src: '/media/art/tastys.png',
        alt: "A fruit snack packaging illustration featuring cute, anthropomorphic fruit, for a brand called Tasty's.",
        caption: "Vector-art packaging illustration mock-up.",
      },
      {
        src: '/media/art/lilywise.png',
        alt: 'A portrait illustration of a female island druid, with flowers and twigs in her hair.',
        caption: 'Portrait of a tropical island druid, Lilywise.',
      },
      {
        src: '/media/art/bard.png',
        alt: 'An illustration of a friendly bard, rendered cartoonishly.',
        caption: 'A blobby and mythical bard.',
      },
      {
        src: '/media/art/jack-transparent.png',
        alt: 'A storybook illustration of Jack and the Beanstalk, if the characters were bugs.',
        caption: 'A picture-book illustration of Jack and the Beanstalk, if the characters were bugs.',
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
      {
        src: '/media/art/acorn-girl.jpg',
        alt: '',
        caption: ''
      },
      {
        src: '/media/art/coloring-page.png',
        alt: 'A parade of cartoon sun characters holding up a banner and playing music, as a coloring page.',
        caption: 'A birthday coloring page.',
      }
    ],
  },
  {
    title: 'Murals',
    artworks: [
      {
        src: 'media/art/camusleon-2.jpg',
        alt: "An 80s themed mural featuring tennis balls and cameleons painted on a vintage locker.",
        caption: "Theatre set piece for CamusLeon.",
      },
      {
        src: '/media/art/sheep1.jpg',
        alt: 'A mural of teacups on an electrical box.',
        caption: 'Do Androids Dream of Electric Sheep? For StreetARToronto.',
      },
      {
        src: '/media/art/tea-collage.png',
        alt: "A mural of a cyborg's face on an electrical box.",
        caption: 'Time for Tea! For Bell Box Murals in Toronto.',
      },
      {
        src: 'media/art/squiggle.jpg',
        alt: "mural",
        caption: "Squiggle mural. For StreetARToronto.",
      },
      {
        src: 'media/art/rouen.jpg',
        alt: "mural",
        caption: "Spray-paint doodle, at the Rouen community wall in Montreal.",
      }
    ],
  },
  {
    title: 'Life Drawing',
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
        src: '/media/art/toons.png',
        alt: 'A figure drawing.',
        caption: 'Costumed figure drawing in colour pencil.',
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
        src: '/media/art/figure1.png',
        alt: 'A figure drawing.',
        caption: 'Figure drawing in conte.',
      },
      // {
      //   src: '/media/art/small-fig.png',
      //   alt: 'A figure drawing.',
      //   caption: 'Figure drawing in colour pencil.',
      // },
    ],
  },
  // {
  //   title: 'Traditional Media & Sketches',
  //   artworks: [
  //     {
  //       src: '/media/art/space-lady.png',
  //       alt: '',
  //       caption: ''
  //     },
  //     {
  //       src: '/media/art/squigglebot.gif',
  //       alt: 'A robot made of squiggles.',
  //       caption: 'A robot made of squiggles.',
  //     },
  //     {
  //       src: '/media/art/cottage.png',
  //       alt: 'A drawing of a woman sitting in a chair facing a lake, drawn from behind the woman.',
  //       caption: 'Kawartha Lakes, Ontario.',
  //     },
  //     {
  //       src: '/media/art/chair.png',
  //       alt: '',
  //       caption: '',
  //     },
  //   ],
  // },
];
