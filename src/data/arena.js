// Allianz Arena Seat Finder case study. Every statement comes from the project's README or its
// source (app/src in github.com/jasserchtourou/fcb_allianz_arena_app). The counts were read from
// the app's own data module (scripts/record-arena-demo.mjs prints them). Nothing is extrapolated.
// It is an unofficial fan project: fixtures, prices and availability are sample data.

export const arenaRepo = 'https://github.com/jasserchtourou/fcb_allianz_arena_app';

export const arena = {
  title: 'Allianz Arena Seat Finder',
  tagline: 'Pick a seat in 3D, see the view from it, check out.',
  lede: 'A fan-made 3D ticketing demo. Fly around a stylised Allianz Arena at night, open any block, pick seats in 3D or on a 2D seat map, preview the view from your exact seat and run through a demo checkout that issues e-tickets.',
  disclaimer:
    'Unofficial fan project. Fixtures, block numbers, prices and availability are invented sample data, the stadium is procedural geometry rather than the official seating plan, no payment is taken and ticket codes are decorative. Not affiliated with FC Bayern München AG or Allianz Arena München Stadion GmbH.',
  stack: ['React 18', 'TypeScript', 'Vite', 'three.js', 'React Three Fiber', 'drei', 'postprocessing'],
  metrics: [
    { value: 8472, label: 'instanced, individually selectable seats' },
    { value: 72, label: 'blocks: 3 tiers × 24 sectors' },
    { value: 6, label: 'tickets per order, at most' },
    { value: 3, label: 'sample fixtures, each with its own prices and availability' },
  ],
  video: { src: '/videos/arena-demo.mp4', poster: '/images/arena/poster.webp', duration: '1:14' },
  problem: {
    title: 'A seat is a view, not a number.',
    body: [
      'Buying a stadium ticket usually means choosing a block from a flat plan and hoping the view is good. The questions a fan actually has (what will I see, what does it cost, are there two seats together) are spread over several screens or not answered at all.',
      'This project explores the other end: start from the stadium itself, keep price and availability one hover away, and let the buyer sit in the seat before paying for it.',
    ],
    pillars: [
      { title: 'See it', body: 'The whole bowl in 3D, with the price and free seats of a block shown on hover.' },
      { title: 'Choose it', body: 'Fly into a block and pick seats in 3D or on a 2D map, or let “best N together” find them.' },
      { title: 'Sit in it', body: 'A first-person view from any seat before it goes in the cart.' },
    ],
  },
  features: [
    {
      shot: 'hover',
      kicker: 'Block picker',
      title: 'Every block is one hover away.',
      body: 'The overview orbits a 3-tier bowl. Hovering a block shows its stand, tier, price for the selected fixture and how many seats are still free; clicking it flies the camera in.',
      points: ['Availability changes per fixture', 'The camera auto-rotates until you hover', 'Drag to orbit, scroll to zoom'],
      alt: 'The 3D arena at night with a tooltip over block 319: Main Stand, upper tier, 102 €, 90 free',
    },
    {
      shot: 'block',
      kicker: 'Seat map',
      title: 'Pick seats in 3D or on the map.',
      body: 'Inside a block, seats are clickable in the scene and on a 2D seat map that stays in sync. “Best N together” searches the rows around the middle of the block first and picks the most central run of free seats; seats in the cart get gold markers.',
      points: ['Up to 6 tickets per order', 'Sold, available, in cart and yours, each in its own colour', 'Running total with service fees'],
      alt: 'Block 319 seat map with two seats in the cart, gold markers above them in 3D and the cart panel',
    },
    {
      shot: 'pov',
      kicker: 'View from seat',
      title: 'Sit in the seat before you buy it.',
      body: 'Any seat opens a first-person view at its exact position, facing the pitch. Moving the mouse looks around; the seat can be added or removed from the cart from right there.',
      points: ['Works for any seat, not just the ones in the cart', 'Esc goes back one level'],
      alt: 'First-person view from block 319, row 5, seat 8 over the pitch and the opposite stand',
    },
    {
      shot: 'tickets',
      kicker: 'Checkout',
      title: 'Details, payment (demo), e-tickets.',
      body: 'A three-step checkout ends with one e-ticket per seat. Bought seats turn blue (“yours”) in the stadium for that fixture, so the block now shows them as taken by you.',
      points: ['No payment is taken', 'Ticket codes are decorative and marked “demo · not valid”'],
      alt: 'Two demo e-tickets for FC Bayern vs Real Madrid, block 319, row 5, seats 8 and 9',
    },
  ],
  engineering: [
    {
      title: 'A stadium from one equation',
      body: 'Tiers, facade and roof are superellipses, |x/a|ⁿ + |z/b|ⁿ = 1: n = 4 for the bowl, 2.6 for the rounder facade. Each curve is parameterised by arc length (a 4,096-sample table and a binary search), so seats are evenly spaced around the corners and every layer lines up.',
    },
    {
      title: 'One draw call per block',
      body: 'Each of the 72 blocks is a single InstancedMesh. Seat states are per-instance colours, and the instance id from a raycast maps straight back to a seat, so hover and click stay cheap with thousands of seats on screen.',
    },
    {
      title: 'Every transition in one reducer',
      body: 'Overview, block, view from seat and checkout are modes of one state object. A single reducer handles every transition: focus a block, toggle a seat, best N together, switch fixture, purchase. The 3D scene and the panels only render from it.',
    },
    {
      title: 'Stable sample data',
      body: 'Availability is generated with a seeded hash per fixture, block and seat, so it is the same on every reload. Seats sell in small clusters rather than as noise, and demand differs per stand and per fixture.',
    },
    {
      title: 'A camera that tells the story',
      body: 'The app opens with a 4.6-second sweep of about 110° from outside the facade up to the overview. Moves between views ease exponentially toward their target, and with reduced motion enabled the camera snaps instead of flying.',
    },
    {
      title: 'Atmosphere without assets',
      body: 'Facade, crowd, flags, the Südkurve banner, LED boards and the Fröttmaning surroundings (U6 station, A9/A99 with moving traffic, the wind turbine) are procedural geometry and generated canvas textures, finished with bloom and a vignette.',
    },
  ],
  nextSteps: [
    'A live inventory and pricing API instead of the sample data module',
    'Seat holds with expiry while a buyer checks out',
    'A real payment provider such as Stripe',
    'User accounts and order history',
    'An officially licensed stadium model and brand assets',
  ],
};
