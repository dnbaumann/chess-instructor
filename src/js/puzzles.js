// Tactics puzzles from real games, chosen from the Lichess puzzle database (https://database.lichess.org/#puzzles, CC0).
// Each row: puzzle id, difficulty, position, moves. The first move is the opponent's; the student answers it.
export const THEMES = [
  { id: 'fork', name: 'Forks', about: 'One piece attacks two at once.', tell: 'A fork: one piece attacks two things at once, and only one can be saved.' },
  { id: 'pin', name: 'Pins', about: 'A piece cannot move without exposing a better one.', tell: 'A pin: the pinned piece cannot move without exposing something more valuable behind it.' },
  { id: 'skewer', name: 'Skewers', about: 'Attack a big piece and win the one behind it.', tell: 'A skewer: the valuable piece in front has to move, and the one behind it falls.' },
  { id: 'discovered', name: 'Discovered attacks', about: 'Move one piece to unleash another.', tell: 'A discovered attack: moving one piece opens a line for the piece behind it.' },
  { id: 'defender', name: 'Remove the defender', about: 'Take or lure away the piece doing the guarding.', tell: 'Removing the defender: once the guard is gone or lured away, what it protected falls.' },
  { id: 'mate1', name: 'Checkmate in one', about: 'Spot the finish straight away.', tell: 'Before each move, look at every check. One of them may be mate.' },
  { id: 'mate2', name: 'Checkmate in two', about: 'Force the king into a mating pattern.', tell: 'Forcing moves, checks above all, leave the king no time to escape.' },
];
const ROWS = {
fork: `
01Vbe|653|2r5/3Qnk1p/8/4B2b/Pp2p3/1P2P3/5PPP/3R2K1 w - - 3 32|d1d6 c8c1 d6d1 c1d1 d7d1 h5d1
10caO|661|1r2r1k1/p4pp1/1p1p1q1p/3Pp3/P1P1Pn2/2Q2NP1/5P1P/1R2RbK1 w - - 0 23|e1f1 f4e2 g1g2 e2c3
0dzKR|679|3q1r2/rp4pk/p2ppn1p/2p5/2P1PN2/P2P3P/1P4P1/R1Q2RK1 b - - 0 18|e6e5 f4e6 d8e8 e6f8
0S99e|689|6k1/3B1r1p/1p4p1/4Q1K1/5PP1/4P3/7q/8 b - - 0 46|f7d7 e5e8 g8g7 e8d7
0NsEB|690|3r4/6R1/4pk2/1p6/p4P1n/P1Pp1P2/1P1K4/6R1 w - - 5 37|g7h7 h4f3 d2e3 f3g1
0WCKY|705|8/p7/4k3/1pRp1bp1/3P4/1P3P2/Pn2KP2/8 w - - 3 33|c5b5 f5d3 e2d2 d3b5
0vFsf|712|8/4p1k1/p5P1/1p2Pb1P/3n4/1P6/P1P5/2K3R1 w - - 1 35|c2c3 d4e2 c1b2 e2g1
0m0zP|722|7k/p3b2n/2p3p1/2p1N3/4P1P1/1P6/P1P2P2/2K5 b - - 0 27|e7d6 e5f7 h8g7 f7d6
0yg5v|733|2kr3r/ppp3p1/2n5/4pp2/7P/2NP3R/PP1KQ3/8 w - - 2 25|d2c2 c6d4 c2d1 d4e2
0CaO8|740|8/2p3k1/6p1/1K6/5N1p/5P1P/3r2P1/8 b - - 2 53|d2d4 f4e6 g7f6 e6d4
10fpg|749|4b1R1/1p2r3/p2pP2k/7p/3N3P/4n1P1/P7/6K1 b - - 7 35|e3g4 d4f5 h6h7 f5e7
0qkdy|759|6k1/5Np1/3N1np1/p2p4/3n1P2/8/r2B2PP/3R2K1 w - - 0 25|d2c3 d4e2 g1h1 e2c3
0L7tl|772|3rr1k1/p4ppp/8/1p2P3/2pP4/P1R2NnP/6B1/3R2K1 w - - 0 27|f3g5 g3e2 g1f2 e2c3
0OJGk|780|6k1/1br4p/p3pNp1/1p1p4/P7/7P/5PP1/1R4K1 b - - 0 43|g8g7 f6e8 g7f8 e8c7
0bTLZ|789|8/p4q1k/2p4p/2P2p1b/P2PpP2/4P1QP/7K/6R1 w - - 0 38|g1b1 f7a2 g3g2 a2b1
0KjYJ|800|3r4/2p2ppp/1k2p3/2P1P3/1P2NP2/4K3/r5PP/2R5 b - - 0 32|b6b5 e4c3 b5b4 c3a2
13vZG|808|5rk1/1p1q3p/3p2pb/3Np3/1RPnP3/1p1P1PP1/6KN/3Q4 b - - 1 32|f8a8 d5f6 g8g7 f6d7
0WrTi|818|4r3/p2kr1p1/1pp2p1p/3p1P2/3PnNP1/1PP4P/P2K4/3RR3 w - - 3 28|d2d3 e4f2 d3d2 f2d1
0stMO|827|8/p7/r4n2/2p1R3/2N4P/P1P3Pk/3K4/8 w - - 5 40|e5c5 f6e4 d2e3 e4c5
00Rcs|839|3k4/ppp2p1r/4p2P/5n2/3Pp1N1/2P2K2/P1P3P1/7R w - - 0 30|f3e4 f5g3 e4f4 g3h1
0oZIY|846|2b2rk1/rp3pp1/p1ppn1q1/5N1p/PP2P3/3P1Q2/2P3PN/R6K b - - 3 23|a7a8 f5e7 g8h7 e7g6
0BZVm|856|r3k2r/pb2b1pp/5n2/1p2N3/2p5/4P3/1PP2PPP/RN2KB1R w KQkq - 0 14|a1a5 e7b4 c2c3 b4a5
0FfBg|867|r1bq2kr/ppp1n2p/6pn/4R3/2NP2P1/2P2Q1P/P4P2/4R1K1 b - - 8 24|e7c6 e5e8 g8g7 e8d8
0Gk0M|874|4r3/4P1p1/pp4np/8/2k5/4B3/4RPKP/8 w - - 0 31|e3b6 g6f4 g2f1 f4e2
0Jm4b|885|r1b1kb1r/ppp2pp1/4p1qp/8/1nPP4/6N1/PP2NPPP/2RQKB1R b Kkq - 4 10|b4a2 d1a4 c8d7 a4a2
0F8Dq|895|2rq1k2/5p2/pp3np1/3PQ1P1/4P2n/2N5/PP1K4/R7 w - - 0 26|g5f6 h4f3 d2c2 f3e5
0n3wF|905|r2qkb1r/pp1npppp/8/1B1p1b2/3P4/4P3/PP3PPP/R1BQK1NR w KQkq - 3 8|g1f3 d8a5 c1d2 a5b5
0kmzj|914|8/1R3pk1/4r3/p6p/P2n2pP/3N4/6P1/5K2 b - - 1 37|g7g6 d3f4 g6f6 f4e6
0EZaL|926|rn1q1r2/1p1b2nk/p2p2p1/3NppQ1/2P4P/6P1/PP3PB1/3RR1K1 b - - 0 23|f8e8 d5f6 d8f6 g5f6
0ysqx|934|r1b1k2r/pp3ppp/1q2p3/3pP3/1b6/1P6/PB1NQPPP/R4RK1 b kq - 0 13|b6c7 e2b5 c8d7 b5b4
0YkfG|943|8/1r3k2/3R4/3Pp3/2P5/3BK1b1/8/8 w - - 1 44|d6h6 g3f4 e3e4 f4h6
0PxBI|953|8/4r1N1/8/6k1/PP4p1/4P3/1n3KP1/2R5 w - - 4 44|a4a5 b2d3 f2e2 d3c1
0Ss64|961|4r1k1/2Q3pp/2p2pb1/1pBp1q2/1P1P4/1B3PnP/2P3P1/2R3K1 w - - 1 31|c7c6 g3e2 g1h1 e2c1
0QgLG|973|3r2k1/pp3p1p/2pPbpp1/2P5/n7/3B4/PR3PPP/4R1K1 w - - 1 25|b2b7 a4c5 b7a7 c5d3
0q7mY|983|5rk1/1Q3ppp/B2qb3/3p4/1P1N4/P7/5nPP/2R3K1 w - - 0 23|g1f2 d6f4 d4f3 f4c1
031PB|991|3r2bk/R6p/6p1/6b1/P7/7P/5PP1/2R3K1 w - - 1 40|c1c7 d8d1 g1h2 g5f4 g2g3 f4c7
0KG3k|1002|2k3r1/ppp2pqp/4b3/b7/2pN4/2P3P1/P1QN1P1P/R5K1 b - - 0 21|e6d5 c2f5 c8b8 f5d5
04wro|1010|1r4k1/1q1b3p/2pPp1pP/3nPp2/Q4P2/1P4P1/5BB1/2R3K1 w - - 5 42|c1b1 d5c3 a4a1 c3b1
0SUxT|1019|r1b2k1r/1p3pp1/pN1p1q2/3Pp2p/P3P1n1/3B1NP1/1P3nKP/R2Q1R2 w - - 0 21|f1f2 g4e3 g2g1 e3d1
0TQZV|1028|1r3k2/q6p/2Q5/p1PpP3/3P3P/4P1PK/r5B1/8 b - - 2 36|b8d8 c6f6 a7f7 f6d8
0g7Rx|1039|5r2/ppp5/4kqp1/2p1p3/3nP3/2NP4/PP3PPP/2Q2RK1 w - - 2 22|c3d5 d4e2 g1h1 e2c1
05EQi|1049|4rk2/5p1p/R5pP/8/4n3/P7/8/KR6 w - - 0 51|b1b7 e4c5 a6b6 c5b7
0PR0s|1058|3r1rk1/1p3p1p/p1n1b1pq/2Q1p3/4N3/6R1/PPP1BP1P/1K4R1 b - - 1 21|d8d5 e4f6 g8g7 f6d5
0eGJu|1068|r1bq1r2/2p2pkp/pp1p2p1/3Pp3/2P1Pn2/2NnQN1P/PP3PP1/R3KB1R w KQ - 5 15|f1d3 f4g2 e1e2 g2e3
11qD8|1078|r3rnk1/pp1b1pp1/2p4p/3p1P2/3Pq3/P6P/1PP1N1PN/R2Q1RK1 w - - 0 19|e2g3 e4e3 f1f2 e3g3
0gtgW|1088|5rk1/1p3q1p/p2p4/3Pb1p1/P3QpN1/3P2P1/1P5P/5R1K b - - 3 31|e5b2 g4h6 g8h8 h6f7
0FGEC|1098|8/pp3p1k/5q1b/2pp1P1Q/5P2/2Pnr2P/PP1N3K/R5R1 w - - 0 27|g1g2 d3f4 h5g4 f4g2
0jZFa|1106|8/b1k3r1/2p2R1p/5N2/8/1p5P/2r2P2/1K1R4 b - - 3 37|c2f2 f5g7 f2f6 g7e8 c7b6 e8f6
0zmtR|1126|r2q1rk1/4nppn/2p5/p3p2p/Np2P1N1/1P1P3P/1PP3P1/R1Q2RK1 w - - 0 20|g4e5 d8d4 f1f2 d4e5
11AlW|1136|5n2/p2Rr3/1p2P3/1P2p3/2B1Ppk1/8/P5P1/6K1 b - - 1 39|f8d7 e6d7 e7d7 c4e6 g4g3 e6d7
0F8ED|1145|r7/pp3k1r/2q2pn1/1bbp1Q2/3R2P1/6B1/P6P/1B2R2K b - - 7 36|c5d4 f5g6 f7f8 g6h7
0ULa4|1154|r2qkb1r/p4ppp/np1p4/3Pp3/8/2P2N2/PP3PPP/R1BQ1RK1 b kq - 2 12|f8e7 d1a4 d8d7 a4a6
0pvHS|1164|r2r4/p3kppp/1p2pn2/8/1R6/3R1N2/PPP2PPP/2K5 w - - 2 19|d3c3 f6d5 c3b3 d5b4
0XzGa|1174|5r1k/1p2qpp1/p1n4p/8/1P2n3/P3PN1P/Q3BPP1/2Rr2K1 w - - 0 21|c1d1 e4c3 a2b2 c3d1
0v8NA|1184|8/4R3/3p2k1/3P4/5Bp1/2n1P3/3r4/6K1 w - - 9 44|e3e4 c3e2 g1g2 e2f4
05ROq|1193|2rr2k1/5p2/pp2q1pp/2p5/P1pP4/2PQP1P1/R4PKP/1R6 w - - 0 26|d3e2 e6e4 f2f3 e4b1
07ilT|1203|r1b1k1nr/pp1p1ppp/4pq2/8/3bP3/2N3P1/PPP1QP1P/R1B1KB1R w KQkq - 0 10|f1g2 d4c3 b2c3 f6c3 e2d2 c3a1
0Qhyw|1214|r2r2k1/8/p5p1/1p1PPpqp/1P4b1/P2B2P1/5Q1P/R4R1K w - f6 0 29|e5f6 g5d5 h1g1 d5d3
0XigV|1222|1k1r3r/pp2bpp1/4p2p/nb6/3PN3/P1P1B3/1P2NPPP/1K3R1R w - - 7 20|f1e1 b5d3 b1a2 d3e4
11bPs|1231|2k2r1B/1ppb4/p7/7p/4R3/1BPP3q/PP6/4R1K1 b - - 5 32|d7c6 b3e6 h3e6 e4e6
0PeTu|1241|2r3k1/ppq2pp1/4p1p1/3pN3/n2P4/3Q2PP/5PB1/1R4K1 w - - 9 28|d3b5 a4c3 b5b7 c3b1
0p3Mp|1251|8/8/R7/3n1k1p/5p2/3KbPP1/7P/8 w - - 1 55|g3f4 d5b4 d3e3 b4a6
0PT3I|1261|2k4r/pp1q3p/3p1b2/2pP2p1/5p2/3P4/PPP1QBPP/2K1R3 b - - 0 23|d7b5 e2e6 b5d7 e6f6
03qZt|1270|2kr2r1/1pp5/2q2p2/3p3Q/Pp1P1P2/1P2P3/2P5/2KNR3 b - - 0 29|g8g2 h5h3 c8b8 h3g2
0Yu9l|1277|8/8/2N1Q3/1p1p4/k3n3/6P1/3rn1BK/8 w - - 13 52|h2h3 e4g5 h3g4 g5e6
0sqZL|1289|r1bq1rk1/pp2b1pp/2n1pn2/5pN1/3p1P2/1QP3P1/PP1P2BP/RNB1R1K1 b - - 5 11|f6d5 g5e6 c8e6 e1e6
0yIQ5|1299|1k1r3r/p1pp1p2/1p4p1/n2bP2p/1qP5/3B1NQ1/P2N1PPP/1K1RR3 w - - 1 20|b1a1 b4c3 a1b1 c3d3
0jswR|1306|r1bqk2r/pp2bppp/2n2n2/2p1p3/2B1P3/2N3N1/PPPP2PP/R1BQK2R w KQkq - 4 8|e1g1 d8d4 g1h1 d4c4
0BGOA|1319|8/1b5p/p3pkp1/6N1/1q1pP3/2b2N1P/Q4PP1/6K1 b - - 5 31|b4d6 e4e5 f6e7 e5d6
0JrWm|1327|6k1/ppr3bp/P5p1/2rPp1N1/8/7P/5PP1/1Q4K1 w - - 0 29|a6b7 c5c1 b1c1 c7c1 g1h2 c1b1
03ytg|1337|5k2/ppp2qp1/8/3p2B1/3P4/2P3nP/PPQ3P1/6K1 w - - 3 25|c2f2 f7f2 g1f2 g3e4 f2f3 e4g5
0RdUI|1347|8/2p5/4Q2k/1rPpP3/p7/1N6/PP3Pq1/2K5 b - - 4 36|h6h5 e6e8 g2g6 e8b5
07WfH|1358|r7/8/p6R/1p5n/2p1N2k/2P5/PP6/1K6 b - - 1 39|a8e8 h6h5 h4h5 e4f6 h5h4 f6e8
0S7yy|1366|8/8/1R1R3p/1p4pk/6n1/P5K1/1r6/8 w - - 2 50|d6d5 b2b3 g3g2 g4e3 g2f2 e3d5
0YgHN|1375|3b3k/3n4/2p3Q1/q1P2r2/3PB3/4P1P1/6PP/6K1 w - - 0 28|g6f5 a5e1 f5f1 e1e3 g1h1 e3e4
0qztD|1387|r1b2rk1/p4pp1/1pp4p/4n1q1/2B5/1QN1P3/PP3PPP/R4R1K b - - 1 16|c8b7 f2f4 g5e7 f4e5
0D9eS|1395|7r/pp1npk2/1q1p1b2/5p2/3P1N2/2P3P1/PP2QPP1/2KR4 b - - 6 21|f6g5 e2e6 f7e8 e6g6 e8d8 g6g5
0ISt4|1407|3q4/5k2/1p2p1p1/p1p2p2/2Q1pP2/1P6/P5PK/4R3 w - - 0 39|c4b5 d8h4 h2g1 h4e1
0G5it|1414|6k1/1R1Q3p/2p1np2/p7/2P2Pp1/2K2qP1/PP6/8 w - - 5 41|d7d3 f3d3 c3d3 e6c5 d3d4 c5b7
0QD6n|1424|r2q1knr/pp3ppp/4p3/1BbpPb2/8/5N2/PPP2PPP/R1BQK2R w KQ - 2 10|c1g5 d8a5 d1d2 a5b5
0Fnkq|1434|r4r1k/1p6/p3b1p1/q1p1P2n/1bP4R/2N5/PPQB2PP/1K5R w - - 0 23|c2g6 e6f5 g6f5 f8f5
0MwR1|1442|r4rk1/ppp2ppp/3p2q1/3N2b1/2BPPRb1/6P1/PPP4P/4RQK1 b - - 4 17|g5f4 d5e7 g8h8 e7g6
0FP1I|1452|1r3bk1/4q2p/8/5p2/r2pP3/P2Q3P/1PR3P1/K1R5 b - - 0 34|f5e4 d3g3 e7g7 g3b8
0tev5|1462|6k1/pBp3pp/5p2/1b6/3R2P1/2P3KP/Pr6/8 b - - 1 29|b2a2 b7d5 g8f8 d5a2
0h2I2|1472|3r2k1/1b4pp/p7/2p1R3/2P3P1/1P2B3/2K2R1r/8 b - - 9 33|h2h4 e3g5 h4g4 g5d8
0G5nP|1481|8/1p4p1/2p4p/p1bk4/5B2/nPK2N2/2P2PPP/8 w - - 0 28|f4c7 a3b5 c3d3 b5c7
0PCA3|1493|8/p4pk1/6p1/3Bp3/6n1/8/PQb1Kp2/8 w - - 0 36|b2c2 f2f1q e2f1 g4e3 f1e2 e3c2
0SILq|1499|5r1k/3r1p1p/5P2/5b1P/pP6/p1N5/P7/K2R1R2 w - - 5 44|c3a4 d7d1 f1d1 f5c2 d1g1 c2a4
0R1Kk|1512|2r5/2qkbp2/p2p2p1/8/1p3Nb1/8/PPPQ4/1K2R2R b - - 0 26|g4f5 e1e7 d7e7 f4d5 e7d7 d5c7
07Kpo|1521|6k1/4pr2/6Q1/3rP3/1p1p1p2/1P3P1P/P6K/8 b - - 0 33|f7g7 g6e6 g7f7 e6d5
0xtmA|1528|r1bq1rk1/pp3p2/2n4p/4p1p1/8/2P2NP1/PP2B1PP/R2Q1RK1 w - - 0 16|e2b5 d8b6 f1f2 b6b5
0yrVl|1538|8/pb6/1p1p1Rkp/3N2p1/2r1P3/8/P5PP/6K1 b - - 3 32|g6h5 g2g4 h5g4 d5e3 g4h5 e3c4
0CCny|1549|2k3rr/1pp2pR1/pbp5/4PqBp/3P4/2P5/PP2QP2/2KR4 w - - 3 21|g5f6 g8g7 f6g7 f5g5 f2f4 g5g7
07FQY|1558|2r3k1/R4ppp/1p1p1b2/1B1rpq2/P7/1P6/4QPPP/5RK1 b - - 0 21|h7h6 b5d7 f5d3 e2d3
0GcoK|1570|5r2/4bpk1/8/1b1ppqP1/3P4/P5K1/1P1B2P1/R2Q3R w - - 0 26|d1h5 f5d3 h5f3 d3d2
0045Q|1579|rnbqkb1r/pppp2pp/8/4P3/2B5/4p3/PPPP2PP/R1BQK1NR w KQkq - 0 7|d1f3 d8h4 e1d1 h4c4
0wkx0|1587|6k1/p6p/8/8/3R4/5P2/r5nP/2BK4 b - - 0 41|a2a1 d4g4 g8f7 g4g2
0UcjL|1608|5r2/p5kp/6p1/8/1PP2p1K/3Q1P1P/5r2/8 b - - 0 33|f8f5 d3d4 g7h6 d4f2
0oMw1|1616|r1bqk2r/pppp2pp/5n2/5pB1/1bPPp3/2NP4/PP3PPP/R2QKB1R b KQkq - 4 8|d7d5 d1a4 e8f7 a4b4
08Sr3|1626|r2q1rk1/pp1n1pbp/3p1np1/2pN2B1/4P3/3Q1B2/PPP2PPP/2KR3R w - - 6 13|f3g4 d7e5 d3h3 e5g4
0WP7Q|1636|r1br2k1/1p1qbppp/p1n1pn2/2p5/P1NP4/2P2N2/1P2BPPP/R1BQ1RK1 b - - 3 12|c5d4 c4b6 d7e8 b6a8
05ovL|1648|r3r1k1/1bp2p2/1p4pp/p3n3/Pb2NP1q/1P1P4/2P1Q1BP/B2R1RK1 b - - 0 22|e5g4 e2g4 h4g4 e4f6 g8f8 f6g4 b7g2 g1g2
0Sfnx|1653|5rk1/6p1/p3p1q1/1p2P1Qp/1Pp2p1P/P1B3K1/8/3R4 w - - 0 33|g3f3 g6c2 d1d7 c2c3
12FOq|1663|r1bq1rk1/1p1nbppp/p3pn2/8/3NNB2/6P1/PPP2PBP/R2Q1RK1 w - - 3 11|d1e2 e6e5 e4f6 e7f6 d4e6 f7e6
0MI3p|1673|rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/2P1PP2/PP1N2PP/R1BQKBNR b KQkq - 1 5|c8a6 f1a6 b8a6 d1a4 d8d7 a4a6
0cyJt|1683|r3r1k1/pp3ppp/2n5/3N4/4n2q/1NPR3P/PP3PP1/R2Q2K1 w - - 5 23|d1f3 c6e5 f3f4 h4f4
0ilD3|1694|r2q1rk1/pp4np/2p3p1/3pQ1Nb/8/6PP/PP3P2/R3RBK1 b - - 2 21|f8f5 e5g7 g8g7 g5e6 g7f6 e6d8
0FRXk|1714|2rr4/2q1kp2/p3pNp1/1p1P2Pp/1n5P/4QP2/PP6/1K1R2NR w - - 1 26|g1e2 c7c2 b1a1 c2d1 h1d1 b4c2 a1b1 c2e3
0Zmzr|1725|4r1k1/3q1ppp/8/p3P1N1/PpPpB3/1P2b2r/4Q1K1/4RR2 b - - 3 29|e3g5 e4f5 d7c6 g2h3
0arVG|1730|r1bq1k1r/1pp5/p1n1pbQR/3pp1p1/3P4/2PB2P1/PP1N1PP1/R3K1N1 b Q - 0 15|d8e7 g6f6 e7f6 h6f6
07aKu|1743|6k1/5p1p/3p4/4qp2/1Q3B2/7P/6PK/r7 b - - 1 34|e5c5 b4b8 g8g7 b8b2 f7f6 b2a1
0842O|1750|2k3r1/1p3p1p/pqbbp2r/3P1p1N/P2P4/1P3PP1/4N2P/1R1Q1RK1 b - - 0 22|c6d5 d1c1 d5c6 c1h6
0XRgT|1763|r2q1rk1/p1p2pp1/1p1p3p/3Pn3/2PQ4/2P4P/P3RPP1/2B1R1K1 b - - 1 19|f8e8 f2f4 e5d7 e2e8 d8e8 e1e8
0b0ME|1770|2R5/pp3k2/1q2p2p/3rPp1P/1P1P2p1/2Q5/P5P1/6K1 b - - 0 33|d5e5 c3c7 b6c7 c8c7 f7f6 d4e5
11IUK|1780|r1b4r/2qnkp2/p2ppn2/1p4p1/4P2B/2NB4/PPP3PP/R2Q1RK1 w - - 0 15|h4g5 c7c5 f1f2 c5g5
0mOHg|1789|2n1r1k1/1p3pp1/p3p2p/2BpP3/3P2Pq/5P2/2rNN1K1/Q2R4 b - - 1 23|h4g5 a1a4 e8d8 a4c2
07ST6|1802|5rk1/1rq2pp1/p6p/1p6/4N3/7Q/Pb3PPP/3RR1K1 b - - 1 22|c7c8 h3c8 f8c8 e4d6 b7b8 d6c8
0nEGN|1808|6k1/1p3pp1/1p5p/3pPq2/3Pn3/P3B1rP/1P2QPP1/2R4K w - - 1 27|f2f3 g3h3 g2h3 e4g3 h1g2 g3e2
0HAU5|1818|rn1qkb1r/pp3ppp/2p5/1B1PP3/4b3/8/PPP2PPP/R1BQK1NR w KQkq - 0 8|d5c6 d8a5 c2c3 a5b5
0GnYn|1826|2krq2r/pp1b3p/2p2p2/2p4n/P1B2P2/1Q2p2P/1PK1N3/R1B4R w - - 0 23|c2b1 e8e4 b1a2 e4h1
0XbSD|1837|r4r2/2p2p1k/p2pb1pP/1p3n2/4NQRq/3P4/1P5P/1K1R4 b - - 3 25|h4h3 e4g5 h7g8 g5h3
0WyTZ|1847|6k1/1q4pp/3bpp2/3N4/2pP4/2P2P1P/4Q1P1/r1B2RK1 b - - 0 26|e6d5 e2e6 g8f8 e6d6
08fdf|1858|r4rk1/1b5p/p7/1p2B1pq/2pP1p2/2P1RPP1/PPB3KP/R2Q4 w - - 0 26|e3e1 f4g3 e5g3 b7f3 g2g1 f3d1
0c0xV|1866|2kr3r/Qp1bqp1p/p2p1n2/3B4/4P1pN/P1N3P1/1P4P1/n4K1R b - - 1 20|f6d5 a7a8 c8c7 c3d5 c7c6 d5e7
0AP1F|1878|2q1r1k1/5pp1/8/p2B1N2/1p4Pp/8/PB3PP1/3R2K1 b - - 1 28|g7g6 d5f7 g8f7 f5d6 f7e7 d6c8
0ofgl|1882|r2q1rk1/pp2bpp1/2p2n1p/4p3/B2nP3/2NP3P/PPP3P1/R1BQ1RK1 w - - 0 13|c3e2 d4e2 d1e2 d8d4 c1e3 d4a4
0NbU4|1895|2bRr2k/r5p1/p6p/1pp1pp2/4B3/5P2/PPP2P1P/3R2K1 b - - 1 22|a7e7 e4c6 e8g8 d8g8 h8g8 d1d8 g8f7 d8c8
`,
pin: `
0WLkt|809|r3k2r/1bq2pp1/pp6/2bP4/2PN4/3Q2Pp/PP5P/4RR1K b kq - 0 22|e8f8 d4e6 f8g8 e6c7
0aGr2|818|3r4/4k3/1B4pp/8/1P6/2P1KP2/7P/8 b - - 0 33|d8d6 b6c5 e7d7 c5d6
0xRjt|819|1r3rk1/p5pp/8/7q/4R3/3B2PP/P1PQ1PK1/b7 b - - 1 23|h5d5 d3c4 d5c4 e4c4
0Q6nz|857|r3kb1r/pp1q1ppp/3pbn2/Q3p3/4P3/2NB4/PPP2PPP/R1B1K2R b KQkq - 5 10|f8e7 d3b5 e8g8 b5d7
0niUF|860|r5r1/pp2kp1p/3p1p2/1BbPn3/8/4P2P/PP3PP1/R1B2RK1 w - - 4 16|c1d2 e5f3 g1h1 f3d2
082ew|862|r5k1/5ppp/2bpp3/1pp5/4P1P1/1PqP1N2/2P1RPP1/rRQ3K1 w - - 5 23|b1a1 a8a1 c1a1 c3a1
08PBw|877|5kr1/p6p/4r3/2Pp1p2/3q4/2P1R1P1/P4K1P/RNB5 b - - 0 29|d4c5 c1a3 c5a3 b1a3
0fivA|880|rnb1kb1r/pp3ppp/1qp1p3/3pP3/3P4/2Q2N2/PPP2PPP/R1B1KB1R w KQkq - 2 8|c1e3 f8b4 e3d2 b4c3
14TCD|884|r6k/4qQp1/2p1P2p/1p1p4/pP1P4/P3R3/6PP/6K1 b - - 0 32|e7f7 e6f7 a8f8 e3e8 h8h7 e8f8
0UcFs|884|8/7p/1k1pppp1/1p6/3KP3/P1r4P/3N2P1/1R6 b - - 8 27|c3a3 d2c4 b6c6 c4a3
10p6D|890|r4rk1/ppp1bpp1/2q2n1p/4p3/3Q1P1B/2N5/PPP3PP/R4RK1 w - - 0 14|f4e5 e7c5 h4f2 c5d4
0leM3|898|2rq1rk1/3bbppp/p4p2/1p1p4/3QPP2/1BN2R2/PPP3PP/R5K1 w - - 0 15|c3d5 e7c5 d4c5 c8c5
0QwwK|914|r4rk1/pb1q2pp/1n6/3p2B1/2pNn1B1/4P3/P4PPP/1R1Q1RK1 b - - 5 20|d7f7 g4e6 e4g5 e6f7
0fVN0|915|6k1/pp3pp1/2p4p/8/6q1/1N1P2Pn/PP1Q1PKP/4R3 w - - 3 26|d2e2 h3f4 g2g1 f4e2
00Tdk|920|r6r/4kppp/2pNpnq1/p1P1n3/8/B3P3/PP2QPPP/3R1RK1 w - - 7 20|e2d2 e5f3 g1h1 f3d2
0UaWP|926|3r2k1/pp3pbp/2n1b1p1/2p5/4P3/6P1/PPP2PBP/R1B1NK2 w - - 1 17|c2c3 e6c4 f1g1 d8d1
0dcfw|947|8/7k/6Np/1p6/p1n3R1/P5PP/1P1r1PK1/8 w - - 7 52|g6h4 c4e3 g2f3 e3g4
0Z3Db|953|6k1/1p1n2pp/3N4/8/6PB/3p3P/2r2P2/5RK1 w - - 0 28|f1e1 d3d2 e1d1 c2c1
13mjg|961|5rk1/1p3p1n/p5p1/3rp1P1/7P/P1R5/1P2BK2/R7 b - - 1 27|f7f5 e2c4 g8h8 c4d5
04HsY|963|2r5/p4pk1/1p2pqp1/3b4/6Q1/1Pr3N1/P4PPP/1R3RK1 b - - 6 26|c3c2 g3h5 g7f8 h5f6
0vPAT|965|r4rk1/1pp4p/5ppP/3P4/8/P1R2P1B/3K1P2/8 b - - 0 27|f8f7 h3e6 a8a6 e6f7 g8f7 c3c7
0C6Em|971|3r2k1/1pb2bp1/p6p/2P1p3/1P2n3/P3B1PP/2Q2P2/6K1 w - - 0 31|c2e4 d8d1 g1g2 f7d5 e4d5 d1d5
14Hj8|977|8/1pp3pk/3q1np1/1P2N3/3PQ1PP/8/7K/8 w - - 1 39|e4d3 f6g4 h2g2 g4e5
0SYiy|1006|r2b1r2/pp1q1pkp/3Pp1np/2p1P3/2P5/2N1QN1P/PP4P1/R4RK1 w - - 2 18|e3c5 d8b6 c5f2 b6f2
0naDe|1013|r3kb1r/p4ppp/2p1b3/q7/3pNQ2/6P1/PP2PP1P/R3K1NR w KQkq - 4 14|f4d2 f8b4
0PVcC|1022|3r4/1p3pkp/p3pbp1/n1P5/P4R2/2P2R2/2P2PPP/6K1 w - - 8 26|h2h3 d8d1 g1h2 f6e5
0Q2XS|1029|8/6kR/P4b2/2p5/2B1q1P1/1P6/2P3P1/7K b - - 1 54|g7h7 c4d3 e4d3 c2d3
0RJt4|1039|1r2r1k1/p2q1pp1/2pp3p/8/Np1Pb1N1/1P4QP/1PP3P1/R5K1 b - - 8 25|b8d8 g4f6 g8h8 f6d7
0YvqQ|1058|5rk1/1ppq2pp/3p2b1/p2P2r1/4Pp2/P2P1Q1B/1P5P/2R2R1K b - - 1 21|d7f7 h3e6 f7e6 d5e6
0A1S2|1069|1r1q1rk1/pBp1bppp/2P1n3/8/8/1P3P2/P1P2QPP/RNB2RK1 w - - 7 15|c1b2 e7c5 f2c5 e6c5
0CtZu|1087|5bk1/4pp1p/6p1/8/8/2Q4P/q4PP1/2B3K1 b - - 1 27|f8g7 c3c8 g7f8 c1h6 a2a1 g1h2 a1g7 h6g7
0dAHK|1099|r1q1rbk1/7p/p3n1p1/5p2/2Qp4/1P1R1P1P/P2N1BP1/3R2K1 w - - 4 26|f2d4 c8c4 d2c4 e6d4 d3d4 f8c5 g1f1 c5d4
0karA|1111|r1b1k2r/p1qnbpp1/2p2n1p/1p6/3QP2N/1BN4P/PPP3P1/R1B2RK1 w kq - 1 13|h4f5 e7c5 d4c5 d7c5
0Z6aQ|1117|8/3n1pk1/2pq2p1/1p2p2p/p7/P3NNQP/bPP2PP1/6K1 b - - 3 33|a2d5 e3f5 g7f8 f5d6
0uD8V|1138|3r3k/p4Bbp/6p1/1Q3p2/3p4/2q3PP/P3RP1K/8 b - - 12 38|d4d3 e2e8 g7f8 e8d8
0pOrW|1149|3r1k2/3nr1pp/p4p2/1p6/1b1P4/1B1K1N2/PP3PPP/2R4R w - - 4 23|a2a3 d7c5 c1c5 b4c5
0kqhH|1163|r1b3k1/pp2bpq1/2n5/4p3/7P/1R1PQN2/P1P2PP1/4K2R b K - 0 22|g7g2 h1g1 g2g1 f3g1
0n0aH|1181|8/1b3p1k/p3q1p1/4r2P/2pQ4/P1N5/2P2RPK/8 w - - 1 37|d4h4 e5h5 h4h5 g6h5
0VnF4|1189|r4r2/p1pq3k/7p/2RbQ3/P2P4/4P1P1/5P1P/R5K1 b - - 10 25|d5f3 c5c7 d7c7 e5c7
0IDcd|1199|4r1k1/ppp2pp1/1r1n2np/8/3N3R/P1PQP3/1B1RKPP1/8 w - - 18 25|h4h1 g6f4 e2e1 f4d3 d2d3 b6b2
0pFAv|1222|r2q3k/p2nb1pp/1p4p1/3Q4/3P1r2/5B2/PP3PPP/R4RK1 b - - 1 17|d7f6 d5a8 d8a8 f3a8
0EyZo|1235|8/ppk3r1/2p5/8/4R3/r4PKB/8/5R2 w - - 10 41|g3h2 a3a2 h2h1 g7h7 h1g1 h7h3
0TUwf|1245|r2r2k1/p4ppp/4pb2/8/5q2/1P3R2/PB2QPPP/5RK1 b - - 4 20|f4g5 b2f6 g7f6 f3g3
0EpHk|1265|r3nrk1/2pn2p1/p2bb2p/1p1p2q1/1P1P4/PNNBpQ1P/5PP1/R1B2RK1 w - - 0 17|c1e3 f8f3 e3g5 f3d3
11yIp|1273|6k1/5pbp/p2p2p1/1p6/2b2B2/P3Q3/1q5P/3RK1R1 w - - 0 31|e3d2 g7c3 e1f2 c3d2
0pThC|1292|8/1B3p2/5p1k/4p3/1R1n4/4r3/PK1N3r/6R1 w - - 13 35|g1g2 h2g2 b7g2 e3e2
0Q6bq|1299|rnb3k1/ppp3pp/5r2/3q4/4p3/2P5/P1PNQPPP/R3KB1R w KQ - 0 12|e2e4 f6e6 e1c1 e6e4
0q9uH|1312|5rk1/1b4bp/p1r1q1p1/5p2/2N1pP2/2P4P/PPB1Q1P1/R4RK1 b - - 0 25|e6c4 c2b3 c4f7 b3f7
0Xoyg|1326|2r1r1k1/2p2p2/1pP1q2p/p5B1/8/P1Q1P3/1P3P1P/2K3R1 b - - 0 28|h6g5 g1g5 g8f8 c3g7 f8e7 g5e5 e7d6 e5e6
0NkLF|1343|r4r2/pp1qn1kp/3p1Rp1/3pp1Q1/2P1P3/3P2NP/PP4P1/R5K1 b - - 0 18|f8f6 g3h5 g7g8 h5f6
0NXEn|1358|8/1pp5/3kp2R/p3p3/P4n2/1P2N1r1/2PK4/8 b - - 1 35|e5e4 e3f5 d6e5 f5g3
052Ai|1370|5r2/p5p1/2Rpk2p/3n4/1P1PN3/1b5P/3B1P1K/8 b - - 2 36|f8d8 e4c5 e6f5 c5b3
0bSd5|1388|r4qnr/pbp3k1/1pnpp1pp/8/4PN2/P1PP2Q1/2P2PPP/R3KB1R b KQ - 1 15|f8f6 f4h5 g7f7 h5f6
0qNvS|1404|2kr2r1/pp1q1p1b/1bp2p1P/4pP2/4p3/P1NP3P/BPPQ4/2KR1R2 w - - 0 22|d3e4 d7d2 d1d2 b6e3
0yquU|1407|4k2r/4ppb1/1p4rq/1PpPP3/p4p2/P6B/1P1Q1PP1/2R1R1K1 w k - 1 30|d2d3 h6h3 d3h3 h8h3
0BLgI|1419|rn2k1nr/ppp1qppp/3b4/8/2Q2p2/2N2N2/PPPP2PP/R1B2RK1 b kq - 0 10|g8f6 f1e1 e7e1 f3e1
00ZeT|1447|1Q1k4/4r3/2q4p/2p1pp1P/2Bb4/1P6/P6K/4R3 b - - 4 43|d8d7 c4b5 c6b5 b8b5
0N358|1455|2k5/p7/1p3B2/1P3pp1/1Pn1p3/8/3r1PP1/4R1K1 b - - 3 34|g5g4 e1c1 c8d7 c1c4
0acbz|1465|3rr3/p4pkp/1p1q1np1/3p4/1P1Q1R2/4PNP1/P4PP1/3R2K1 b - - 2 26|e8e4 f4e4 d5e4 d4d6 d8d6 d1d6
0pWat|1483|rn1q1rk1/ppp2ppp/5n2/3P4/4p1b1/2P5/PBPPQPPP/R3KBNR w KQ - 3 9|f2f3 e4f3 g2f3 f8e8
0mF2Y|1495|r4rk1/pbp2ppp/6q1/8/3p4/PBb2N2/2P1RPPP/1R1Q2K1 w - - 0 22|b3f7 f8f7 b1b7 f7f3
0C9wz|1513|r3nrk1/1p5q/2pp2QP/1p2p3/3nP3/PPNP4/1P3P2/1K4RR b - - 0 26|g8h8 g6g7 e8g7 h6g7
0sRzU|1517|r2q1rk1/p3b1pp/3p1n2/2pPpp2/8/2P2P2/PPQN2PP/R3K1NR b KQ - 2 14|f6d5 c2b3 c5c4 b3c4 g8h8 c4d5
0i0gV|1537|6k1/6bp/6p1/1Ppr1p2/r3p1P1/8/4BPP1/1R3K1R b - - 0 33|a4b4 b1b4 c5b4 e2c4
0JF4x|1550|r3kb1r/1pp1qp1p/p1n2np1/8/Q1P5/2NB1P2/P2P1P1P/R1BK3R b kq - 0 15|f8g7 h1e1 e8g8 e1e7
09LVe|1565|2r1r3/3q2pk/p2p2b1/1p1BbP2/1P6/P2PB2P/3Q2K1/2R2R2 b - - 0 33|g6f5 f1f5 d7f5 d5e4 f5e4 d3e4
0ReqM|1574|1r3rk1/1p1qp1bp/p2p2p1/2p2bN1/P1P2PP1/3P3P/1PQ1N1BK/5R2 b - - 0 23|f5e6 g5e6 d7e6 g2d5 e6d5 c4d5
0mEih|1592|r1b1r3/ppp2Qpk/3p3p/2b3q1/2B1P3/2P5/PP3PPP/RN3RK1 w - - 1 16|f7e8 c8h3 c4g8 h7h8 g8e6 a8e8
0C8g0|1606|r1bq1k1r/pp3p2/2nN1bpp/2P1p3/3p4/4P3/PPPQ1PPP/2KR1BNR w - - 2 12|e3d4 f6g5 f2f4 g5f4 d2f4 e5f4
0aDQZ|1616|r3kr2/p2qbn2/6Q1/1p1pp2B/2p5/2P1P2P/PP3PP1/3RR1K1 b q - 1 22|e8c8 h5g4 c8c7 g4d7
0rWfu|1639|1k5r/3r2p1/1p1pn3/1Pp1p3/2P1Pp1p/3Q1Pq1/1BPK2P1/5RR1 w - - 8 29|b2e5 d6e5 d3d7 h8d8 d7d8 e6d8
0Ntyt|1646|2kr1bnr/pp4pp/2pp4/4q3/2B1P3/2NP3P/PP2Q1P1/n1BK1R2 b - - 0 14|d6d5 e2g4 c8b8 c1f4 e5f4 g4f4
0S8kx|1661|6k1/5r2/2p3rB/p3p3/1p2P2Q/P2P2N1/1P2n2P/7K w - - 4 28|h6e3 e2g3 h2g3 f7h7 h4h7 g8h7
0pplm|1674|2r3r1/p4qPk/b1p1p2n/6P1/2Pp4/3P3Q/P1P4P/R4RK1 b - - 0 26|f7g7 f1f7 h7h8 f7g7
0nhXq|1689|2kr2nr/pppqbp1p/2n3b1/3pP1B1/3P3P/P4NN1/1PP5/R2QKB1R b KQ - 0 14|h7h6 f1h3 d7h3 h1h3
0aAQ6|1713|rn2kb1r/ppq2ppp/4p3/5b2/3PQ3/5N2/PP2PPPP/R1B1KB1R w KQkq - 2 10|e4f4 f8b4 c1d2 c7f4
0RHr4|1728|r2q2rk/ppp4n/4bp1B/4Q1P1/3n4/1BNP4/PPP2PP1/R4RK1 w - - 0 20|g5f6 d4f3 g1h1 f3e5
0NyR3|1742|3b2k1/6r1/p4pN1/1p1P4/1P2PR2/P7/4rPPK/1R6 w - - 5 33|g6h4 d8c7 g2g3 c7f4
06CpY|1754|8/R5pk/4bp1p/P6N/8/7P/r5PK/8 b - - 1 42|e6d5 h5f6 h7g6 f6d5
0XKMQ|1764|8/pp3rr1/7k/8/4Q2P/8/PP3P2/2K5 w - - 3 32|f2f4 f7c7 c1d2 g7d7 d2e2 d7e7 e4e7 c7e7
0sRQs|1782|r1nq2k1/1p3p2/p4Ppp/3Q1p2/3P4/2N1r3/PP4PP/R4RK1 b - - 0 22|d8f6 d5b7 f6d4 b7a8
0fHN3|1794|5rk1/p1rq2p1/1p1P1p1p/4pR2/1PN1P3/P2Q3P/6P1/6K1 b - - 0 29|f8c8 d3d5 d7f7 d6c7 f7d5 e4d5
0jgvV|1809|3q1rk1/1p3pp1/3p1b2/8/p3N1Q1/8/PPr3PP/1R3RK1 b - - 1 22|f6b2 b1b2 c2b2 e4f6 d8f6 f1f6
0D4YP|1821|3k4/8/8/8/1p6/5qp1/2R5/2R3K1 b - - 2 50|b4b3 c2d2 d8e8 c1e1 e8f7 e1f1
0cAut|1844|3r4/5p1k/6pp/pR1p4/3Q4/P5qP/B5P1/7K w - - 6 38|b5d5 d8e8 d4g1 e8e1 d5d1 e1g1
0ZycP|1856|2r3k1/4bppp/4pn2/1Q2q3/n2N4/4B1NP/PP3PP1/2KR4 w - - 1 25|c1b1 a4c3 b2c3 c8b8
0Vbc6|1866|r2qkb1r/pp3ppp/2n5/3Bp3/8/3Q1P2/PP3P1P/R1B1K2R b KQkq - 0 14|c6b4 d3b5 d8d7 d5f7
09LYf|1882|8/4r1k1/Q2b1p2/1p3P1p/2q1N1pP/8/PPP2PP1/4RK2 w - - 3 31|e1e2 e7e4 a6b7 e4e7 b7e7 d6e7
0HsO6|1894|1kqr1bnr/1pp2ppp/8/4Q3/5B2/8/PPP2PPP/R2R2K1 b - - 0 16|g8f6 e5c7 c8c7 d1d8 b8a7 f4c7
`,
skewer: `
078kF|659|r7/5ppp/8/1pk5/2b5/5P2/P2R2PP/K1R5 w - - 2 32|a1b2 a8a2 b2b1 a2d2
0vCCs|677|5R2/6pp/3kp3/8/8/p2N2PK/4q2P/8 b - - 7 51|e2d3 f8d8 d6c5 d8d3
13R8g|732|8/5pk1/8/8/3N4/4K2R/7P/r7 w - - 5 57|d4e2 a1a3 e3f2 a3h3
0CyzE|742|6k1/1R1p3p/5p2/p1P5/2PK2P1/4P3/7P/r7 w - - 0 38|b7d7 a1d1 d4c3 d1d7
0z3WJ|793|2R5/8/1k6/8/K7/8/8/5r2 b - - 21 82|f1b1 c8b8 b6c6 b8b1
0LOLi|794|8/p6p/k1b1p1p1/2B1P3/2KP4/4NP2/3b2PP/8 w - - 2 51|e3f1 c6b5 c4b3 b5f1
0yBn2|810|2r5/8/5n2/5p2/P4P1P/2k3P1/2pR4/2K5 b - - 2 52|f6e4 d2c2 c3b4 c2c8
09iXG|826|8/pp1kr2p/2p4b/4P3/4K3/1PP5/P4P1P/3R4 b - - 3 29|d7e6 d1d6 e6f7 d6h6
0q3PF|832|8/R1p5/8/6kp/2Pn1p2/3P4/5Pb1/4K3 b - - 1 43|c7c6 a7g7 g5f6 g7g2
0mCpz|835|1r2r3/2k5/p1p5/8/3P4/8/PP3R1P/2K4R w - - 3 26|c1d2 b8b2 d2d3 b2f2
0u5Yz|839|8/8/2R5/2P1k3/5p2/1P2p3/2r5/4K1R1 w - - 0 41|b3b4 c2c1 e1e2 c1g1
0QwYm|845|8/2p5/2pp4/p5p1/PrP2k1p/5P2/5K2/6R1 b - - 2 61|b4c4 g1g4 f4f5 g4c4
0BhWF|847|7r/ppp4r/5kp1/3P4/5P2/4R3/PPP5/R5K1 w - - 1 27|e3e2 h7h1 g1g2 h1a1
0YuLu|881|8/8/1q2kp2/3p3P/6Q1/6P1/r4PK1/8 b - - 2 47|f6f5 g4g6 e6e7 g6b6
0pIZZ|896|r4r2/2q3k1/2p1b3/p1p1P2R/P1Pp1Pp1/1P4Q1/3B1KP1/8 b - - 0 30|g7f7 h5h7 f7g8 h7c7
01iaw|908|8/p2r1k1p/8/8/4P3/3p2P1/PP3K1P/3B4 b - - 3 32|f7e6 d1g4 e6e5 g4d7
0tUHp|915|1r3rk1/p7/3p4/3p2P1/3p2Q1/1Pp1K1P1/P1B5/R7 w - - 0 30|e3d4 b8b4 d4d5 b4g4
0vswF|948|8/6p1/p6p/1pkn3K/3p3P/P7/2PB1P2/8 b - - 1 33|d5e7 d2b4 c5d5 b4e7
0ddFb|974|8/R4p2/8/8/pb1PNK1k/8/8/r7 w - - 0 60|a7f7 a1f1 f4e5 f1f7
00KOz|981|8/r4k2/7R/5PK1/1n6/8/8/8 b - - 3 56|b4d5 h6h7 f7f8 h7a7
03Nmh|997|5R2/8/6p1/r3n2p/P3k3/6K1/5P1P/8 b - - 12 50|a5a4 f8f4 e4d5 f4a4
0bfLL|1001|8/p1pR2pp/5k2/8/2K2P2/1P6/P3r2P/8 w - - 7 35|d7c7 e2c2 c4d3 c2c7
0pct8|1037|2r2k2/5n1R/p3n1p1/N3Bp2/2p2P2/P1P4P/2K5/8 b - - 4 37|f7e5 h7h8 f8e7 h8c8
0au8l|1038|2r5/5pp1/4p2p/1pk5/4P3/3K1P2/1R4PP/8 b - - 15 39|b5b4 b2c2 c5d6 c2c8
03o4R|1064|8/P2P4/4R3/3r2p1/r2k3p/4pB1P/8/4K3 b - - 2 55|d5d7 e6e4 d4c5 e4a4
00TiV|1071|8/1kp5/4n3/3pN3/r2P3R/2K4P/8/8 w - - 5 48|e5f3 a4a3 c3c2 a3f3
09aCO|1096|r7/p1RR4/1p2r2p/2p3p1/5k2/5P2/PP3PKP/8 b - - 3 33|e6e2 d7f7 f4e5 c7e7 e5d4 e7e2
0Dem9|1114|8/P6R/6p1/4P3/2PK1p2/r4Pk1/7p/8 b - - 0 51|g3f3 h7h3 f3g4 h3a3 h2h1q a7a8q
0cBIV|1123|2r2k2/7R/6p1/1b2Bn2/2p2P2/7P/P4PP1/6K1 b - - 0 31|c4c3 h7h8 f8e7 h8c8
0SGTC|1136|3q4/7p/p7/5kPQ/4pP2/1P1p3K/P1r5/8 b - - 3 43|d8d7 h5g4 f5g6 g4d7
0j3Kf|1153|1k3r2/ppp5/6p1/8/3nN1P1/P7/1PP2KP1/7R w - - 1 28|f2g3 d4e2 g3h4 f8h8 h4g5 h8h1
0lJjY|1169|8/8/p3Pk1p/1p6/8/P1P4P/1P5r/1R3K2 w - - 3 33|h3h4 h2h1 f1e2 h1b1
0TL5l|1193|6k1/1R5p/p1p3pB/1n2b3/PP6/6PK/5r1P/8 b - - 0 44|b5d6 b7b8 g8f7 b8f8 f7e6 f8f2
0mdal|1206|1r4k1/4np1p/1q1p1p2/R2Pp3/1P6/2P1QNP1/5K1P/8 b - - 3 27|b6b7 a5a7 b7c8 a7e7
0kr9f|1211|5r2/2p3p1/p2k3p/1p1pp3/1P6/2PP3P/P2N1BK1/8 b - - 0 35|c7c5 f2c5 d6e6 c5f8
10Pmu|1236|6k1/5p1p/4p1p1/2Q5/8/1PP2KP1/3B3P/3q4 w - - 1 35|f3e3 d1g1 e3e2 g1c5
0sNg3|1257|8/p4p2/2B2k2/2P2b2/1p3n2/4R3/Pr6/3KR3 w - - 0 37|e1f1 b2b1 d1d2 b1f1
074ux|1269|5rk1/6p1/p2Np1Qp/8/5Pn1/P5Pq/1P3P1P/2R3K1 w - - 9 28|d6e4 h3h2 g1f1 h2h1 f1e2 h1c1
0VlSO|1292|8/1p3kpp/p1p2p2/7r/1PPB4/6P1/2R2K1P/8 w - - 17 46|d4e3 h5h2 f2e1 h2c2
0cYEl|1298|1r6/r2pk3/4pp1p/2R5/6PB/p1P2P2/2K4P/R7 w - - 0 32|h4f2 b8b2 c2d3 b2f2
0CZsI|1308|8/8/1KQ5/8/1p2k3/8/8/1q6 b - - 3 58|e4d3 c6g6 d3d4 g6b1
0yDk9|1331|8/pp6/2b3kp/6p1/1P6/2P1R2P/7r/2R2K2 w - - 5 42|f1g1 h2h1 g1f2 h1c1
08l0s|1354|1rb1kbnr/p2qpppp/3p4/1ppQ4/6P1/4P2P/PP1P1PB1/RNB1K1NR w KQk - 2 9|b1c3 c8b7 d5d3 b7g2
0W28A|1363|4rnk1/3q1p2/1pp5/6Bp/4P3/1Q3N1r/5P2/R3R1K1 w - - 0 31|e1e3 d7g4 g1f1 h3h1 f1e2 h1a1
04knM|1384|5nr1/1p3k1p/pr2pp2/3p1P2/3P3P/2P2N1K/1P2R3/4R3 b - - 4 31|e6f5 e2e7 f7g6 e1g1 g6h6 g1g8
0Kfdk|1398|r6r/pp3R2/6kN/8/6p1/2P3P1/PP3PP1/R6K w - - 1 29|f7b7 h8h6 h1g1 a8h8 f2f3 h6h1 g1f2 h1a1
0WC3o|1411|5r1k/pppq4/6R1/4p1NP/2P1P1p1/P2P2K1/1P6/8 b - - 0 33|f8g8 g6h6 h8g7 h6h7 g7f6 h7d7
0DhFF|1437|2b1k2r/1p1p1ppp/rq2pn2/p3B3/8/R3P3/2PP1PPP/3QK1NR b Kk - 0 14|b6c5 a3c3 c5e5 c3c8
0z70S|1464|4rb2/1p6/p1p4p/P1P2k1K/1P4P1/8/7P/1R6 b - - 0 44|f5f4 b1f1 f4e5 f1e1 e5d4 e1e8
0AJvG|1469|3r4/pp4k1/2n2qpp/4p3/1P2Qb2/2P2PN1/P1B2P2/4R1K1 b - - 0 25|d8d7 g3h5 g6h5 e4h7 g7f8 h7d7 f6g7 d7g7
0gXP7|1496|r2qk2r/3n1pp1/1p1bp2p/1Q6/1p1P4/4PN2/P4PPP/RNB1K2R w KQkq - 1 16|b5c6 a8c8 c6d6 c8c1 e1e2 c1h1
0PsFn|1515|8/6bk/3p2p1/3Qp3/2PpP3/5q2/8/Q4K2 w - - 4 48|f1e1 f3h1 e1f2 h1a1
0mtSZ|1519|3k2rr/1p5q/pNp5/3RP3/4p3/P3PpP1/5QbB/2R3K1 b - - 0 28|c6d5 c1c8 d8e7 c8c7 e7e6 c7h7
0pxjF|1541|2RQ4/5pkp/4p1p1/4q3/4p3/P5PP/5P1K/1r6 b - - 0 37|e4e3 d8h8 g7h6 h8e5
0QvsN|1550|rnb1k2r/1p1p1ppp/p3pB2/8/3NP3/2qB1K2/P4PPP/R2Q3R b kq - 3 12|g7f6 a1c1 c3d4 c1c8 e8e7 c8h8
02dUE|1570|2k1r2r/ppq2p2/2pb4/2p2P1p/4P2P/1PQ1RpP1/P1P2P2/R1B3K1 w - - 0 23|e3f3 d6e5 c3e1 e5a1
01Z1w|1587|r7/2p2pk1/q4np1/3PQ3/4P3/5PPp/2R2NKP/8 w - - 0 34|g2h3 a6f1 h3h4 a8h8 h4g5 h8h5 g5f4 h5e5
11op2|1616|2bk1b1r/p1p2pp1/3n3p/3Q4/8/6Pq/PPP2P1P/RNB1K2R w KQ - 2 14|c1f4 c8b7 d5b3 b7h1
0BWMu|1629|5r2/4k1p1/p3p3/2P3pR/8/6P1/r4PK1/7R w - - 0 32|h5g5 a2f2 g2h3 f8h8 h3g4 h8h1
0N6FJ|1653|1k4n1/p3q1r1/3r3p/pR2P1p1/4Qp2/P6P/1PP3P1/2K5 b - - 1 30|b8c8 e4a8 c8d7 b5b7 d7e6 b7e7
0eRrV|1673|4r3/3R2k1/6p1/p1p2pNn/2r4P/P4P2/5K2/R7 b - - 1 33|g7f6 d7f7 f6e5 a1e1 e5d5 e1e8
0SsfF|1680|8/ppn5/2pb2k1/5pPP/2PP1P2/2B1rRK1/PP2r3/5R2 b - - 0 36|g6h5 f1h1 h5g6 h1h6 g6f7 h6d6
0QNjF|1693|rn2k2r/pp3ppp/2p1p3/3pPb1q/3P1Pn1/2N1B2P/PPP1K1P1/R2Q1B1R w kq - 4 11|h3g4 f5g4 e2d2 g4d1 h1h5 d1h5
06rzE|1720|2r3k1/pp3b1p/5pp1/1P1p1q2/P2Q4/4PB2/5PPP/3R2K1 b - - 3 30|b7b6 f3g4 f5c2 g4c8
12Ory|1734|8/8/8/8/1k2P3/8/1K2r3/R7 w - - 5 56|b2b1 b4b3 b1c1 e2e1 c1d2 e1a1
0lNrO|1749|1b6/5Qp1/7p/8/pk3N2/6P1/P4PKP/1q6 b - - 3 36|b8f4 f7b7 b4a3 b7b1
0aRGU|1751|qn3rk1/1R1bp1bp/p1p1p1p1/8/8/1QP3P1/1P1NPP1P/5RK1 w - - 0 19|b7d7 b8d7 b3e6 g8h8 e6d7 f8d8 d7e7 d8d2
14Bfy|1785|7r/4n3/p1p1Pk2/1q1p4/3P4/6Q1/5P2/2RR1K2 w - - 1 34|g3d3 b5d3 d1d3 h8h1 f1e2 h1c1
09IAD|1794|5b1r/5p1p/3kp1p1/8/3P1P2/Q7/PrP3qP/R3K2R b KQ - 2 21|d6d5 a3a8 d5d6 a8g2
0TcR6|1809|1r4k1/1r2bp1p/pBpRb1p1/2P1p3/N3P3/P5P1/1P3P1P/4R1K1 w - - 4 21|d6c6 e6d7 c6c7 d7a4 c7b7 b8b7
04TQD|1825|3r1rk1/pp2qpp1/2p1p2Q/8/8/1P4R1/6PP/5R1K b - - 0 29|g7g6 g3h3 f7f6 h6h8 g8f7 h3h7 f7e8 h7e7
0t4Y5|1878|2k4r/1p4p1/p1p5/4q2p/1P6/P7/1K3QPP/2Rr1B1R w - - 0 28|b2b1 d1c1 b1c1 e5a1 c1c2 a1a2
0xJtx|1894|8/pp1R3p/6p1/4Pk2/5P1r/PP6/8/2K5 b - - 2 36|f5f4 d7d4 f4e5 d4h4
0bSn6|1895|r2r2k1/p4p1p/2p1bQ2/5p2/5N2/q2B4/P1P3PP/R6K b - - 7 22|d8d6 f4h5 g8f8 f6h8 f8e7 h8a8
0kuKH|1924|4b3/5q1k/4p3/ppbpPpBp/2p2P1P/P1P1PB2/1P3K2/3Q4 w - - 1 36|d1g1 c5e3 f2e3 f7a7 e3d2 a7g1
`,
discovered: `
0FyKe|686|r1bq4/p2n2k1/1ppNprpp/8/3P4/P3P3/1PB2QPP/R4RK1 w - - 0 24|f2h4 f6f1 a1f1 d8h4
0bW2A|703|rr4k1/4pp1p/p5p1/R1p1P3/8/4PK2/2P3PP/R7 b - - 4 28|b8b5 a5b5 a6b5 a1a8
0uTUT|737|r2r4/2p1bkpp/ppp2p2/8/2b1P3/P2NB3/1PP2PPP/R2R2K1 b - - 3 18|d8d7 d3e5 f6e5 d1d7
0LlAD|762|r1b1r1k1/p1p2p1p/2p2p2/8/3q4/3B1P2/PPPb2PP/R2Q1R1K b - - 3 14|d2f4 d3h7 g8h7 d1d4
059Mb|764|5k2/5p1p/p3bBp1/4P3/2r4P/8/2R2PP1/6K1 w - - 1 42|c2a2 c4c1 g1h2 e6a2
08109|778|4r1k1/p5pp/2r2p2/2B5/3pNP2/6P1/P4K1P/4R3 b - - 0 30|d4d3 e4f6 g7f6 e1e8
0E7WM|785|1k2r3/2p1r1p1/p2b3p/1p2n1p1/1P6/1BP1B2P/P4PP1/3RR1K1 w - - 2 29|e3d4 e5f3 g2f3 e7e1 d1e1 e8e1
0H588|795|4r1k1/pp3ppp/2r1q3/3pn3/7Q/P1P3RP/2P1RPP1/2B3K1 w - - 0 26|f2f4 e5f3 g3f3 e6e2
11V6l|798|2b5/1r2k2p/3Rp1p1/p4r2/P7/1B3P2/2P3P1/1K2R3 w - - 5 31|d6a6 b7b3 c2b3 c8a6
0Q1bE|801|2r1r1k1/pR3ppp/1p6/1Pb5/2B5/2P1n2P/5PP1/5RK1 w - - 0 28|f2e3 c5e3 g1h1 c8c4
0SwNB|802|8/3b1pk1/2p5/3nP1pp/1P3p2/7P/2B2KP1/B7 b - - 0 37|d5b4 e5e6 g7f8 e6d7
0JhFX|806|r1b2rk1/6p1/p1p1p2p/3p4/2p2PRq/P1P1PQ1P/2P5/1RB4K b - - 0 23|h4h5 g4g7 g8g7 f3h5
0JsjX|819|rnb2rk1/1pp2ppp/p2p4/8/3Nq3/3B4/PPP2PPP/R2Q1RK1 b - - 1 11|e4d4 d3h7 g8h7 d1d4
0wIqg|846|r1b3k1/ppp3p1/7p/2b1r3/2PpP3/P7/3BBPPP/R4RK1 w - - 0 20|f2f3 d4d3 g1h1 d3e2
0IUw1|847|r3k2r/2p1ppbp/p1p2q2/7b/2PPN1pP/B3P1P1/P1Q2P2/2R2RK1 b kq - 2 18|f6f5 e4d6 c7d6 c2f5
0ozFX|859|8/5k2/8/4KP1p/3P2p1/2pQ2P1/1b6/8 w - - 3 61|d4d5 c3c2 e5d6 c2c1q
0lvTG|880|3r1rk1/ppq1bpp1/5n1p/3pn1B1/8/P1P2N1P/1PQN1PP1/R4RK1 w - - 0 17|g5f4 e5f3 d2f3 c7f4
0B9v1|890|r2qk2r/2p1n1pp/p1pbb3/8/3Q4/8/PPP2PPP/RNB1R1K1 w kq - 0 12|e1e6 d6h2 g1h2 d8d4
0SYw1|905|4r2k/ppp3pp/2qp2n1/2bN1b2/2Q5/6BP/PPP2PP1/R4RK1 w - - 2 18|b2b4 c5f2 g3f2 c6c4
02ra2|920|r4rk1/5ppp/pQ1b1q2/8/1P6/P4N1P/5PP1/2R2RK1 w - - 1 25|c1d1 d6h2 f3h2 f6b6
0RCUP|935|2kr4/ppp2ppp/2n5/4p3/4q3/4BN2/PPP1QPPP/2K5 b - - 2 16|c8b8 e3a7 b8a7 e2e4
0xo9b|941|3r4/p3qpk1/6p1/2p4r/2Pb1Q2/1P3R1P/P4PP1/1B3RK1 w - - 11 35|f1d1 d4f2 g1f2 d8d1
0pc2w|959|r3r3/pp4pp/3p4/5k2/8/2P5/PP1PnPPP/R1B1R2K w - - 2 20|d2d4 e2g3 h2g3 e8e1
0PpQH|970|1Q6/6pk/1p3nqp/8/P2P4/7P/6PK/5R2 w - - 3 36|b8b6 f6g4 h2g3 g6b6
0x12h|990|6k1/ppB3p1/2n4p/8/1P3R2/2P5/2rr3P/4KR2 b - - 20 37|d2h2 f4f8 g8h7 c7h2
03UTN|997|r1r3k1/p3pp1p/2q3p1/3RNn2/5P2/5Q2/5P1P/4R1K1 b - - 12 32|c6b7 d5d8 c8d8 f3b7
0WmFX|1016|8/p1n4r/6pP/k3P1Pb/2pP4/2P1K3/P6N/1R6 w - - 3 37|b1b7 c7d5 e3f2 h7b7
0Fchb|1027|3r2k1/5ppp/1N2p3/8/3n4/1P5P/2R2PP1/6K1 w - - 0 31|c2d2 d4f3 g2f3 d8d2
0LJz5|1041|4r3/p4p1k/1p5P/2bP2p1/3pP3/P4P1R/4K3/7R w - - 1 37|h1g1 d4d3 e2d3 c5g1
0nk0k|1054|r2q1rk1/1p2bpp1/p2p1n1p/2p5/2Q1P2B/1PN5/1PP2PPP/2KR3R w - - 0 14|c3d5 f6d5 c4d5 e7h4
0YQva|1068|1r3rk1/1p3ppp/p3pn2/8/2Pq4/2NB1R2/5QPP/R5K1 b - - 1 18|d4c3 d3h7 f6h7 f3c3
05nfZ|1080|N7/1p2b3/2np2kp/p1p1pqp1/8/P1Pr3P/1PQ2PP1/1R3RK1 w - - 0 25|g2g4 d3g3 f2g3 f5c2
0szH1|1097|rnb1kb1r/ppp2ppp/3p1q2/8/3P2N1/3B4/PPP2PPP/RN1QK2R b KQkq - 1 8|f6d4 d3b5 c7c6 d1d4
0x9F3|1115|r4rk1/1p2qppp/p3b3/3N1p2/8/1P1Q4/1PP3PP/4RRK1 b - - 3 19|e7d6 d5f6 g8h8 d3d6
0VwPW|1126|3q1rk1/1p1r1ppp/p2p1n2/3P1NB1/2P1R3/1P1Q3P/1P3bP1/5R1K w - - 4 25|f1f2 f6e4 d3e4 d8g5
05T09|1139|r1b2rk1/1pp1nppp/pq6/7Q/P3N3/2P5/1PB2PPP/R4RK1 b - - 2 16|b6g6 e4f6 g7f6 c2g6
0sPje|1150|5rk1/1n1p1ppp/ppr1pq2/8/2P1B1Q1/2P1P3/P4PPP/R4RK1 b - - 1 18|c6c4 e4h7 g8h7 g4c4
0kmVI|1169|3r2k1/p4p2/1bp1q1pp/4N3/P3N3/1b3Q2/1P3PPP/4R1K1 b - - 1 25|e6e5 e4f6 g8g7 e1e5 d8d1 f3d1
0QjQl|1177|2r2k1r/p3bpp1/3qp2p/1bppN3/5Q2/2P5/PPB2PPP/R4RK1 b - - 12 21|e7f6 e5g6 f7g6 f4d6
07jQK|1195|r4rk1/p1p1qppp/3b4/4n3/Q7/2NP4/PP3PPP/R1B2RK1 w - - 0 16|f1e1 e5f3 g2f3 e7e1
0NZwv|1207|r3k2r/p4ppp/1pq1p3/2bn4/8/2NR2P1/PPQ1PP1P/R1B3K1 w kq - 3 16|c3d5 c5f2 g1f2 c6c2
0loQK|1222|2rr2k1/5ppp/p1b1p3/2P5/6q1/P2B4/3R1QPP/6K1 b - - 5 29|g4d4 d3h7 g8h7 d2d4
0TTXB|1234|5rk1/6bp/p2R1np1/BpN5/1P4b1/P4BP1/5K1P/8 w - - 3 33|f2g2 g4f3 g2f3 f6e8 f3e4 e8d6
0fr2y|1249|r3r1k1/p4pp1/2Nqbn1p/8/8/1BpP3P/P1P2PP1/1R1QR1K1 w - - 1 20|c6e5 e6b3 b1b3 e8e5 e1e5 d6e5
0H5IP|1264|6r1/p1pk3p/2nppn2/4p3/1P2PP2/2PPQN1q/P5rP/R4R1K b - - 0 22|f6g4 f3e5 d6e5 e3h3
0ZNM6|1277|r1b2k1r/p2q1ppp/1p1b1n2/1BpP2B1/3Q4/2N5/PPP2PPP/R3R1K1 w - c6 0 13|d5c6 d6h2 g1h1 d7d4
0OVvH|1289|r1b3k1/ppB3pp/2p5/2q5/8/2P5/PP3rPP/R2QR1K1 w - - 0 18|e1e8 f2f8 d1d4 c5d4 c3d4 f8e8
0vt8c|1302|r4rk1/1Qp2pp1/p4q1p/8/8/1B1P4/1PP2PPP/R5K1 b - - 2 23|f6b2 b3f7 f8f7 b7b2
0JlJf|1321|r7/2q2k1p/p1p3p1/2PpRb2/5Q2/8/PPP2PPP/6K1 b - - 0 22|a8e8 e5f5 g6f5 f4c7
0j8wQ|1329|5rk1/Q5pp/6r1/P2q4/3p4/7P/3R2P1/R5K1 w - - 0 30|a7d4 g6g2 g1h1 g2d2 d4d5 d2d5
0cZbV|1348|4r3/ppp3b1/8/5kp1/PPP5/3rPK2/5R2/1N2R3 b - - 1 28|g5g4 f3e2 f5e6 e2d3
02Ojk|1362|r1bq2k1/pp1nbrpp/2p1pn1B/2Pp1pN1/3P4/2N4P/PPQ1PP2/R3KBR1 b Q - 4 12|g7h6 g5e6 g8h8 e6d8
0QbOG|1371|r1b4Q/pppk1p1p/8/1P6/2B1P3/2NP4/P1K2bqP/7R w - - 0 18|h1d1 f2d4 d1d2 g2d2 c2d2 d4h8
0FHVA|1393|4r1k1/3n1pp1/1p1B2qp/2pP4/2P5/1Q3N1P/1b3PP1/R5K1 w - - 0 26|a1a7 g6b1 g1h2 b2e5 f3e5 b1b3
0Gq9j|1397|3rr1k1/2p3pp/p1p5/1q6/2Nb4/P3PR1P/1P2Q1P1/3R2K1 w - - 2 23|g1h2 d4e5 h2g1 d8d1 e2d1 b5c4
07aIb|1415|r2q1k2/pp3ppb/2p4p/3pQ2P/1P6/P1N1R3/5PP1/6K1 b - - 2 27|d8e8 e5d6 f8g8 e3e8
0FV0p|1424|r3k2r/pppq1ppp/2np1n2/2b1p3/2B1PP2/2NP1Q1P/PPP3P1/R1B1K2R w KQkq - 1 9|c3a4 c6d4 f3d1 d7a4
0R7kB|1440|6k1/1b4rp/3p4/p7/2PP2NR/4pr2/8/K3R3 b - - 1 40|f3f4 g4h6 g8h8 h4f4
0eyhI|1453|8/8/7p/2pPk1p1/bp4P1/p2PK2P/P1P5/3B4 b - - 0 40|e5d5 c2c4 b4c3 d1a4
09YGV|1467|r1b2rk1/ppp2Np1/7p/3B4/3P4/7P/PP3qP1/RNBQb1K1 w - - 0 14|g1h1 f2f1 h1h2 e1g3 h2g3 f1d1
0P1qU|1481|8/8/8/3b1p1p/4k1pP/6B1/5RPK/3r4 b - - 35 69|d5e6 f2e2 e4d5 e2e5 d5d6 e5e1
0RbEL|1494|1k1r3r/p4ppp/B1p5/2b1nq2/8/4Q3/PPP2PPP/3RR1K1 w - - 0 22|e3c5 e5f3 g2f3 f5c5 d1d8 h8d8
0WQvg|1510|r4rk1/2q2pb1/p5pp/1p1Nnn2/4Q3/1P2B3/1PP2PPP/3RR1K1 b - - 6 21|c7b7 d5f6 g7f6 e4b7
0DIB4|1526|rnb1r1k1/pp2Pp1p/6p1/q3b1B1/2P5/2N5/PP3PPP/R2QKB1R w KQ - 1 12|d1c2 e5c3 c2c3 a5g5
0LhbE|1534|r1bqr1k1/pp1nbppp/2p1pn2/8/2BPNB2/P2N4/1PP2PPP/R2QR1K1 w - - 7 16|e4d6 e7d6 f4d6 d7b6 c4a2 d8d6
0hZdn|1556|2R2bk1/pQ3pp1/1pn1p2p/8/4q3/4B1P1/P4PKP/8 w - - 8 29|g2f1 e4h1 f1e2 c6d4 e3d4 h1b7
0WlPP|1565|r5r1/1p1k1p1p/1q2p3/4P1b1/3n4/2N1Q3/PPPB3P/2KR3R w - - 1 22|e3f2 d4b3 c2b3 b6f2
0F3uq|1577|4r1k1/pr1qbppp/8/2BpP3/PPb5/1NP4P/6P1/R2QR1K1 w - - 5 22|c5d6 e7d6 e5d6 e8e1 d1e1 c4b3
015tJ|1597|r2qkb1r/ppp2pp1/2n1p2p/5n1b/3P1B2/P1N2N1P/1PPQBPP1/R3K2R b KQkq - 2 11|f5d4 f3d4 c6d4 e2h5
0lYNb|1599|1k1r3r/pp5p/4q1p1/4p3/P2nP3/2NQ1p1P/1P3PP1/3R1RK1 w - - 0 24|c3b5 d4e2 g1h2 d8d3
029k3|1614|r2q2k1/1p2b1pp/2pp4/p3p3/2P1P1b1/P1N2N2/QP4PP/5RK1 b - - 4 23|d8b6 c4c5 g8h8 c5b6
0Lvsj|1636|6k1/3qbbp1/2n2p1p/pp1Np3/1Pp1P3/P1P2PNP/2B3P1/3Q2K1 b - - 0 31|a5b4 d5f6 g7f6 d1d7
0QstX|1647|1r1q2k1/5p2/1p4pp/p1n5/P2bB3/5Q1P/1P3PP1/R3B1K1 w - - 4 24|a1d1 c5e4 f3e4 d4f2 g1f2 d8d1
0cogD|1657|1r4k1/1rq2pp1/3p3p/p4Q2/3PP3/4R2P/5PP1/R5K1 w - - 3 32|a1a5 b7b1 g1h2 d6d5 f5e5 c7a5
0ihPk|1673|r4rk1/bppb1pp1/p2p1q1p/P2Pn3/1PB1P3/6Q1/1B1N1PPP/R4RK1 w - - 2 18|d2f3 e5f3 g3f3 f6b2
0Xnvk|1686|1k3r2/pp4p1/1q2p3/3pP1Q1/1P1n4/P5P1/6BP/2R3K1 w - - 0 31|g5g7 d4f5 g1h1 f5g7
12hEf|1702|r2q1r2/4ppkp/1N1p2p1/1bpPP3/1p3P2/1P4PP/6B1/R2QR1K1 b - - 0 24|a8a1 d1a1 d8b6 e5d6 g7g8 d6e7
0iHOi|1705|r4rk1/1p2ppbp/p1n2np1/4P3/N7/q3BB2/P4PPP/R2QR1K1 b - - 0 16|c6e5 e3c5 a3d3 e1e5
0psQM|1729|rnbqkb1r/1pp2ppp/p3pn2/6N1/8/2NBB3/PPP2PPP/R2QK2R b KQkq - 1 7|h7h6 g5f7 e8f7 d3g6 f7g6 d1d8
0drOA|1743|8/1p1r1k2/p4p2/2Pp3p/PP1Q2bq/4R3/5KP1/4R3 w - - 1 39|f2f1 g4e2 e1e2 h4d4
0czoF|1760|r2q1rk1/ppp2ppp/4b3/1B6/3n1N2/8/PPPQ1PPP/R3R1K1 w - - 0 14|f4e6 d4f3 g2f3 d8d2
12HsY|1767|5rk1/4p3/p6p/2PqPpp1/2p5/2QbP2P/3N1PP1/2R3K1 b - - 0 27|d5c5 c3d3 c4d3 c1c5
0UK1A|1787|r4rk1/p5pp/b1p1q3/3p4/2pPp3/1PP1P1Q1/P1B3PP/R3R1K1 w - - 0 21|e1f1 f8f1 a1f1 c4b3 c2b3 a6f1
00tir|1797|r3r2k/pp1q1pp1/2p1p2B/2Pb4/PP1n2P1/3B3Q/5P1P/2RR2K1 b - - 0 28|f7f5 h6e3 h8g8 e3d4
0cRR5|1807|4rrk1/p7/1p4R1/2p1b3/4p2q/3bB1N1/PP4PP/3RQ1K1 b - - 0 28|e5g7 g6g7 g8g7 g3f5 f8f5 e1h4
0HayW|1831|r1r3k1/4ppb1/3p2p1/ppnP3p/2R1P3/1P2BP2/P2RBKPP/8 w - - 0 22|c4c1 c5e4 f3e4 c8c1
0UyQJ|1836|r1b1kb1r/1p1nnppp/p1p1p3/q2p2B1/N2PP3/3B4/PPP1NPPP/R2Q1RK1 w kq - 6 9|c2c3 d5e4 d3e4 a5g5
04h4k|1850|rn2nrk1/pp2q1bp/2pp2p1/5bP1/2P1BP2/2NP4/PP1BQ3/R3K1NR b KQ - 4 15|g7c3 e4d5 c6d5 e2e7
0nR0K|1866|2kr4/ppp1qpr1/2n5/3Q4/4n3/1P2P1bP/PBP2PB1/RN3RK1 w - - 0 16|d5e4 e7e4 g2e4 g3e5 g1h1 e5b2
08QJL|1877|1r3rk1/1p2pp1p/p1b2bp1/3Bn3/2P5/PPN3Pq/2Q1PP1P/1RB2RK1 w - - 1 19|f2f4 e5g4 e2e3 f6c3 d5c6 b7c6
02b0d|1898|3r1k2/2R3pr/1R6/p4p2/8/P5KP/1P4P1/8 w - - 6 43|g3f4 g7g5 f4g5 h7c7
`,
defender: `
0pBcI|811|8/6p1/3k1p1p/1pN5/1PnpPPP1/5KP1/8/8 w - - 0 42|c5d3 c4d2 f3g2 d2e4
0ui1p|817|3r2k1/p2p1rpp/b1p5/1p4P1/8/4P3/PPP4R/2K2B1R w - - 0 23|h2h7 f7f1 h1f1 g8h7
0XHRB|883|2r2rk1/1b3ppp/1q2pn2/ppbp4/3B4/PP2P2P/N1P1BPP1/R2Q1RK1 w - - 0 15|a2c3 c5d4 d1d4 b6d4 e3d4 c8c3
13nbZ|896|8/B4pkp/3Nbbp1/8/8/1n6/5PPP/3B2K1 b - - 2 30|b3d2 d6e8 g7f8 e8f6
0aD8T|904|6k1/5qpp/p7/1p2p3/3pP3/3P4/4p2Q/4R2K w - - 2 34|e1e2 f7f1 h2g1 f1e2
121CW|913|8/3nk1p1/pn1p1p2/8/8/3b2BP/5PP1/3R2K1 b - - 1 32|d7e5 g3e5 f6e5 d1d3
0mHXf|915|3r4/7b/p4k2/1p2R3/1P3p2/P2p1K2/3R2P1/8 w - - 2 47|f3f4 d8d4 f4e3 f6e5
06fD0|936|8/p2Q2kp/5pp1/2p5/3b4/Pq5P/3B2P1/7K b - - 1 33|b3f7 d2h6 g7h6 d7f7
0qE8z|943|r4rk1/1p1qbppp/p2ppn2/4P1B1/3Q4/2N5/PPP2PPP/R3R1K1 b - - 0 13|d6e5 d4d7 f6d7 g5e7
0TEM3|946|r2q3r/pp2pkbp/2npbnp1/8/4P3/2PQ1N2/PP1P1PPP/RNB1K2R b KQ - 2 9|h8f8 f3g5 f7g8 g5e6
0nIQn|953|rnb2rk1/ppNp1ppp/4p3/4q2n/1b2P3/2N2P2/PPP2BPP/R2QKB1R w KQ - 9 11|c7a8 b4c3 b2c3 e5c3 d1d2 c3a1
0WrHk|957|1r4k1/1q3pp1/3p3p/p2Pp3/8/PPRQ2P1/5P1P/6K1 b - - 4 33|b7b5 c3c8 b8c8 d3b5
0Aox8|958|4Rbk1/pp1n2pq/2p5/8/2P3Q1/1P6/P4P2/6K1 b - - 0 29|d7f6 g4e6 g8h8 e8f8
0zIrE|972|8/p2r3k/3P2pp/4q3/8/1P1Q2P1/6KP/5R2 b - - 2 58|e5d6 f1f7 d7f7 d3d6
07jvW|974|2k3r1/1pp1p3/p4p2/5P2/8/1B6/PP1RKP2/1r6 b - - 3 31|g8d8 b3e6 c8b8 d2d8
0BAWv|975|r5k1/1b2r2p/pp2N3/3pPp2/7b/P4B2/1PPR2PP/R5K1 w - - 1 25|f3d5 b7d5 d2d5 e7e6
0hcu3|976|8/ppp1k1pp/1n1r4/5p2/2PR4/3N1P2/PP1K2PP/8 w - - 1 25|d2c3 b6a4 c3c2 d6d4
0WTBz|986|3k4/3n4/3R4/2pN1p2/1pB1qP2/1P4KP/6P1/8 w - - 2 55|d5b6 e4e3 g3h2 e3f4
13mDh|988|5r2/1p1k2p1/p2bp2p/3p4/3P4/2N1P2P/PP4P1/R5K1 w - - 0 20|a1f1 d6h2 g1h2 f8f1
0ldhh|992|r1k2bnr/pNp3pp/2np1q2/3Qp3/4P3/8/PPP2PPP/RNB1K2R b KQ - 0 11|c8b7 d5b5 b7c8 b5c6
0oEUu|994|r1r3k1/p4pp1/Q3p1p1/8/8/5q2/PPP4P/1K1R3R b - - 0 20|f3c6 d1d8 c8d8 a6c6
0SC5Y|1004|4r1k1/3npp1p/3p2p1/qp6/4N3/1P2QPP1/P4P1P/2R3K1 b - - 1 22|a5b6 e4f6 d7f6 e3b6
0gUul|1016|7k/1q1b2pp/3r4/3P4/1P2r3/5Q2/5PPP/2R2RK1 b - - 1 29|b7d5 f3f8 d5g8 f8d6
0n5v5|1028|1rr3k1/2q2pp1/3Rp1p1/4P3/1p1P4/7P/1P1Q2PK/R7 b - - 4 31|c7c2 d6d8 c8d8 d2c2
02IJi|1040|3r2k1/p6p/1p1q2p1/3P1p2/8/3Q2PP/P4P2/4R1K1 b - - 1 28|d6d5 e1e8 d8e8 d3d5
0nFoa|1062|r1b2k1r/pp1p1ppp/2nN1n2/q3p1B1/1b2P3/2N5/PPP2PPP/R2QKB1R w KQ - 8 9|g5f6 b4c3 b2c3 a5c3 d1d2 c3a1
05hpp|1077|5q1k/7p/p5p1/1p1B4/3b1P2/7P/P2Q3K/8 b - - 1 33|d4c5 d2c3 f8g7 c3c5
0v5ZF|1091|7B/8/3nk1p1/p1p2pP1/7P/2PKNb2/P7/8 w - - 4 44|e3c4 f3e4 d3e3 d6c4
10R8B|1105|8/2k3K1/2p2R1P/6r1/3P4/1p6/8/8 w - - 2 46|g7f7 b3b2 f6f1 g5f5 f1f5 b2b1q
0tG9M|1126|8/2pb4/1p6/3p1k1p/P2P2p1/1P4K1/2PB3P/8 w - - 0 34|d2f4 h5h4 g3h4 f5f4
0Tpq3|1133|8/8/8/8/p4p2/2pkNK2/3r2P1/R7 w - - 0 45|f3f4 d2f2 f4g3 d3e3
0N8Nd|1158|2r3r1/4k1b1/p2n1p2/1p1P1P2/5P1p/P7/1PB1Q2P/7K b - - 2 34|e7d7 e2e6 d7c7 e6e7 c7b8 e7d6
0HUuL|1171|r4r1k/1pq2pbp/p1npbn1B/4p3/6PP/1NN5/PPPQB3/2KR2R1 b - - 2 17|a8d8 h6g7 h8g7 d2g5 g7h8 g5f6
0H9Lo|1191|3r4/1P3kp1/8/4p3/6P1/6K1/3p3P/3R4 b - - 0 43|f7e6 d1d2 d8d2 b7b8q
0o8HM|1200|6k1/1p3pp1/p3p2p/8/5n1B/P6P/1qB2P2/3Q2K1 b - - 1 29|b2a3 d1d8 a3f8 c2h7 g8h7 d8f8
0KSLg|1217|4r1kr/p2nP3/2Q4p/1p1p1R2/3P3q/8/PP3PP1/5RK1 b - - 1 31|h4e7 c6g6 e7g7 g6e8
0NHHC|1232|r1b3k1/ppp2pp1/1bnq1n1p/3N4/1P1P4/P2B1N1P/1B2QPP1/R5K1 b - - 6 20|f6d5 e2e8 d6f8 d3h7 g8h7 e8f8
0KfsO|1248|6k1/5pp1/7p/1P6/4p3/4Q1P1/q1r1PP1P/1R4K1 w - - 1 32|e3b3 c2c1 b1c1 a2b3
0co3g|1266|1r3rk1/5pp1/3p3p/p1pP1q2/6R1/P1N2P2/1PKQ1P1P/7R w - - 5 25|d2d3 b8b2 c2b2 f5d3
0cZmj|1275|4rk2/5p1p/R3p1pP/p1p1P3/K3P1P1/2P2P2/3R4/1r6 w - - 3 29|a6a5 b1a1 a4b5 e8b8 b5c5 a1a5
0zFXg|1298|rn2k2r/4qppp/4pn2/1b1p4/1N1P4/pP4P1/4PPBP/R1BQ1RK1 w kq - 0 17|c1a3 a8a3 a1a3 e7b4
0cEUC|1317|8/8/p2bkn1p/2p3p1/2Pp4/5KP1/PP3N1P/4B3 w - - 0 34|f2e4 g5g4 f3e2 f6e4
0Hnar|1327|3r1b1r/ppk5/2p4p/2n1p1p1/2P1N1P1/3P4/PP1B1PP1/R4RK1 w - - 1 19|b2b4 c5e4 d3e4 d8d2
0sDI7|1347|7R/r7/3p4/2kP3P/4P3/3bK3/8/8 b - - 2 49|c5c4 h8c8 c4b3 e3d3
0aDyQ|1361|2b3k1/p3b1pp/4pn2/1B1pB3/N3p3/1P2P2P/P4PP1/6K1 b - - 1 25|c8d7 e5f6 e7f6 b5d7
0WMOr|1379|6k1/5p2/pq5p/R5p1/1P6/2P1rQ1P/1P4PK/8 w - - 1 31|f3f2 e3h3 h2g1 h3h1 g1h1 b6f2
0dIJR|1390|r3r1k1/p4pp1/1p5p/4b3/2q4P/2P2Q2/P2B1PP1/2R1R1K1 b - - 5 22|c4h4 e1e5 e8e5 f3a8
0tnZm|1408|1k1b3r/pp2n3/3qQ2p/3P4/8/8/PP4PP/2R2R1K b - - 2 24|d6d5 c1c8 e7c8 e6d5
082WX|1428|6k1/1b1q1p2/p3p1pp/4P3/3r1P2/1R4PP/4BP2/Q5K1 b - - 0 29|d7d5 b3b7 d5b7 a1d4
0pTjE|1442|r3r1k1/qb3p1p/3p2p1/3n4/1P1p4/P2Q1B2/1N3PPP/R2R2K1 w - - 6 25|d3d4 e8e1 d1e1 a7d4
08QJS|1453|r6k/pp4bp/3qp2p/3p4/b2n4/3BQP2/PP3P1P/2R3RK b - - 3 21|a8f8 g1g7 h8g7 e3d4
0SEkf|1473|2kr1b1r/ppp3pp/2n2q2/4p1Q1/8/2n2N2/PPPN1PPP/R4RK1 w - - 0 14|b2c3 f6g5 f3g5 d8d2
0FTT5|1497|2bnr1k1/p1pp2p1/1p2p1Bp/4N3/8/P1P5/1P4PP/5RK1 b - - 4 24|e8f8 g6h7 g8h7 f1f8
0RXmL|1509|8/1p1k1pK1/4pP2/4P3/1P1P4/2p5/8/8 b - - 3 42|d7e8 d4d5 c3c2 d5e6 f7e6 f6f7 e8d7 f7f8q
0oddu|1518|8/7k/8/3R3P/7K/8/3pr3/8 w - - 4 56|h4g5 e2e5 d5e5 d2d1q
0HeED|1536|rnbqk1nr/ppp1ppbp/6p1/8/2Bp4/2N2N2/PPP2PPP/R1BQK2R b KQkq - 1 6|d4c3 c4f7 e8f7 d1d8
0P5MH|1561|6q1/2p4k/pp1p3b/4p3/8/6K1/PPP2PQ1/7R w - - 2 39|g3f3 e5e4 f3e2 g8g2
0pEOU|1567|1r5k/p2R1p1p/4p1pP/8/5N2/4P3/1b4r1/1K1R4 b - - 5 34|b2a3 b1a1 g2b2 d7d8 a3f8 d8f8 b8f8 a1b2
01lp3|1587|r1b3Q1/p4R2/4p1p1/1p4kp/8/1KPB1n2/PP3q2/8 b - - 1 42|a7a6 g8g6 g5h4 f7f4 h4h3 g6h5
0aKv3|1612|2k5/ppp1R1p1/8/8/4PQ2/5KNr/P6P/5q2 w - - 3 30|f3g4 h3h4 g4h4 f1f4
0s6JV|1617|r1b3k1/8/p3P1N1/2bP1Q2/P1p5/8/4RKPP/q7 w - - 5 35|f2f3 a1f1 f3g4 f1e2
0IfeK|1634|2rk1b1r/5ppp/1q2p3/2pp1b2/QP6/4B2P/4BPP1/2R2RK1 b - - 0 21|b6b4 a4b4 c5b4 e3b6 d8e7 c1c8
0rFsp|1651|2r3k1/pp1q1ppp/2nr4/8/1PQP4/P5PP/5PB1/3R1RK1 b - - 6 23|d6d4 g2c6 d4d1 c6d7 c8c4 f1d1
0f7JA|1665|2rqkr2/4N1pp/4n3/p3P3/1p2P3/3Q1R2/1PP3PP/5RK1 b - - 0 26|d8e7 d3b5 e7d7 f3f8 e6f8 f1f8 e8f8 b5d7
13R0j|1686|r2qkb1r/pp2p1p1/2p2pb1/3pP1Pp/7P/3BP3/PPP2P2/R1BQK2R b KQkq - 1 13|e8f7 e5e6 f7e6 d3g6
0P1ZJ|1700|6k1/1p3p2/3bq1p1/1P1R3p/2Q5/r3PNPP/4NnK1/8 w - - 0 37|g2f2 e6e3 f2f1 e3f3
0eEpL|1714|7r/4N1pp/p5bk/4R3/8/1P5P/P7/3rR1K1 b - - 15 34|h8d8 e7g8 d8g8 e1d1
0sxcx|1741|3R4/2r4p/2pbk1p1/1p6/3B1PP1/2P2K1P/8/8 b - - 0 46|c7d7 f4f5 g6f5 g4f5 e6e7 d4f6 e7f6 d8d7
0Nx4I|1745|2r4r/pp2p1kp/4qpp1/8/1P6/P3N3/1BbKQPPP/3R3R w - - 6 22|e3c2 c8c2 d2c2 e6e2
0blcF|1764|3k4/4R3/1p2KP2/p6r/P7/6P1/7P/8 w - - 5 39|f6f7 h5h6 e6d5 d8e7 f7f8q e7f8
006E1|1774|5rk1/R4pp1/1p5p/3Q4/1PPp2q1/3P2P1/5P2/4nK2 w - - 0 34|f1e1 f8e8 e1f1 g4h3 d5g2 e8e1 f1e1 h3g2
0RlBY|1800|2r2bk1/pb3ppp/1n1p4/1q6/4PPQ1/2Bn3P/B2NN1P1/1R4K1 b - - 1 34|b5d7 g4d7 b6d7 b1b7
0ZA2g|1810|1r2r1k1/q4ppp/p2p1b2/3P4/2Pp4/P2Q4/1P2NPPP/1R1R2K1 w - - 5 24|e2d4 f6d4 d3d4 e8e1 d1e1 a7d4
0isQV|1827|3rk2r/1pp1q1p1/p1b2p1p/1P6/2B1pP2/2P1P1P1/P3Q1P1/3R1RK1 b k - 0 21|a6b5 e2h5 e8f8 d1d8
0ycOM|1849|8/7p/3R3k/p2N1pp1/2Pbp3/1P4P1/P4r1P/6K1 b - - 15 52|h6h5 d5f6 d4f6 g1f2
0MHtG|1856|1k5r/1bpqp3/pp4p1/4p3/3P2n1/2NB2Q1/PPP3P1/3R1RK1 w - - 0 20|d4e5 d7d4 f1f2 g4f2 g3f2 h8h1 g1h1 d4f2
0Kaw5|1864|b4rk1/p4p2/1p1Q2p1/2p1n3/2P4q/1P2PpNP/P4P2/3RN1K1 b - - 2 31|h4g5 h3h4 g5h4 d6e5
0Apwh|1903|r3k3/ppqn1pp1/2p1pnp1/6N1/2PP4/3B4/PP1Q1PPr/2KR3R b q - 1 14|h2h5 g5e6 f7e6 d3g6
`,
mate1: `
0wg6f|600|1rbk1Q1r/2ppn1p1/p7/1pb1P1p1/4B3/2P1P3/P2B2PP/5RK1 b - - 2 19|h8f8 f1f8
06uiQ|600|3r1k2/p5pp/2p2p2/P7/1Rq5/8/1P3PPP/6K1 w - - 0 32|b4c4 d8d1
0xaIc|600|3r2k1/pb4pp/3N4/4p3/2P5/1P3p2/P4PpP/3R2K1 w - - 6 29|d6b7 d8d1
05EXk|604|5r1k/pp4pp/2p3q1/8/1Q4n1/2P1P1P1/PP4BP/R5K1 b - - 2 22|g4e3 b4f8
0JPQR|613|6k1/2p2p2/1p2p2p/3p4/1Q1P3q/3B2R1/5KPP/r7 b - - 7 33|g8h8 b4f8
0UGd2|615|r1b2rk1/p2p1ppp/4p3/3pP3/3q4/1P1B3Q/P1PK1PPP/R6R b - - 4 16|c8a6 h3h7
0FA5P|623|1k6/1p1n3p/q2N4/1N1b3B/P7/3n3P/5r2/R1R3K1 b - - 3 42|a6b6 c1c8
02ol0|648|rn3rk1/p4pp1/1p5p/2p1q3/4B3/2P2Q2/PP3PPP/R1B3K1 w - - 1 17|e4a8 e5e1
0bFS0|659|k1Rr4/pp3p1p/3r4/4B3/8/P7/5PPP/2R3K1 b - - 12 31|d8c8 c1c8
080uV|663|r3r1k1/1ppqbppp/p1n1bn2/8/1P6/P1Q1PN2/1B1NBPPP/R3K2R b KQ - 6 14|f6d5 c3g7
0wwQY|680|2rr2Qk/6bp/6pN/p7/P1Pp1Pp1/1q1P1R1P/7K/R7 b - - 6 33|d8g8 h6f7
0zqcw|694|r4Q1k/4N1pp/1pN5/8/p5qP/1PP5/1P4P1/5RK1 b - - 0 31|a8f8 f1f8
0fqZN|698|8/pp3k1p/2bQp1pB/4P3/7P/P5P1/5P2/1q4K1 w - - 3 37|g1h2 b1h1
0o0cH|725|1r3rk1/5ppp/B7/3p2P1/2PB1b1q/1P5P/P6K/R2Q2R1 w - - 0 24|h2h1 h4h3
0QlXJ|726|r1b1kb1r/1pp1pppp/p1N2n2/8/3q1B2/2N5/PPP2PPP/R2QKB1R b KQkq - 0 8|d4f4 d1d8
0sG9N|735|5k2/1p3pb1/p1qN2p1/8/5QP1/3R3K/P1P2P1P/4r3 b - - 2 27|c6c2 f4f7
0aru7|754|5bk1/5ppp/P2p4/8/4QP2/4P1P1/r2q2BP/5RK1 w - - 3 26|e4c4 d2g2
0lLwr|756|r4rk1/pp3pp1/2p4B/3p4/2P1n1Q1/P5PP/1q2PP2/3RR1K1 b - - 0 22|b2b6 g4g7
0OXbn|778|2br1rk1/6p1/7p/4Pp2/qppP1Q1N/2P3R1/1P4PP/1B5K w - - 2 32|f4h6 a4d1
0GePL|779|8/Pb6/8/8/6k1/4Q1p1/7p/7K w - - 2 66|e3e4 b7e4
0rrCP|800|r1b2k1r/p5pp/1qp5/P5N1/B4pn1/2Pp4/P3Q1PP/RNB3KR w - - 0 17|e2f2 b6f2
02xnk|805|8/6k1/1n2pr2/1R4Kp/p6P/P7/1P2R3/8 w - - 0 43|b5b6 f6f5
09ObR|830|3r1k1r/pbq2pp1/1p2BP1p/2p5/5Q2/2N2N2/PPP2PPP/3RR1K1 b - - 0 18|c7f4 d1d8
06Srr|839|8/R3Np2/p5p1/7p/1P5P/5k2/r7/5K2 w - - 20 53|e7d5 a2a1
0k0Ck|844|2rq1r1k/1b3NpB/p3pn2/1p1n2N1/3P4/P7/1PQ2PPP/2R1R1K1 b - - 0 18|f8f7 g5f7
0dPO5|866|8/6p1/6P1/3P4/4P1p1/4k1P1/3r2B1/5K2 w - - 9 56|e4e5 d2d1
0qwPG|870|r1b2rk1/p3bpp1/2pq2Np/1pp5/4P1n1/P1NP1Q2/BPP2PPP/R4RK1 w - - 4 14|h2h3 d6h2
0tJvZ|881|r1b2rk1/ppq1bppp/2n5/3B2NQ/8/8/P1P2PPP/R1B2RK1 b - - 4 13|g7g6 h5h7
0wlzh|895|1rr3k1/5p1p/4p1p1/2Qb2q1/2B5/1P1R4/P4PPP/3R2K1 w - - 0 28|c5a5 g5g2
0wjFH|912|1k3b1r/pppQ1Rpp/8/3p4/1P1P4/P3r1P1/2P3KP/q7 b - - 1 19|a1c3 d7d8
010Jc|923|rnb1k2r/bpqp1pp1/p3p3/7p/4P1n1/1NNB3P/PPP2PP1/R1BQ1R1K w kq - 1 11|d1e2 c7h2
12a8L|933|rn2rk2/ppp2p1p/5N2/5b2/1bPP4/4BP2/qP2Q1PP/2KR1B1R w - - 1 19|f6e8 a2a1
0kvFA|948|1b1rrk2/1p2n1R1/1Pp3p1/2PP2p1/4p1P1/4P1P1/1B4K1/7R b - - 6 34|e7d5 h1h8
0uoIN|960|2r2r1k/3b2pp/1q6/Rn3p2/1QBPp3/4P3/1P3PPP/2B2RK1 b - - 2 28|c8c4 b4f8
0dm3n|973|8/3Qbpk1/6p1/4q2n/1PN2p2/5P2/6PP/3r1B1K w - - 0 43|c4e5 d1f1
0DRQr|982|2R5/p4kB1/np2pPp1/7p/3P2r1/P2K4/8/8 b - - 1 33|g4f4 c8f8
0WOfE|995|r2q1rk1/p1pb1ppp/1p1b1n2/n2Pp1N1/2P5/2N5/PPQPBPPP/R1B1K2R b KQ - 4 10|f6d5 c2h7
0a1CJ|1006|r1bq1rk1/p2pppBp/2p1n1p1/4P1N1/7Q/2N5/PP3PPP/R3R1K1 b - - 0 16|g8g7 h4h7
0Iz1U|1019|3r2rk/p4Q2/1p3p1p/2p2Bq1/4P3/2P1b1PR/P6P/5K2 b - - 3 32|e3c1 f7h7
0WoBH|1032|rn1q1rk1/1b2npp1/pp2p3/3pP1N1/3P1P1Q/2b5/PP4PP/R1B2RK1 b - - 3 14|f7f6 h4h7
0zi7R|1042|1n4k1/7p/6pq/3pb3/2P3P1/r4N2/2R1K1PP/3Q1R2 w - - 2 25|f3e5 h6e3
0VFpg|1056|1r2r1k1/4q1pp/p3B3/4p2P/4b1Q1/P7/2P2P2/bN2K1R1 b - - 0 25|e7e6 g4g7
0tRsm|1067|r3k1R1/1pq2r2/p2p3p/2pQb2B/P3P3/8/1PP3PP/6K1 b q - 1 23|e8e7 d5f7
089ZS|1079|r3k2r/pp3p1p/2pQb3/6B1/1P2P2K/P5PP/5q2/R6R b kq - 8 21|h7h6 d6e7
01f6o|1091|r3kb1r/pp1qp1p1/2npNp2/7p/4Q3/6P1/PPP1PPKP/R1B2R2 b kq - 3 13|h5h4 e4g6
0VO3O|1105|r4r1k/1p5p/p4q2/4pN2/P2p3P/1P1P2Q1/4K1R1/6R1 b - - 0 30|f6f5 g3g7
0CAsd|1116|8/8/8/p7/8/3Q3P/r3r1PK/3k4 b - - 16 54|a2d2 d3b1
0EGMz|1129|r4rk1/pp1n2p1/3Q3p/2p1p2b/4P2q/1P5N/PBP2n2/R3KB1R w KQ - 0 19|h3f2 h4f2
0YvvV|1138|r2qr2k/ppp2R2/6Q1/8/6b1/P7/1PP1n1PP/R6K b - - 1 19|d8h4 g6g7
11zwh|1154|k6r/4R2p/1R4p1/5p2/p7/r6P/5PP1/6K1 b - - 0 30|h8b8 b6a6
0TtAK|1163|8/1Q6/2p2bk1/p3B2p/P2P3p/2P1nP2/1P1q2P1/6K1 w - - 3 34|b7c6 d2g2
0GyKc|1179|r2q4/5r1k/p2p2p1/5p2/PpBBPP2/8/5K2/7R b - - 1 28|h7g8 h1h8
0vAbI|1188|6k1/8/R3P2p/2N3p1/1p3n2/1P3NKP/Pr4P1/8 w - - 0 33|e6e7 b2g2
0Bd36|1201|8/pN1R3b/2p2k2/2N3p1/4n1P1/2P4P/PP2r2b/7K w - - 9 41|d7h7 e4g3
0eQSb|1213|2b2r1k/q5pp/4Q1N1/p2p4/P2P4/1P2R3/5PPP/6K1 b - - 4 28|h7g6 e3h3
04sGR|1230|r1b4r/1p1p1pp1/p1n1kb1p/4pN2/2P1P3/5N2/PP3PPP/2KR1B1R b - - 0 14|g7g6 d1d6
0cLAb|1240|rnbq2nr/pppp1Nb1/4k2p/6p1/4P3/6p1/PPPP3P/RNBQ1RK1 b - - 3 9|d8e7 d1g4
14IqF|1254|2r5/R3kppp/2P1p3/N7/3P4/7P/P1r2PP1/6K1 b - - 8 33|e7d6 a7d7
0GVJY|1260|5rk1/5pp1/7p/1P1RR3/8/3Q2PP/3N1P1K/r1q5 w - - 1 35|d3f3 c1g1
0BIPV|1271|3rr3/pbp2pkp/1p3np1/6q1/8/P1N1P2P/1PP1BPP1/3RQRK1 w - - 2 20|d1d8 g5g2
0kbSI|1283|8/3r1p1p/3B2p1/p3Q1k1/2B5/1KP1bP2/PP5P/2q5 b - - 9 34|g5h6 d6f8
0LZxi|1295|kr4r1/R5p1/6Rp/2pPp2P/4Pp2/1Q1B1P2/PK6/4q3 b - - 0 35|a8a7 g6a6
0lYQE|1310|4r2k/2p5/6p1/1P6/P2b3q/2Np1Q2/R2B1RP1/4r1K1 w - - 1 30|d2e1 e8e1
0LksK|1320|Q2k1b2/5P2/p2q1p2/1p1B4/8/P7/KP6/8 b - - 7 37|d8e7 a8e8
14JVP|1342|2N3k1/p5bp/6p1/Q3pnP1/4q3/8/PPP5/3RKR2 w - - 1 28|e1d2 e4e3
0EYYy|1345|1r2r1k1/p4p1p/3p2p1/2pPq3/2P5/1P4KP/P5B1/1R1Q1R2 w - - 1 31|g3f2 e5e3
0EI7y|1350|6k1/1p3p1p/p1p5/3pQ2N/3P4/4PK2/2q5/8 b - - 5 55|c2g6 e5b8
09kPv|1370|r4rn1/1pp3kp/p5p1/3P4/1PP1n1q1/2N5/P6P/1RQ1NR1K w - - 0 24|f1g1 e4f2
01bwq|1385|r1b2k1r/pppq1ppp/1n6/1B1PQ1B1/8/2P5/P4PPP/R3K2R b KQ - 2 15|d7d6 e5e8
0IU7W|1395|6r1/p2rk3/4bp2/5N2/8/1P4Q1/q4PPP/5RK1 b - - 3 28|e7d8 g3b8
0U0bm|1412|1Q6/p1r5/4P2k/7p/P4Pn1/2q5/3K4/3R1Q2 w - - 1 50|d2e2 c3e3
0E2BS|1420|4rrk1/Q5pp/2p3q1/3bpp2/2N2n2/1P1P2N1/P1P2R1P/5RK1 w - - 1 25|c4e5 f4h3
0B87M|1432|r5kr/pb5p/1p3nBB/2pPq3/6Q1/2N5/PP6/2K2R1R b - - 0 27|f6g4 g6f7
0FHPh|1444|4r3/3k2Q1/1Pp5/3q2pP/P4rP1/5P2/4R1K1/8 b - - 8 41|d7d8 g7c7
0XSLF|1454|5kr1/ppp4p/1q3r2/8/7Q/7P/P1P1RPP1/6K1 b - - 2 30|f6g6 h4e7
0bQvp|1466|5k2/6p1/P3p1bp/1p2P2N/5PK1/P1P2B2/3r1b2/4R3 w - - 0 53|a6a7 g6f5
0aVfV|1488|8/3rb1Q1/p1qp1p2/4pk2/8/1P6/PKP5/6R1 b - - 0 41|d7c7 g7g4
0QMuA|1497|2Q5/4kpp1/6p1/1p2p3/n3P2P/5PP1/Pq1KB3/8 w - - 1 35|d2e3 b2d4
`,
mate2: `
0r2A4|656|2r1r1k1/p1q2pp1/7p/3Q4/1P1N4/2P5/P4nPb/R1B2R1K w - - 1 24|f1f2 e8e1 f2f1 e1f1
0B0MH|662|4r3/2R1bk2/8/4Qp2/P4Bq1/6Pp/1P3P1P/6K1 w - - 0 32|a4a5 g4d1 e5e1 d1e1
0qveW|679|2R2rk1/pp2nppp/1q2p3/8/Q7/5N2/PP3PPP/2R3K1 b - - 0 22|f8c8 c1c8 e7c8 a4e8
0yW3q|688|3q3k/2p3p1/2B1Q2p/1P6/5b2/6RP/5PP1/6K1 w - - 6 36|g3g7 d8d1 e6e1 d1e1
11tnE|696|r4rk1/1pp1Q1bp/p5p1/5q2/8/1P6/1PP2PPP/R1BR2K1 w - - 1 21|d1d7 f5f2 g1h1 f2f1
0Pev0|710|1R6/5r2/3p3k/2bP3p/1p3p1P/4pP2/2B1K3/8 b - - 0 44|f7g7 b8h8 g7h7 h8h7
0lIfN|718|1k2r3/2p2R1p/1p1p4/p2P2P1/2P1q2P/6bQ/PP6/1K3R2 w - - 3 42|b1a1 e4e1 f1e1 e8e1
12u4h|722|6k1/5pp1/r2p1np1/6N1/1p1P4/RR5P/2P3PK/8 b - - 0 32|b4a3 b3b8 f6e8 b8e8
13S9Z|730|r3kb1r/1p3pp1/2p1p1p1/p2nq1B1/2P5/6NP/PP1Q1PP1/2KR3R b kq - 0 15|d5b6 d2d8 a8d8 d1d8
0BmOp|741|1r4k1/1p3ppp/3Q4/p2p4/3P4/Kb2P3/2q2PPP/8 b - - 1 27|c2c4 d6b8 c4c8 b8c8
0LEnG|753|1k1rR3/ppq5/1n6/2p2Q2/2P5/1P5P/P4PP1/6K1 w - - 3 30|e8e3 d8d1 e3e1 d1e1
0TTwM|764|1qr3k1/3bbppn/p3p2p/1p1pP3/5P2/P2QP3/NP4PP/1B3RK1 b - - 2 23|b8a7 d3h7 g8f8 h7h8
0hzAj|767|r2r2k1/1b2bpp1/2q2B1p/3p4/ppP5/5N1P/P1Q2PP1/1BRR2K1 b - - 0 24|c6f6 c2h7 g8f8 h7h8
0Yt3n|789|r3rb2/2Q2pkp/1p4p1/8/3q4/P7/1P3PPP/R1B1R1K1 w - - 1 24|e1e8 d4d1 e8e1 d1e1
0nhra|798|6k1/6p1/7p/p4R2/r4b2/1pP4P/1P3PP1/3R2K1 w - - 0 35|d1d4 a4a1 d4d1 a1d1
0z9zr|809|4kb1r/1p2q1pp/p4n2/1b1p2N1/8/4B1Q1/PPr2PPP/RN3RK1 w k - 2 17|f1c1 c2c1 e3c1 e7e1
0D7jf|817|4r1k1/ppp5/2nb2p1/3p1r1p/3P4/1BP2N1Q/PP3RPP/4q1K1 w - - 0 21|f3e1 e8e1 f2f1 e1f1
07Ecg|831|r5k1/1R3pp1/4pn1p/3n4/2pP4/2P2N1P/2QB1PPK/q7 b - - 4 27|a8a2 b7b8 f6e8 b8e8
0JjVv|841|4r1k1/ppp1r1p1/3nNp1p/3p1P2/3P2Q1/1P4R1/P1q3PP/R5K1 w - - 0 24|e6g7 e7e1 a1e1 e8e1
06fev|850|7k/ppp3p1/5pQp/8/8/1P6/PB1q1PPP/4rRK1 w - - 4 27|b2f6 e1f1 g1f1 d2d1
0LCg0|860|2k3r1/ppp2p2/5p1p/3N4/2P3B1/P7/1b3PP1/3R2K1 b - - 0 22|g8g4 d5e7 c8b8 d1d8
0qo1y|870|5rk1/5rp1/2pq3p/1pNp4/1P6/2P1n2P/2Q2PP1/2R2R1K w - - 10 31|f2e3 f7f1 c1f1 f8f1
0SCZr|875|3r2k1/R2N2bp/3P2p1/p3pp2/P7/4P3/8/7K b - - 0 41|g7f8 d7f6 g8h8 a7h7
0XV15|890|8/p3bk1p/3p4/3P1p2/N3Rpq1/2R5/PP1B1PPP/6K1 w - - 0 29|e4f4 g4d1 d2e1 d1e1
10yiJ|895|r1b4k/1p3QBp/p3n3/2q1p3/3NP3/2P5/P1P3PP/5RK1 b - - 2 25|e6g7 f7f8 c5f8 f1f8
0RTdm|907|4Rnk1/pp4pp/2p5/8/8/7B/P1P2PKP/2q5 b - - 13 32|c1c2 h3e6 g8h8 e8f8
0e61O|914|6k1/1q3pp1/p3p3/Pp2r1B1/nP1p2QP/6R1/N4P2/2r3K1 w - - 0 42|g5c1 e5e1 g1h2 e1h1
0Evtx|924|6r1/pbb1k1rp/2p1p3/5p2/8/2N5/PPP2PPP/R2QR1K1 w - - 4 20|d1e2 g7g2 g1f1 g2g1
0kVUu|935|8/p5pk/1p1Q1q2/3p2p1/P5K1/2P2P2/6P1/8 w - - 1 48|d6d5 f6f4 g4h5 f4h4
05U9v|942|rn6/1k1R2p1/1pp5/8/5Q2/p7/q4PPP/3R2K1 b - - 0 24|b8d7 d1d7 b7a6 f4a4
0rjl3|953|1R6/6pk/8/5KPp/8/7r/8/8 b - - 0 51|h5h4 g5g6 h7h6 b8h8
0j6Oz|963|r4r2/p3ppkp/2ppb1p1/q7/4n3/2N5/PPPQBPPP/1K1R3R w - - 0 14|c3e4 a5a2 b1c1 a2a1
0M0fW|973|2k5/pp1r1rp1/2Q5/2P1P1qp/1R3p2/P1P5/5P2/1R3K2 b - - 0 30|b7c6 b4b8 c8c7 b1b7
120Cl|981|1r3rk1/4bp1p/p1q1pP2/1p1b4/1PpB1P2/P1P5/4Q1PP/3R1RK1 b - - 0 23|e7d6 e2g4 g8h8 g4g7
07MUS|993|4rk2/p2q1p1p/3p1Qp1/6P1/2P2PN1/P5P1/5P2/RB2nK2 w - - 5 31|g4h6 d7h3 f1g1 e1f3
0LnE4|1000|r2r2k1/1p1b2Pp/pqnP4/4pp2/1P3Q2/P4N2/1B3PP1/R3KB1R b KQ - 0 21|e5f4 f1c4 d7e6 c4e6
062su|1011|8/8/4k3/2p3R1/3bBp2/4rP1P/2P1K1P1/8 w - - 3 39|e2d2 d4c3 d2c1 e3e1
0Na7g|1021|r3r1k1/2R2pbp/p5p1/1p1Q4/4B3/5P1q/P1R1KP2/8 b - - 3 29|a8d8 d5f7 g8h8 f7g7
0N4eF|1030|5qrk/1p2R3/p5pb/2p5/P1Pp1rN1/3P3Q/1P5P/5R1K w - - 2 34|g4h6 f4f1 h1g2 f8f2
0atf4|1039|r2q1rk1/1b3p2/pp2pP1p/6p1/P2p3B/3P4/2P2PPP/R2QKB1R b KQ - 0 19|g5h4 d1g4 g8h7 g4g7
01wS5|1051|b5rk/6p1/qNpQR2p/5p2/3P4/5P2/1P4PP/6K1 b - - 1 32|a6b6 e6h6 g7h6 d6h6
048dz|1059|r1b1kb1r/p1qnpppp/2p5/4p1N1/1p1P1Q2/1BN5/PPP2PPP/R3K2R b KQkq - 0 11|e5f4 b3f7 e8d8 g5e6
00nCh|1069|3r1rk1/ppp2pp1/8/3nP3/2PPN1q1/3Q4/PP6/5K1R b - - 0 24|d5f4 e4f6 g7f6 d3h7
059NN|1077|8/6R1/1k1B4/1B3p2/1P2bP2/1K2n3/2r5/8 w - - 4 56|b5d7 e4d5 b3a4 c2a2
0ASEE|1086|5rk1/ppRb2pp/4p2r/3p4/8/P3QnNq/1P3PP1/1B3R1K w - - 0 24|g2h3 h6h3 h1g2 h3h2
01q3y|1099|rnb2r2/ppp2B1k/3p3p/2b4Q/4P3/3P4/PP1NKPPP/q7 b - - 0 14|a1b2 h5g6 h7h8 g6h6
0DB0b|1107|r1b2rk1/pp1p1p1p/4pP2/4qRp1/1PB1P1Q1/P7/6PP/R6K b - - 1 20|e6f5 g4g5 g8h8 g5g7
0Xgp3|1117|2b5/3r2k1/4pqB1/p3N3/1p6/8/P1Qr1PPP/R3R1K1 w - - 1 31|c2c8 f6f2 g1h1 f2g2
0UwJL|1126|r2r4/2R3pk/5p1p/1Pp1p3/8/8/5PPP/3R2K1 w - - 2 31|d1d8 a8a1 d8d1 a1d1
0PW5p|1135|5R2/4N1pk/2p5/6P1/4n2P/2r5/6K1/8 b - - 2 38|c6c5 g5g6 h7h6 f8h8
0YBZv|1146|4rk1r/pq3pp1/3R1Bp1/2p5/8/7P/PPP1QPP1/4R1K1 b - - 0 23|e8e2 d6d8 e2e8 e1e8
0hHXz|1156|6k1/p5pp/4q2r/3N4/1PPB4/7P/P3prP1/2Q3RK w - - 4 28|d4f2 h6h3 g2h3 e6h3
08LWd|1164|r6r/p3kp1p/b1p1p3/3NP1Q1/P2P4/3q4/2p2PPP/2R3K1 b - - 0 20|e7d7 g5e7 d7c8 e7c7
03XGl|1175|r2q1rk1/1bpn2b1/pp4Q1/5p2/2BPp3/P6P/1PP2PPN/R4RK1 b - - 4 18|g8h8 g6h5 g7h6 h5h6
0pn0H|1183|2r2rk1/pp3p1p/3Q2p1/2RP4/3q4/8/P4PPP/R5K1 w - - 1 20|c5c8 d4a1 c8c1 a1c1
0vFIu|1193|6k1/p5b1/1p5p/6p1/5Bq1/P1PQ2P1/1P3R1K/r7 w - - 8 42|f4d6 g4h5 h2g2 h5h1
0jRnE|1203|3r1rk1/p6p/1p3P2/4K3/PP6/6RP/3p4/8 b - - 1 39|g8f7 g3g7 f7e8 g7e7
06PPM|1211|1r3rk1/QPp2ppp/3p4/7q/2B1Pn2/2N2P2/PP3P1P/R5RK w - - 7 19|a7d4 h5f3 g1g2 f3g2
0gJCL|1221|2kr1b1r/pp3ppp/2p5/4P3/1n3P2/2K5/PP3BPP/RN5R w - - 0 16|g2g3 d8d3 c3c4 b7b5
0QtoB|1231|5r1k/pp3rp1/2p1p2B/3n1p2/4q3/6RQ/PP4PP/5RK1 b - - 0 31|g7h6 h3h6 f7h7 h6f8
0Ckr9|1242|r7/pp6/5k2/2q1pn2/2P5/2N2P2/PPP3PP/R2QR1K1 w - - 1 27|g1h1 f5g3 h2g3 a8h8
0PJfd|1251|4Q3/5ppk/5P2/p3p2p/4Bq2/P1P2P1K/6PP/3r4 b - - 0 35|h7h6 e8h8 h6g5 h8g7
0BqWb|1260|3rn3/3r3k/2q4p/p1N1P1pP/1pB2p2/1P3b2/1Q3B2/R3K1R1 w Q - 3 40|a1c1 d7d1 c1d1 d8d1
0bqNX|1270|7k/ppb1q1pp/8/4p3/1PB1P2P/P4QPK/3p4/2r2R2 b - - 7 34|d2d1q f3f8 e7f8 f1f8
00hSr|1280|r4rk1/5p2/1q2pnRP/p2p4/1ppP4/2P1P3/PPQN1P2/2K4R b - - 0 21|f7g6 c2g6 g8h8 g6g7
0EeQO|1290|8/1p1b1kpB/p2B1p2/3P4/2P1R1P1/1r5K/7P/8 w - - 0 37|h3h4 g7g5 h4h5 b3h3
0wQfp|1299|r6k/pp3r1p/5p2/2p5/4pP2/1PQnPq2/PB1P2RP/5RK1 b - - 8 26|f3h3 c3f6 f7f6 b2f6
0ish0|1308|1r4k1/p4p2/4bQ1p/q1p3p1/3pN2P/5N2/P1PK1PP1/4R3 w - - 2 25|d2e2 e6c4 e2d1 b8b1
07QDy|1320|4r1r1/pp3p1k/5p1p/6q1/8/P1P2R2/5PPQ/4R1K1 w - - 10 27|e1e8 g5c1 e8e1 c1e1
08HTe|1328|8/pp2NQpk/7p/4q3/8/1P5P/P3nPPK/8 w - - 7 40|h2h1 e5a1 h1h2 a1g1
0g8NL|1337|5r1k/7p/P2p3q/1QpP4/3b4/6P1/1P4rP/1R2R2K w - - 0 33|h1g2 f8f2 g2h1 f2h2
05Pzc|1347|rnb2rk1/pp4pp/2p5/3p1p2/3Pn2q/2NBPP2/PP4Pb/R1BQRNK1 w - - 0 13|f1h2 h4f2 g1h1 e4g3
09rQp|1356|3r4/5p2/2k1p2p/6r1/4PQ2/5P2/2q3PP/RR5K w - - 2 31|b1c1 d8d1 c1d1 c2g2
0bzkR|1367|5k2/3P1pp1/4p2p/4P3/3N1P2/7q/3Q1Kb1/8 b - - 4 37|f8e7 d4c6 g2c6 d7d8q
0K6ik|1377|R3r3/4rpkp/1N6/K1N3Pp/1P5P/2P5/3Rb3/8 w - - 9 40|a8e8 e7a7 c5a6 a7a6
0rL75|1386|1k1B2nr/1pp2pp1/p1p5/2b1p2p/4P1qN/3P1P1b/PPPN2P1/R3QRK1 w - - 1 15|g1h1 h3g2 h4g2 g4h3
10DLA|1395|r1b1r1k1/1pqn1pb1/2p2np1/p3p1N1/4P1NQ/2PP4/PP2BRPP/R5K1 b - - 3 17|f6g4 h4h7 g8f8 f2f7
0Z48E|1404|5Q2/6pk/5p1p/3Rnn2/8/7P/2r2N2/7K w - - 1 39|f2g4 f5g3 h1g1 e5f3
0wPBV|1415|7k/1b5p/2p3p1/2B2p2/PPB1p3/2b5/3r1PPP/1R3K2 w - - 1 24|b1b3 d2d1 f1e2 d1e1
0Of4b|1426|2k4r/ppp4p/2n3pQ/4q1B1/3p4/3p2P1/PPP3P1/R3K2R w KQ - 0 19|e1d1 e5e2 d1c1 e2c2
0HpVa|1433|r1b1k1nr/pppp1ppp/5q2/8/4P1n1/2N2B2/PPPP1KPP/R1BQ3R w kq - 4 8|f2g1 f6d4 g1f1 d4f2
0IXn3|1444|6qk/p2R1rPp/1p6/4Q3/8/2P2P2/6PK/8 b - - 0 44|g8g7 d7d8 f7f8 d8f8
0JnP1|1455|8/R1R3pk/7p/5p2/4p2P/4P1P1/4bP2/1r4K1 w - - 3 41|g1g2 e2f3 g2h3 b1h1
0asUk|1463|2b3k1/p4p2/2p5/2N3p1/1P1p1npP/5PK1/P3r3/2R3R1 w - - 0 30|h4g5 f4h5 g3h4 e2h2
0qDxG|1472|r4rk1/1p3pp1/p3b2p/3p4/1n4nP/2NP1Nq1/1B2P1B1/R2Q1K1R w - - 2 19|d1e1 g4e3 f1g1 g3g2
0qQO7|1484|r2qrbk1/1bp2pp1/pn1p3p/1p1nP3/3PN3/1P1Q1N1P/PBB2PP1/R3R1K1 b - - 1 18|d5f4 e4f6 d8f6 d3h7
0uLBl|1492|5rrk/2R1R1p1/p2P3p/8/1p5P/4Q3/1q3PPK/8 b - - 5 37|f8f2 e3h6 g7h6 e7h7
0AfAr|1502|6rk/1p2q1p1/4p1Rp/3p4/p2P1PQ1/4P2P/5PRK/r7 b - - 5 38|a4a3 g6h6 g7h6 g4g8
0Xurf|1512|2r3k1/2rbR2p/p2p2pB/3P4/4NPP1/7P/P7/7K b - - 4 37|d7b5 e4f6 g8h8 h6g7
0NKFM|1520|7k/6p1/8/5pK1/7p/1Q2R1P1/5q2/7r b - - 1 47|h4g3 e3e8 h8h7 b3g8
0M2sr|1529|4r1k1/pp1b1ppp/8/2P5/2p1q1n1/5N2/PP3PPP/R1Q2K1R w - - 0 21|h2h3 e4e2 f1g1 e2f2
0T9zz|1540|5rk1/4pp2/2pp2p1/p1p3NR/P1P1PP2/1q1P2Q1/6K1/8 b - - 0 25|g6h5 g5e6 g8h8 g3g7
04kFZ|1548|r2qr1k1/ppp2p1p/5pPB/8/6Q1/2Pp4/P1B3PP/bN3K1R b - - 0 19|d3c2 g6h7 g8h7 g4g7
0Oo1S|1560|8/pb4kp/1p3qp1/8/3p4/P1P1Q1P1/6BP/7K w - - 0 32|c3d4 f6f1 e3g1 b7g2
09Aly|1566|8/5k1p/8/p2K4/5PR1/3r2P1/2r4P/R7 w - - 6 44|d5e5 c2e2 e5f5 d3d5
0kjCh|1577|r1bqkb1r/pp1pp2p/4Pp2/3Q3p/8/8/PPP2PPP/RNB1K2R b KQkq - 1 10|f8g7 d5h5 e8f8 h5f7
0iVkb|1586|r3k2r/5ppp/b1Pppq2/p7/2P1P3/1QNn4/PP1BNnBP/R4K1R w kq - 3 17|f1g1 f2h3 g2h3 f6f2
0eVe0|1597|r1b2r2/8/p1P1N1kb/1p1qp3/7P/8/PPP5/R3K1QR b KQ - 1 28|g6h5 e6g7 h6g7 g1g5
0llha|1609|2k2Q2/pp6/1r4P1/3RP3/b1r2P2/8/PqPK4/8 b - - 2 36|c8c7 f8d8 c7c6 d8d6
0Si5t|1615|5k2/2qn1p2/1p1P2p1/2p1p3/2P1P1PQ/3BbP2/r3N1K1/7R b - - 0 35|c7d6 h4d8 f8g7 d8h8
0M90o|1628|r2qkb1r/ppp2ppp/3p1n2/4N1B1/4P1b1/1BN5/PPP2PPP/R2QK2R b KQkq - 0 9|g4d1 b3f7 e8e7 c3d5
0FExD|1634|r4r1k/pp3p1B/5p1R/q1p5/8/4P1P1/PpQ2PP1/1K6 b - - 0 22|a8d8 h7g8 h8g7 c2h7
04Q6b|1647|r7/5k1R/2p2P2/3p4/pp6/qP1Br3/P1P1N1R1/1K6 b - - 1 28|f7f6 g2g6 f6e5 h7h5
0Ejxh|1653|8/2k5/7R/p1P2BB1/2b2P1P/P3b3/7r/2K5 w - - 5 42|c1b1 c4a2 b1a1 e3d4
0u88D|1666|6r1/p3q1rk/1p2PRbp/3p4/8/2P1B1PQ/PP5P/6K1 b - - 2 34|h6h5 h3h5 g6h5 f6h6
0Dxl8|1675|3r1r2/pp5k/5pRp/q2n4/3Q4/2PP1P2/P1PK1P1P/6R1 b - - 5 23|d8d7 g6h6 h7h6 d4h4
0bcN0|1683|8/2pr4/1b1r3p/p1pPk3/5R2/P4K2/5P1P/3R4 b - - 0 37|d6d5 d1e1 e5d6 f4f6
0vZyo|1694|2k2r2/1pp5/p3p3/4P3/3Q1Bp1/2P2q2/PP4pP/3R2K1 w - - 4 28|f4g3 f3f1 d1f1 g2f1q
09Qv5|1702|5rk1/5ppp/p6b/1p1N1Q2/4P2q/8/PPPr4/1K4R1 b - - 1 26|h4f2 d5f6 g8h8 f5h7
05egf|1712|2q3k1/p2brppp/1p2p3/3pP3/3P4/Q4N2/P4PPP/4K2R w K - 0 22|a3e7 c8c1 e1e2 d7b5
0dNyQ|1723|r1b3k1/pppn2b1/3pR2B/7p/2Pq4/2nB4/PP1K2Q1/R7 b - - 3 20|d7c5 e6e8 g8f7 g2g6
0suc8|1733|7k/p3qrpp/1p2N3/2p5/1P4Q1/P5P1/1BPP3P/6K1 w - - 3 28|e6g7 e7e1 g1g2 e1f1
0nghg|1743|1R6/P4k1p/3p3P/2pPbPK1/r6P/8/8/8 w - - 3 50|a7a8q e5f6 g5h5 a4h4
0BLYf|1752|r6k/pp3Rb1/8/3p4/4n3/6Pp/PP5N/R6K w - - 0 34|f7b7 e4g3 h1g1 g7d4
0sS9u|1759|5rk1/1p4pB/r1p5/4R1PR/5n2/1KP5/8/8 b - - 2 36|g8f7 g5g6 f4g6 h5f5
0qke4|1765|5r1k/pR4pp/2p5/2P5/3q1P2/4r1P1/2Q4P/1R3BK1 w - - 1 36|c2b2 e3g3 g1h1 g3g1
0qx95|1781|r1bq1rk1/ppp1p1bp/4p1p1/6N1/2P3B1/2Nn4/PP3PPP/R1BQK2R w KQ - 1 12|e1e2 f8f2 e2e3 d8d4
10xZu|1788|6k1/R4p2/P3p1bp/4b3/2r3P1/4PQP1/5P1K/4r3 b - - 0 36|g6e4 f3f7 g8h8 f7e8
0ZmqD|1798|1r2r3/1p4k1/p1q1b3/5p2/8/2Q3P1/PP3KP1/7R b - - 7 30|g7f8 c3f6 e6f7 h1h8
00ZEc|1808|1r3bk1/5p2/3P1qRP/r1n1p3/ppB5/P2Q1P2/1PP5/1K6 b - - 0 35|g8h7 g6g7 h7h6 d3h7
0cUEX|1818|r7/pp3pk1/6p1/8/3r1nPK/1BN5/PP5P/R4R2 w - - 5 25|f1f2 a8h8 h4g3 h8h3
00ioV|1827|6k1/5Rp1/p6p/1p2P3/1qp1pNQ1/2n1P3/5KPP/3r4 b - - 0 31|g8f7 g4e6 f7f8 f4g6
0JdzY|1837|3r1r2/pp4k1/4qpR1/2pN3p/1nP2P1P/3R4/PPQ5/2K5 b - - 0 24|g7g6 d3g3 g6h6 c2g6
0wQgW|1845|1k4r1/ppp5/8/3Pp2Q/2P3pP/3PR3/P3R1PK/2q2r2 w - - 1 30|h5e5 g4g3 e5g3 f1h1
0EVtf|1859|r3q2k/ppp1N1p1/4Q2R/3p4/4b3/8/PP4P1/K7 b - - 0 25|g7h6 e6h6 e4h7 h6f6
0mTuM|1861|2rq3r/pb3pk1/4p1p1/2b1P3/4BP2/2N5/PP2Q1PP/R4R1K w - - 4 22|e4b7 h8h2 h1h2 d8h4
0kOvb|1873|3b4/6p1/1p6/p1p1p1np/4k3/1BP1N2P/PP3KP1/8 b - - 0 30|h5h4 b3c2 e4f4 e3d5
0XKJS|1887|7q/pp3Q1P/2p5/2kp4/2n5/4p3/N6R/1K6 w - - 0 44|f7g8 c4a3 b1c1 h8a1
0CJ5Y|1897|r3kb1r/1bq2ppp/p1np4/1p3P2/3BN3/1PP5/1P2Q1PP/R4RK1 b kq - 0 18|c6d4 e4f6 e8d8 e2e8
`,
};
export const PUZZLES = Object.entries(ROWS).flatMap(([theme, text]) => text.trim().split('\n').map(r => { const [id, level, fen, moves] = r.split('|'); return { id, theme, level: +level, fen, moves: moves.split(' ') }; }));
