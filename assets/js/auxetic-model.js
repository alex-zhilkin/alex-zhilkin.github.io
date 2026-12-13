// A rotating-square lattice in reduced units. Corners with the same grid
// address are a single particle. Adjacent squares pivot about this hinge.
export const columns = 10, rows = 6;
export const initial = [], cells = [];
const top = [], bottom = [];
const tilt = 0.35;
const ids = new Map();
function corner(i, j, x, y) {
  const key = i + "," + j;
  if (!ids.has(key)) {
    ids.set(key, initial.length);
    initial.push({ x: i - columns + x, y: j - rows + y });
  }
  return ids.get(key);
}

for (let r = 0; r < rows; r++) {
  for (let c = 0; c < columns; c++) {
    const i = 2 * c + 1, j = 2 * r + 1;
    const b = (r + c) % 2 ? -tilt : tilt;
    const vertices = [
      corner(i + 1, j, 0, b), corner(i, j + 1, -b, 0),
      corner(i - 1, j, 0, -b), corner(i, j - 1, b, 0)
    ];
    cells.push(vertices);
    if (r === rows - 1) top.push(vertices[1] + 1);
    if (r === 0) bottom.push(vertices[3] + 1);
  }
}

export const maxPercent = 18;
export const stepsPerPercent = 600;
export const settleSteps = 3000;
const dt = 0.002;
export function drive(direction) {
  const speed = direction * rows / (100 * dt * stepsPerPercent);
  return ['velocity top set NULL ' + (-speed) + ' NULL units box',
          'velocity bottom set NULL ' + speed + ' NULL units box'];
}

export function setup() {
  const radius = Math.hypot(1, tilt);
  const commands = [
    '# Rotating squares with free lateral boundaries. Use one MPI rank.',
    'clear', 'units lj', 'dimension 2', 'boundary f f p', 'atom_style bond',
    'region domain block -14 14 -10 10 -0.5 0.5 units box',
    'create_box 1 domain bond/types 2 extra/bond/per/atom 6 extra/special/per/atom 100',
    'mass 1 1',
    ...initial.map(p => 'create_atoms 1 single ' + p.x + ' ' + p.y + ' 0 units box'),
    'bond_style harmonic',
    'bond_coeff 1 500 ' + Math.SQRT2 * radius,
    'bond_coeff 2 500 ' + 2 * radius,
    'pair_style zero 3.5', 'pair_coeff * *',
    'neighbor 0.4 bin', 'neigh_modify every 1 delay 0 check yes'
  ];
  for (const v of cells) {
    // Four edges plus two internal braces keep each tile nearly square.
    for (let i = 0; i < 4; i++) {
      commands.push('create_bonds single/bond 1 ' + (v[i]+1) + ' ' + (v[(i+1)%4]+1) + ' special no');
    }
    for (let i = 0; i < 2; i++) {
      commands.push('create_bonds single/bond 2 ' + (v[i]+1) + ' ' + (v[i+2]+1) + ' special no');
    }
  }
  commands[commands.length - 1] = commands.at(-1).replace('special no', 'special yes');
  return commands.concat([
    'group top id ' + top.join(' '), 'group bottom id ' + bottom.join(' '),
    'group grips union top bottom',
    'fix integrate all nve', 'fix damp all viscous 1.0',
    'fix slide grips setforce NULL 0 0', 'fix plane all enforce2d',
    'timestep ' + dt, 'thermo 600', 'run 0'
  ]).join('\n');
}

export function coordinates({ count, ids, positions }) {
  if (count !== initial.length) throw new Error("Missing lattice particles");
  const points = new Array(count);
  for (let i = 0; i < count; i++) {
    points[ids[i]-1] = { x: positions[3*i], y: positions[3*i+1] };
  }
  return points;
}

export function measure(points) {
  const xs = points.map(p => p.x), ys = points.map(p => p.y);
  const ex = (Math.max(...xs) - Math.min(...xs)) / (2*columns) - 1;
  const ey = (Math.max(...ys) - Math.min(...ys)) / (2*rows) - 1;
  return { ex, ey, ratio: Math.abs(ey) < 0.00999 ? null : -ex/ey };
}

export function cycleInput() {
  return [
    setup(),
    'variable width equal bound(all,xmax)-bound(all,xmin)',
    'variable height equal bound(all,ymax)-bound(all,ymin)',
    'thermo_style custom step v_width v_height ebond',
    'dump trajectory all custom 120 auxetic.lammpstrj id type x y z',
    ...drive(1), 'run ' + maxPercent * stepsPerPercent,
    ...drive(0), 'run ' + settleSteps,
    ...drive(-1), 'run ' + maxPercent * stepsPerPercent,
    ...drive(0), 'run ' + settleSteps
  ].join('\n') + '\n';
}
