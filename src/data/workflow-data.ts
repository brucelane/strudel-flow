import type { AppNode } from '@/components/nodes/registry';
import { Edge } from '@xyflow/react';

// Default patch (videodromm, 2026-11-26): a one-bar funk/breakbeat groove on the beat machine (16 steps), through
// Texture (a little drive and bit crush), Filter and Space. Effects apply in this array's order, not the edges'.
const steps = (on: number[]) =>
  Array.from({ length: 16 }, (_, step) => on.includes(step));

export const initialNodes: AppNode[] = [
  {
    id: 'beats_1',
    type: 'beat-machine-node',
    position: { x: 0, y: 0 },
    data: {
      title: 'Beats',
      icon: 'Drum',
      state: 'running',
      steps: 16,
      modifiersEnabled: true,
      rows: [
        { instrument: 'bd', pattern: steps([0, 7, 10]), modifiers: {} },
        { instrument: 'sd', pattern: steps([4, 12]), modifiers: {} },
        {
          instrument: 'hh',
          pattern: steps([0, 2, 3, 4, 6, 8, 10, 11, 12, 14, 15]),
          // a roll on the last eighth
          modifiers: { 14: { type: 'modifier', value: '*2' } },
        },
        { instrument: 'clak', pattern: steps([3, 9, 13]), modifiers: {} },
      ],
    },
  },
  {
    id: 'texture_1',
    type: 'texture-node',
    position: { x: 0, y: 420 },
    data: {
      title: 'Texture',
      icon: 'Zap',
      state: 'running',
      distort: '0.6',
      crush: '10',
      fm: '0',
    },
  },
  {
    id: 'filter_1',
    type: 'lpf-node',
    position: { x: 300, y: 420 },
    data: { title: 'Filter', icon: 'Filter', state: 'running', lpf: '3200 3' },
  },
  {
    id: 'space_1',
    type: 'room-node',
    position: { x: 600, y: 420 },
    data: {
      title: 'Space',
      icon: 'CheckCheck',
      state: 'running',
      room: '0.25',
      roomsize: '2',
      roomfade: '0.5',
      roomlp: '8000',
      roomdim: '8000',
    },
  },
];

export const initialEdges: Edge[] = [
  { id: 'edge_1', source: 'beats_1', target: 'texture_1', type: 'default' },
  { id: 'edge_2', source: 'texture_1', target: 'filter_1', type: 'default' },
  { id: 'edge_3', source: 'filter_1', target: 'space_1', type: 'default' },
];
