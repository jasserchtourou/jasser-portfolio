import { FlowWalkthrough } from '@/src/components/FlowWalkthrough';

// Scenarios follow the app's real code paths: scene/Seats.tsx (raycast on instanced meshes),
// state.ts (the reducer), data.ts (prices, availability), scene/CameraRig.tsx and ui/Panels.tsx.
const scenarios = [
  {
    label: 'Open a block',
    steps: [
      { node: 'pointer', caption: 'The pointer moves over the bowl and three.js raycasts the seat meshes.' },
      { node: 'seats', caption: 'The hit instance belongs to one block’s InstancedMesh: that block is highlighted.' },
      { node: 'data', caption: 'Price for the fixture and free seats are read from the data module for the tooltip.' },
      { node: 'pointer', caption: 'A click on the block…' },
      { node: 'reducer', caption: '…dispatches focusSection: the reducer switches the app to block mode.' },
      { node: 'camera', caption: 'The camera rig gets a new goal and eases in front of the block.' },
      { node: 'panels', caption: 'The seat-map panel opens for the same block.' },
    ],
  },
  {
    label: 'Best 2 together',
    steps: [
      { node: 'panels', caption: '“Best 2 together” is pressed in the seat-map panel.' },
      { node: 'data', caption: 'Rows around the middle are searched first for the most central run of 2 free seats.' },
      { node: 'reducer', caption: 'addSeats puts them in the cart, at most 6 tickets per order.' },
      { node: 'seats', caption: 'Their instance colours turn gold in 3D, with markers above them.' },
      { node: 'panels', caption: 'The 2D map and the cart update from the same state, with the total and fees.' },
    ],
  },
  {
    label: 'Switch fixture',
    steps: [
      { node: 'panels', caption: 'Another fixture is chosen in the top bar.' },
      { node: 'reducer', caption: 'setMatch changes the selected fixture.' },
      { node: 'data', caption: 'Availability is regenerated with a seeded hash: the same on every reload.' },
      { node: 'seats', caption: 'Every seat colour and the crowd are recomputed for the new fixture.' },
      { node: 'camera', caption: 'Champions League nights add the star light show; prices follow the fixture.' },
    ],
  },
];

const box = 'rounded-xl border border-line/10 bg-raised/70 px-4 py-3 text-center';
const kicker = 'block font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent-soft';

function Node({ id, k, name, file }) {
  return (
    <div data-node={id} className={box}>
      <span className={kicker}>{k}</span>
      <span className="mt-1 block font-medium">{name}</span>
      <span className="mt-0.5 block font-mono text-[11px] text-subtle">{file}</span>
    </div>
  );
}

export function ArenaFlow() {
  return (
    <FlowWalkthrough scenarios={scenarios} label="Three interactions traced through the seat finder’s code.">
      <div className="grid gap-4 md:grid-cols-[0.9fr_1fr_1fr] md:items-center md:gap-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          <Node id="pointer" k="Input" name="Pointer & keys" file="mouse · Esc" />
          <Node id="panels" k="UI" name="Panels & checkout" file="ui/Panels.tsx" />
        </div>

        <div className="rounded-2xl border border-dashed border-line/20 bg-panel/60 p-4">
          <p className="text-center font-display font-semibold">App state</p>
          <div className="mt-3 space-y-2.5">
            <div data-node="reducer" className="rounded-lg border border-accent/30 bg-ink/60 px-3 py-2.5 text-center text-sm">
              Reducer · every transition
              <span className="mt-0.5 block font-mono text-[11px] text-subtle">state.ts</span>
            </div>
            <div data-node="data" className="rounded-lg border border-accent/30 bg-ink/60 px-3 py-2.5 text-center text-sm">
              Blocks, prices, availability
              <span className="mt-0.5 block font-mono text-[11px] text-subtle">data.ts · sample data</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          <Node id="seats" k="3D scene" name="72 instanced blocks" file="scene/Seats.tsx" />
          <Node id="camera" k="3D scene" name="Camera rig & atmosphere" file="scene/CameraRig.tsx" />
        </div>
      </div>
    </FlowWalkthrough>
  );
}
