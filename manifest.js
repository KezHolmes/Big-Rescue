/* =========================================================
   WORLD MANIFEST - the only list you edit to add a world.
   Each world is one self-contained file that calls
   MBR.registerWorld({...}). Worlds unlock in 'order'.
   To add World 7: copy a world file, give it a new id and
   order:7 (and move Legends to order:8), then list it here.
   ========================================================= */
MBR.loadWorlds([
  'worlds/common.js',
  'worlds/w1-porthcawl.js',
  'worlds/w2-cardiff.js',
  'worlds/w3-brecon.js',
  'worlds/w4-navy.js',
  'worlds/w5-follyfarm.js',
  'worlds/w6-vroom.js',
  'worlds/legends.js'
]);
