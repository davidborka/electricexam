/* A negy vizsgafeladat: tabla-osszeallitas + referenciamegoldas.
   A megoldas huzallista: [honnan, hova, szin].
   Szinek: br = barna (fazis), bl = kek (nulla), gy = zold-sarga (PE),
           bk = fekete, gr = szurke (kapcsolt / vezerlo erek). */
(function () {
  'use strict';
  var EE = (window.EE = window.EE || {});

  function part(id, type, x, y, label, opt) {
    return { id: id, type: type, x: x, y: y, label: label, opt: opt || null };
  }

  /* ================= A feladat ========================================= */
  var A = {
    id: 'A',
    title: 'Épületvillamossági szerelés',
    subtitle: 'Lépcsőházi automata · váltókapcsolás · dugalj',
    world: [1420, 1080],
    brief:
      'Három áramkör egy Fi-relé mögött. Az 1-es világítási kört lépcsőházi ' +
      'automata kapcsolja, három helyről indítva: egy kapcsoló és két nyomógomb. ' +
      'A 2-es kör váltókapcsolás két helyről. A 3-as kör egy védőérintkezős dugalj.',
    steps: [
      'Betáplálás a Fi-relére, onnan a három kismegszakítóra. A nulla az N-sínre, a védőföld a PE-sínre.',
      'F-1 kimenete az automata L kapcsára, az N-sínről a nulla az N kapcsára.',
      'Ugyanaz az F-1 kimenet adja az állandó fázist a K1 kapcsolóra és az S1, S2 nyomógombra.',
      'Mindhárom eszköz kimenete az automata 3-as kapcsára megy - innen indul a világítás.',
      'Az automata 4-es kapcsa az E1 lámpára, a lámpa másik oldala az N-sínre.',
      'F-2 a K2 váltóra, két ér a K3 váltóra, K3 közös kapcsa az E2 lámpára.',
      'F-3 a dugalj L kapcsára, mellé a nulla és a védőföld a sínekről.'
    ],
    parts: [
      part('SUP', 'feed', 40, 60, 'Betáplálás'),
      part('FI', 'rcd', 250, 90, 'Fi-1'),
      part('F1', 'mcb', 450, 90, 'F-1'),
      part('F2', 'mcb', 550, 90, 'F-2'),
      part('F3', 'mcb', 650, 90, 'F-3'),
      part('LA', 'stair', 770, 90, 'LA-1'),
      part('NB', 'busbar', 1000, 90, 'N-sín'),
      part('PB', 'busbar', 1000, 230, 'PE-sín'),

      part('K1', 'sw1', 80, 420, 'K1'),
      part('S1', 'btn', 280, 420, 'S1'),
      part('S2', 'btn', 480, 420, 'S2'),
      part('E1', 'lamp', 720, 410, 'E1'),

      part('K2', 'sw2', 80, 650, 'K2'),
      part('K3', 'sw2', 300, 650, 'K3'),
      part('E2', 'lamp', 540, 640, 'E2'),

      part('X1', 'socket', 80, 870, 'X1')
    ],
    solution: [
      ['SUP.L1', 'FI.L1', 'br'],
      ['SUP.N', 'FI.N1', 'bl'],
      ['SUP.PE', 'PB.b0', 'gy'],
      ['FI.L2', 'F1.1', 'br'],
      ['F1.1', 'F2.1', 'br'],
      ['F2.1', 'F3.1', 'br'],
      ['FI.N2', 'NB.b0', 'bl'],

      ['F1.2', 'LA.L', 'br'],
      ['NB.b1', 'LA.N', 'bl'],
      ['F1.2', 'K1.1', 'br'],
      ['F1.2', 'S1.3', 'br'],
      ['F1.2', 'S2.3', 'br'],
      ['K1.2', 'LA.3', 'bk'],
      ['S1.4', 'LA.3', 'bk'],
      ['S2.4', 'LA.3', 'bk'],
      ['LA.4', 'E1.1', 'gr'],
      ['NB.b2', 'E1.2', 'bl'],

      ['F2.2', 'K2.P', 'br'],
      ['K2.1', 'K3.1', 'bk'],
      ['K2.2', 'K3.2', 'gr'],
      ['K3.P', 'E2.1', 'br'],
      ['NB.b3', 'E2.2', 'bl'],

      ['F3.2', 'X1.L', 'br'],
      ['NB.b4', 'X1.N', 'bl'],
      ['PB.b1', 'X1.PE', 'gy']
    ]
  };

  /* ================= B feladat ========================================= */
  var B = {
    id: 'B',
    title: 'Épületvillamossági szerelés',
    subtitle: 'Lépcsőházi automata · keresztkapcsolás · dugalj',
    world: [1420, 1080],
    brief:
      'Ugyanaz a tábla, nehezebb világítással. Az 1-es kört lépcsőházi automata ' +
      'kapcsolja két nyomógombról. A 2-es kör keresztkapcsolás: két váltó- és egy ' +
      'keresztkapcsoló, három helyről. A 3-as kör dugalj.',
    steps: [
      'Betáplálás a Fi-relére, onnan a három kismegszakítóra. Nulla az N-sínre, védőföld a PE-sínre.',
      'F-1 kimenete az automata L kapcsára, az N-sínről a nulla az N kapcsára.',
      'Ugyanez az F-1 kimenet adja az állandó fázist az S1 és S2 nyomógombra.',
      'A két gomb kimenete az automata 3-as kapcsára, az automata 4-es kapcsa az E1 lámpára.',
      'F-2 a K1 váltó közös kapcsára. K1 két érintkezője a K2 keresztkapcsoló bemenetére.',
      'A K2 két kimenete a K3 váltóra, K3 közös kapcsa az E2 lámpára.',
      'F-3 a dugalj L kapcsára, mellé a nulla és a védőföld a sínekről.'
    ],
    parts: [
      part('SUP', 'feed', 40, 60, 'Betáplálás'),
      part('FI', 'rcd', 250, 90, 'Fi-1'),
      part('F1', 'mcb', 450, 90, 'F-1'),
      part('F2', 'mcb', 550, 90, 'F-2'),
      part('F3', 'mcb', 650, 90, 'F-3'),
      part('LA', 'stair', 770, 90, 'LA-1'),
      part('NB', 'busbar', 1000, 90, 'N-sín'),
      part('PB', 'busbar', 1000, 230, 'PE-sín'),

      part('S1', 'btn', 80, 420, 'S1'),
      part('S2', 'btn', 300, 420, 'S2'),
      part('E1', 'lamp', 560, 410, 'E1'),

      part('K1', 'sw2', 80, 650, 'K1'),
      part('K2', 'swx', 300, 650, 'K2'),
      part('K3', 'sw2', 520, 650, 'K3'),
      part('E2', 'lamp', 760, 640, 'E2'),

      part('X1', 'socket', 80, 870, 'X1')
    ],
    solution: [
      ['SUP.L1', 'FI.L1', 'br'],
      ['SUP.N', 'FI.N1', 'bl'],
      ['SUP.PE', 'PB.b0', 'gy'],
      ['FI.L2', 'F1.1', 'br'],
      ['F1.1', 'F2.1', 'br'],
      ['F2.1', 'F3.1', 'br'],
      ['FI.N2', 'NB.b0', 'bl'],

      ['F1.2', 'LA.L', 'br'],
      ['NB.b1', 'LA.N', 'bl'],
      ['F1.2', 'S1.3', 'br'],
      ['F1.2', 'S2.3', 'br'],
      ['S1.4', 'LA.3', 'bk'],
      ['S2.4', 'LA.3', 'bk'],
      ['LA.4', 'E1.1', 'gr'],
      ['NB.b2', 'E1.2', 'bl'],

      ['F2.2', 'K1.P', 'br'],
      ['K1.1', 'K2.1', 'bk'],
      ['K1.2', 'K2.2', 'gr'],
      ['K2.3', 'K3.1', 'bk'],
      ['K2.4', 'K3.2', 'gr'],
      ['K3.P', 'E2.1', 'br'],
      ['NB.b3', 'E2.2', 'bl'],

      ['F3.2', 'X1.L', 'br'],
      ['NB.b4', 'X1.N', 'bl'],
      ['PB.b1', 'X1.PE', 'gy']
    ]
  };

  /* ================= C feladat ========================================= */
  var C = {
    id: 'C',
    title: 'Motorindítás frekvenciaváltóval',
    subtitle: 'Öntartás · két leállító és két indító nyomógomb',
    world: [1160, 1260],
    parts: [
      part('SUP', 'feed', 40, 40, 'Betáplálás'),
      part('Q1', 'vfd', 320, 40, 'Q-1'),
      part('F1', 'mcb3', 40, 330, 'F-1'),
      part('K1', 'contactor', 40, 550, 'K-1', {
        aux: [['13', '14', 'no'], ['21', '22', 'nc']]
      }),
      part('HK', 'mprot', 40, 900, 'HK-1'),
      part('M', 'motor', 300, 910, 'M1'),

      part('F2', 'mcb', 730, 40, 'F-2'),
      part('S1', 'btnNC', 670, 220, 'S1'),
      part('S3', 'btnNC', 830, 220, 'S3'),
      part('S2', 'btn', 670, 400, 'S2'),
      part('S4', 'btn', 830, 400, 'S4'),
      part('P', 'pilot', 670, 580, 'P', { color: 'red' }),
      part('Z', 'pilot', 810, 580, 'Z', { color: 'green' }),
      part('NB', 'busbar', 670, 750, 'N-sín'),
      part('PB', 'busbar', 670, 890, 'PE-sín')
    ],
    solution: [
      ['SUP.L1', 'Q1.L1', 'br'],
      ['SUP.N', 'Q1.N', 'bl'],
      ['SUP.PE', 'Q1.PE', 'gy'],
      ['SUP.N', 'NB.b0', 'bl'],
      ['SUP.PE', 'PB.b0', 'gy'],

      ['Q1.T1', 'F1.1a', 'br'],
      ['Q1.T2', 'F1.1b', 'bk'],
      ['Q1.T3', 'F1.1c', 'gr'],
      ['F1.2a', 'K1.1', 'br'],
      ['F1.2b', 'K1.3', 'bk'],
      ['F1.2c', 'K1.5', 'gr'],
      ['K1.2', 'HK.L1', 'br'],
      ['K1.4', 'HK.L2', 'bk'],
      ['K1.6', 'HK.L3', 'gr'],
      ['HK.T1', 'M.U1', 'br'],
      ['HK.T2', 'M.V1', 'bk'],
      ['HK.T3', 'M.W1', 'gr'],
      ['PB.b1', 'M.PE', 'gy'],

      ['SUP.L1', 'F2.1', 'br'],
      ['F2.2', 'HK.13', 'br'],
      ['HK.14', 'S1.1', 'br'],
      ['S1.2', 'S3.1', 'br'],
      ['S3.2', 'S2.3', 'br'],
      ['S3.2', 'S4.3', 'br'],
      ['S3.2', 'K1.13', 'br'],
      ['S2.4', 'K1.A1', 'br'],
      ['S4.4', 'K1.A1', 'br'],
      ['K1.14', 'K1.A1', 'br'],
      ['K1.A2', 'NB.b2', 'bl'],
      ['K1.A1', 'Z.X1', 'br'],
      ['Z.X2', 'NB.b3', 'bl'],
      ['HK.14', 'K1.21', 'br'],
      ['K1.22', 'P.X1', 'br'],
      ['P.X2', 'NB.b4', 'bl']
    ]
  };

  /* ================= D feladat ========================================= */
  var D = {
    id: 'D',
    title: 'Irányváltós motorvezérlés',
    subtitle: 'Két mágneskapcsoló · fáziscsere · kölcsönös reteszelés',
    world: [1260, 1440],
    parts: [
      part('SUP', 'feed', 40, 40, 'Betáplálás'),
      part('Q1', 'vfd', 330, 40, 'Q-1'),
      part('F1', 'mcb3', 40, 300, 'F-1'),
      part('K1', 'contactor', 40, 520, 'K-1', {
        aux: [['13', '14', 'no'], ['51', '52', 'nc'], ['81', '82', 'nc']]
      }),
      part('K2', 'contactor', 40, 840, 'K-2', {
        aux: [['13', '14', 'no'], ['51', '52', 'nc'], ['81', '82', 'nc']]
      }),
      part('HK', 'mprot', 420, 840, 'HK-1'),
      part('M', 'motor', 425, 1120, 'M1'),

      part('F2', 'mcb', 780, 40, 'F-2'),
      part('S1', 'btnNC', 700, 230, 'S1'),
      part('S2', 'btn', 860, 230, 'S2'),
      part('S3', 'btn', 1020, 230, 'S3'),
      part('P', 'pilot', 700, 410, 'P', { color: 'red' }),
      part('Z1', 'pilot', 840, 410, 'Z1', { color: 'green' }),
      part('Z2', 'pilot', 980, 410, 'Z2', { color: 'green' }),
      part('NB', 'busbar', 700, 580, 'N-sín'),
      part('PB', 'busbar', 700, 720, 'PE-sín')
    ],
    solution: [
      ['SUP.L1', 'Q1.L1', 'br'],
      ['SUP.N', 'Q1.N', 'bl'],
      ['SUP.PE', 'Q1.PE', 'gy'],
      ['SUP.N', 'NB.b0', 'bl'],
      ['SUP.PE', 'PB.b0', 'gy'],

      ['Q1.T1', 'F1.1a', 'br'],
      ['Q1.T2', 'F1.1b', 'bk'],
      ['Q1.T3', 'F1.1c', 'gr'],
      ['F1.2a', 'K1.1', 'br'],
      ['F1.2b', 'K1.3', 'bk'],
      ['F1.2c', 'K1.5', 'gr'],
      ['F1.2a', 'K2.5', 'br'],
      ['F1.2b', 'K2.3', 'bk'],
      ['F1.2c', 'K2.1', 'gr'],
      ['K1.2', 'HK.L1', 'br'],
      ['K1.4', 'HK.L2', 'bk'],
      ['K1.6', 'HK.L3', 'gr'],
      ['K2.2', 'HK.L1', 'br'],
      ['K2.4', 'HK.L2', 'bk'],
      ['K2.6', 'HK.L3', 'gr'],
      ['HK.T1', 'M.U1', 'br'],
      ['HK.T2', 'M.V1', 'bk'],
      ['HK.T3', 'M.W1', 'gr'],
      ['PB.b1', 'M.PE', 'gy'],

      ['SUP.L1', 'F2.1', 'br'],
      ['F2.2', 'HK.13', 'br'],
      ['HK.14', 'S1.1', 'br'],
      ['S1.2', 'S2.3', 'br'],
      ['S1.2', 'S3.3', 'br'],
      ['S1.2', 'K1.13', 'br'],
      ['S1.2', 'K2.13', 'br'],
      ['S2.4', 'K2.81', 'br'],
      ['K1.14', 'K2.81', 'br'],
      ['K2.82', 'K1.A1', 'br'],
      ['K1.A2', 'NB.b2', 'bl'],
      ['K1.A1', 'Z1.X1', 'br'],
      ['Z1.X2', 'NB.b3', 'bl'],
      ['S3.4', 'K1.81', 'br'],
      ['K2.14', 'K1.81', 'br'],
      ['K1.82', 'K2.A1', 'br'],
      ['K2.A2', 'NB.b4', 'bl'],
      ['K2.A1', 'Z2.X1', 'br'],
      ['Z2.X2', 'NB.b5', 'bl'],
      ['HK.14', 'K1.51', 'br'],
      ['K1.52', 'K2.52', 'br'],
      ['K2.51', 'P.X1', 'br'],
      ['P.X2', 'NB.b6', 'bl']
    ]
  };

  EE.TASKS = { A: A, B: B, C: C, D: D };
  EE.TASK_ORDER = ['A', 'B', 'C', 'D'];

  /* Palettarol hozzaadhato alkatreszek */
  EE.PALETTE = [
    'sw1', 'sw2', 'swx', 'btn', 'btnNC', 'lamp', 'pilot', 'socket',
    'busbar', 'mcb', 'mcb3', 'rcd', 'stair', 'contactor',
    'mprot', 'vfd', 'motor', 'feed'
  ];
})();
