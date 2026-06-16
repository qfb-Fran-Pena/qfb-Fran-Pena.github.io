// Sandbox preparado (simulado, sin datos de pacientes reales).
// Conteos agregados de reportes por par fármaco–evento, estilo FAERS.
// 'known' = verdad conocida para fines didácticos (1 = señal establecida).
window.SANDBOX = {
  total_reports: 48230,
  pairs: [
    {drug:"Hepatozol",   event:"Lesión hepática",        a:142, b:980,  c:310,  d:46798, known:1},
    {drug:"Hepatozol",   event:"Náusea",                 a:88,  b:1034, c:5200, d:41908, known:0},
    {drug:"Cardiolex",   event:"Prolongación QT",        a:64,  b:1210, c:190,  d:46766, known:1},
    {drug:"Cardiolex",   event:"Cefalea",                a:120, b:1154, c:6100, d:40856, known:0},
    {drug:"Neurofen-X",  event:"Síndrome serotoninérgico",a:39, b:820,  c:95,   d:47276, known:1},
    {drug:"Neurofen-X",  event:"Mareo",                  a:160, b:699,  c:7300, d:40071, known:0},
    {drug:"Gluconil",    event:"Acidosis láctica",       a:27,  b:640,  c:140,  d:47423, known:1},
    {drug:"Gluconil",    event:"Diarrea",                a:210, b:457,  c:8100, d:39463, known:0},
    {drug:"Respira-D",   event:"Broncoespasmo",          a:18,  b:520,  c:260,  d:47432, known:0},
    {drug:"Respira-D",   event:"Tos",                    a:95,  b:443,  c:4300, d:43392, known:0},
    {drug:"Dermaclear",  event:"Síndrome Stevens-Johnson",a:31, b:410,  c:58,   d:47731, known:1},
    {drug:"Dermaclear",  event:"Prurito",                a:140, b:301,  c:9200, d:38589, known:0},
    {drug:"Osteoval",    event:"Fractura atípica",       a:22,  b:380,  c:210,  d:47618, known:1},
    {drug:"Osteoval",    event:"Dolor articular",        a:175, b:227,  c:7600, d:40228, known:0},
    {drug:"Inmunova",    event:"Reacción anafiláctica",  a:14,  b:290,  c:180,  d:47746, known:0},
    {drug:"Inmunova",    event:"Fatiga",                 a:130, b:174,  c:9500, d:38426, known:0},
    {drug:"Gastropan",   event:"Hemorragia digestiva",   a:41,  b:512,  c:240,  d:47437, known:1},
    {drug:"Gastropan",   event:"Estreñimiento",          a:88,  b:465,  c:6800, d:40877, known:0},
    {drug:"Tensiocalm",  event:"Hipotensión",            a:53,  b:610,  c:430,  d:47137, known:0},
    {drug:"Tensiocalm",  event:"Edema",                  a:36,  b:627,  c:3900, d:43667, known:0}
  ]
};
