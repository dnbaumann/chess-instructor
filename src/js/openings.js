// The lesson book. Each line is written like annotated chess notation: a move, then an optional {note}.
// Notes are attached to positions, so a shared start only needs its notes once, in the first line that has it.
// Within one opening the student's side always has a single move to learn in any position.
import { Chess } from '../vendor/chess.js';

export const OPENINGS = [
{ id: 'italian', name: 'Italian Game', side: 'w', about: 'Put a bishop on c4, aim at f7, and castle quickly.',
  ideas: ['Point the bishop at f7, the square only the king defends.', 'Prepare d4 with c3 so you can build a pawn centre.', 'Castle early, then bring the rook to e1.'],
  lines: [
  ['Giuoco Piano', `e4 {Takes space in the centre and frees the bishop and queen.} e5 {Black claims an equal share of the centre.} Nf3 {Develops with a threat: the e5 pawn is attacked.} Nc6 {Black defends e5 and develops.} Bc4 {The Italian bishop. It eyes f7, Black's weakest square.} Bc5 {Black mirrors you and eyes f2.} c3 {Prepares to push d4 with a pawn ready to recapture.} Nf6 {Black attacks your e4 pawn.} d3 {Protects e4 calmly. You can still play d4 later, when it is better supported.} d6 {Black supports e5 and frees the other bishop.} O-O {King safe, rook ready for the centre.} O-O Re1 {Supports e4 and prepares the d4 push.} a6 {Makes room for the bishop to retreat to a7.} Bb3 {Steps back before ...Na5 or ...b5 can hit it.} Ba7 h3 {Stops a pin with ...Bg4. Next comes Nbd2, Nf1 and Ng3, heading for the king.}`],
  ['Two Knights: attack on f7', `e4 e5 Nf3 Nc6 Bc4 Nf6 {The Two Knights. Black attacks e4 but leaves f7 less guarded.} Ng5 {Knight and bishop both hit f7.} d5 {The only good way to block the bishop.} exd5 {Take, and the knight on c6 is hit too.} Na5 {Black gives up a pawn to chase your bishop.} Bb5+ {Check, so you keep the extra pawn and choose where the bishop goes.} c6 dxc6 {Take the pawn and open up Black's queenside.} bxc6 Be2 {Safe and solid. You are a pawn up; Black has quick development in return.} h6 {Kicks your knight.} Nf3 {Step back out of danger.} e4 Ne5 {A strong central post instead of a full retreat.}`],
  ['Fried Liver Attack', `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 {The natural recapture, and a famous mistake.} Nxf7 {You give a knight to drag the king into the open.} Kxf7 Qf3+ {Check, and a second attacker on d5.} Ke6 {The only way to hold the knight on d5. The king is now in the middle of the board.} Nc3 {Another attacker on the pinned knight. Black is under huge pressure.}`]] },

{ id: 'ruy-lopez', name: 'Ruy Lopez', side: 'w', about: 'Press the knight that guards e5 and build a lasting edge.',
  ideas: ['Bb5 puts pressure on the knight that defends e5.', 'Keep the bishop with Ba4 and Bb3, then Bc2.', 'Build the big centre with c3 and d4.'],
  lines: [
  ['Closed Ruy Lopez', `e4 {Takes the centre and opens lines.} e5 Nf3 {Attacks e5.} Nc6 {Defends e5.} Bb5 {The Ruy Lopez. You pressure the defender of e5.} a6 {Asks the bishop to decide.} Ba4 {Keeps the pressure. Taking on c6 at once would not really win the e5 pawn.} Nf6 {Attacks e4.} O-O {Castle first. If Black takes e4, you get it back with play.} Be7 Re1 {Now e4 is protected and Bxc6 followed by Nxe5 is a real threat.} b5 {Black ends that threat by chasing the bishop.} Bb3 {Back on the line to f7.} d6 c3 {Prepares d4 and gives the bishop a home on c2.} O-O h3 {Stops ...Bg4, which would undermine d4.} Na5 {Hunts your good bishop.} Bc2 {Saves it. This bishop matters in a later attack.} c5 d4 {The centre you have been preparing all along.}`],
  ['Berlin Defense', `e4 e5 Nf3 Nc6 Bb5 Nf6 {The Berlin, famous for being hard to crack.} O-O Nxe4 {Black grabs the pawn, but the king is still in the middle.} d4 {Opens the centre at once.} Nd6 {Hits your bishop.} Bxc6 {Trade before moving on.} dxc6 dxe5 {Win the pawn back and hit the knight.} Nf5 Qxd8+ {Queens come off and Black can no longer castle.} Kxd8 Nc3 {Develop. You have four pawns against three on the kingside, which is your long-term plan in the endgame.}`],
  ['Open Ruy Lopez', `e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 {Black takes the pawn and wants active pieces.} d4 {Strike the centre while the king is there.} b5 Bb3 {Back to safety, still facing f7.} d5 {Black holds the knight in place.} dxe5 {You win the pawn back.} Be6 c3 {Gives the bishop c2 and controls d4.} Bc5 Nbd2 {Challenges the knight on e4, Black's best piece.}`]] },

{ id: 'scotch', name: 'Scotch Game', side: 'w', about: 'Open the centre on move three and get your pieces out fast.',
  ideas: ['Open the centre straight away with d4.', 'Use your freer pieces before Black catches up.', 'Meet early queen moves by developing with threats.'],
  lines: [
  ['Mieses Variation', `e4 {Takes the centre.} e5 Nf3 {Attacks e5.} Nc6 d4 {The Scotch. You open the centre at once.} exd4 Nxd4 {Your knight stands proudly in the middle.} Nf6 {Attacks e4.} Nxc6 {Trade first, so that the next push gains time.} bxc6 e5 {Kicks the knight.} Qe7 {Attacks e5 and pins the pawn against your king.} Qe2 {Protects e5.} Nd5 c4 {Kicks the knight again.} Ba6 {Black pins the c4 pawn against your queen.} b3 {Holds c4 firmly. The position is unbalanced, with your space against Black's activity.}`],
  ['Classical: bishop to c5', `e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 {Attacks the knight on d4.} Be3 {Supports it, and sets up a discovered attack on the c5 bishop.} Qf6 {Piles up on d4.} c3 {Now d4 is rock solid.} Nge7 Bc4 {Develops toward f7.} Ne5 {Hits the bishop.} Be2 {A calm step back that guards g4.} Qg6 {Attacks e4 and g2.} O-O {Castle anyway. Taking on e4 costs Black valuable time.}`],
  ['Queen raid with ...Qh4', `e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 {Attacks e4 early with the queen.} Nc3 {Defend by developing.} Bb4 {Pins the defender.} Be2 {Offers the e4 pawn for fast development.} Qxe4 Nb5 {Threatens the fork on c7.} Bxc3+ bxc3 Kd8 {Covers c7, but Black can no longer castle.} O-O {You have a strong attack for one pawn.}`]] },

{ id: 'vienna', name: 'Vienna Game', side: 'w', about: 'Develop the queenside knight first, then strike with f4.',
  ideas: ['Nc3 guards e4, so the f4 push comes with more support.', 'Open the f-file and aim a rook down it.', 'Castle kingside and attack on that side.'],
  lines: [
  ['Vienna Gambit, main line', `e4 {Takes the centre.} e5 Nc3 {The Vienna. It protects e4 and keeps the f-pawn free.} Nf6 f4 {The Vienna Gambit. You challenge e5 at once.} d5 {The best answer: strike back in the centre.} fxe5 {Remove the e5 pawn and open the f-file.} Nxe4 Nf3 {Develops and stops ...Qh4+.} Be7 d4 {Supports e5 and opens the bishop.} O-O Bd3 {Challenges the knight on e4 and points at h7.} f5 {Black props up the knight.} exf6 {Takes in passing and opens the position.} Bxf6 O-O {Your king is safe and your pieces face Black's king.}`],
  ['Gambit accepted', `e4 e5 Nc3 Nf6 f4 exf4 {Taking looks natural, but it lets you push.} e5 {The knight has no good square.} Ng8 {Back home. You are far ahead in development.} Nf3 {Develops and prevents ...Qh4+.} d6 d4 {Takes the whole centre.} dxe5 Qe2 {Pins the e5 pawn, so you win it back.} Be7 Qxe5 {You win one pawn back, and f4 is next.} Nf6 Bxf4 {You have your pawn back and easy development.}`],
  ['Quiet: knight to c6', `e4 e5 Nc3 Nc6 Bc4 {Aims at f7.} Nf6 d3 {Protects e4 and opens the other bishop.} Bc5 f4 {The same pawn break, now with a bishop behind it.} d6 Nf3 {Develops and prepares to castle. The f-file will be yours.}`]] },

{ id: 'kings-gambit', name: "King's Gambit", side: 'w', about: 'Offer a pawn on move two for the centre and an open f-file.',
  ideas: ['Give the f-pawn to pull Black off the centre.', 'Play Nf3 early to stop the queen check on h4.', 'Castle and attack f7 down the open f-file.'],
  lines: [
  ['Kieseritzky Gambit', `e4 {Takes the centre.} e5 f4 {The King's Gambit. You offer a pawn for the centre and the f-file.} exf4 {Black accepts.} Nf3 {Stops ...Qh4+ and develops.} g5 {Protects the f4 pawn and plans ...g4.} h4 {Break up the pawn chain before it settles.} g4 Ne5 {An active square that hits g4 and f7.} Nf6 Bc4 {A second attacker on f7.} d5 {Black blocks the bishop with a pawn.} exd5 {Take. The knight on e5 still holds its post.} Bd6 d4 {Supports the knight and opens your other bishop.} Nh5 {Guards f4.} O-O {Castle and point the rook at f4. Both sides are attacking, so every move counts.}`],
  ['Modern Defense', `e4 e5 f4 exf4 Nf3 d5 {Black gives the pawn back for easy development.} exd5 {Accept the pawn back.} Nf6 Bc4 {Guards d5 and develops.} Nxd5 O-O {King safe, rook on the open file.} Be7 d4 {A strong centre.} O-O Bxd5 {Removes the knight that was guarding f4.} Qxd5 Bxf4 {You win the pawn back, with open lines for your pieces.}`],
  ['Declined with ...Bc5', `e4 e5 f4 Bc5 {Declines, and stops you castling for now.} Nf3 {Taking on e5 would lose to ...Qh4+, so develop first.} d6 c3 {Prepares d4 to shut out the bishop.} Nf6 d4 {Take the centre and hit the bishop.} exd4 cxd4 {A wide pawn centre.} Bb6 Nc3 {Supports the centre. You have space and easy development.}`]] },

{ id: 'queens-gambit', name: "Queen's Gambit", side: 'w', about: 'Offer the c-pawn to pull Black away from the centre.',
  ideas: ['Challenge d5 with c4. It is not a true sacrifice, as you can win the pawn back.', 'Bring the dark-squared bishop out before playing e3 when you can.', 'Expand in the centre with e4, or press on the queenside.'],
  lines: [
  ['Declined: Exchange Variation', `d4 {Takes the centre with a pawn the queen already protects.} d5 c4 {The Queen's Gambit. You challenge d5 from the side.} e6 {Black supports d5 but shuts in the c8 bishop.} Nc3 {More pressure on d5.} Nf6 cxd5 {Clears up the centre and gives you a simple plan.} exd5 Bg5 {The bishop comes out before the pawns close behind it.} Be7 e3 {Supports d4 and opens the other bishop.} O-O Bd3 {Aims at h7.} Nbd7 Nge2 {Keeps the f-pawn free to support e4.} Re8 Qc2 {Lines up with the bishop against h7.} c6 O-O Nf8 {Covers h7.} f3 {Prepares e4, the big central push.}`],
  ['Accepted: winning the pawn back', `d4 d5 c4 dxc4 {Black takes. Now you get the centre.} e3 {Opens the bishop onto the c4 pawn.} Nf6 Bxc4 {You have the pawn back already.} e6 Nf3 {Develops and prepares to castle.} c5 {Black hits your centre.} O-O a6 {Plans ...b5.} Bb3 {Steps back early so ...b5 gains nothing.} Nc6 Nc3 {Everything is developed and ready for e4.}`],
  ['Accepted: punishing ...b5', `d4 d5 c4 dxc4 e3 b5 {Black tries to keep the extra pawn. It does not work.} a4 {Undermine the chain.} c6 axb5 cxb5 Qf3 {Attacks the rook on a8 down the long diagonal. Black must lose a piece.} Nc6 {Blocking is best, but it costs the knight.} Qxc6+ {You win a knight with check.}`],
  ['Against the Slav', `d4 d5 c4 c6 {The Slav. Black supports d5 without blocking the bishop.} Nf3 {Develops and controls e5.} Nf6 Nc3 {Another attacker on d5.} dxc4 {Black takes, planning ...b5.} a4 {Stops ...b5.} Bf5 {The bishop gets out, which is the point of the Slav.} e3 {Prepares to take back on c4.} e6 Bxc4 {Material is level.} Bb4 O-O {You are ready to play Qe2 and push e4.}`]] },

{ id: 'london', name: 'London System', side: 'w', about: 'One dependable setup you can play against almost anything.',
  ideas: ['Bishop to f4 before e3, so it is not shut in.', 'Pawns on d4, e3 and c3 make a solid triangle.', 'Put a knight on e5 and attack the king.'],
  lines: [
  ['Main setup', `d4 {Takes the centre.} d5 Bf4 {The London bishop comes out before the pawns move.} Nf6 e3 {Supports d4 and opens the other bishop.} c5 {Black challenges d4.} c3 {Completes the pawn triangle.} Nc6 Nd2 {Heads for f3 or e4 and keeps c3 protected.} e6 Ngf3 {Controls e5, your key outpost.} Bd6 {Offers to trade your best bishop.} Bg3 {Let Black take. You would recapture with the h-pawn and open a file.} O-O Bd3 {Points at h7. Next come Ne5 and f4, with an attack on the king.}`],
  ['Queen attack on b2', `d4 d5 Bf4 Nf6 e3 c5 c3 Qb6 {Attacks the b2 pawn your bishop left behind.} Qb3 {The simple answer: protect it and offer a queen trade.} Nc6 Nf3 {Keep developing.} c4 {Chases your queen.} Qc2 {Step away.} Bf5 {Your pawns block the bishop, so Black gains time on the queen.} Qc1 {Safe. Black's queenside push gave up the pressure on d4, and you can break with b3 or e4 later.}`],
  ["Against a King's Indian setup", `d4 Nf6 Bf4 {The same bishop move works here too.} g6 e3 {Supports d4 and opens the other bishop.} Bg7 Nf3 {Develops and controls e5.} O-O h3 {Gives the bishop a hiding place on h2.} d6 Be2 {Modest but solid. The bishop on d3 would only invite ...e5 tricks.} Nbd7 O-O {Your setup is complete. Plan c4 or c3 with b4 on the queenside.}`]] },

{ id: 'catalan', name: 'Catalan Opening', side: 'w', about: "The Queen's Gambit with a powerful bishop on g2.",
  ideas: ['The g2 bishop presses down the long diagonal toward b7.', 'If Black takes on c4, win the pawn back with your queen.', 'You keep a small, lasting pull with little risk.'],
  lines: [
  ['Open Catalan', `d4 {Takes the centre.} Nf6 c4 {Gains space and controls d5.} e6 g3 {The Catalan. Your bishop is going to the long diagonal.} d5 Bg2 {Now it bears down on d5 and b7.} Be7 Nf3 {Develops and prepares to castle.} O-O O-O {Castle first. The c4 pawn can wait.} dxc4 {Black takes and opens your bishop's diagonal.} Qc2 {Goes after the c4 pawn.} a6 Qxc4 {Material is level again.} b5 {Gains time on your queen.} Qc2 {Back to safety, watching the c-file.} Bb7 {Challenges your bishop.} Bd2 {Prepares Ba5 to press on c7, which is hard for Black to protect.}`],
  ['Early capture', `d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 {Black takes before developing.} Nf3 {No rush. The pawn is not running away.} c5 {Hits d4 while your king is in the middle.} O-O {King safe, and the d-file will open for you.} Nc6 Qa4 {Pins the knight and attacks c4.} Bd7 Qxc4 {You are level in material with the easier game.}`],
  ['Closed Catalan', `d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 {Black keeps the centre closed.} Qc2 {Protects c4 and supports e4.} c6 {A sturdy wall against your bishop.} Nbd2 {Adds a second supporter of e4.} b6 e4 {The break you were preparing. It opens the position for your pieces.}`]] },

{ id: 'english', name: 'English Opening', side: 'w', about: 'Start with c4 and control the centre from the side.',
  ideas: ['Control d5 with the c-pawn, a knight and the g2 bishop.', 'Hold back the central pawns until they do the most good.', 'Expand on the queenside with a3 and b4.'],
  lines: [
  ['Reversed Sicilian', `c4 {The English. It controls d5 from the side.} e5 {Black takes the centre. You are playing a Sicilian with an extra move.} Nc3 {More control of d5.} Nf6 Nf3 {Attacks e5.} Nc6 g3 {Prepares the bishop's best diagonal.} d5 cxd5 {Trade a side pawn for a central one.} Nxd5 Bg2 {Looks straight at the d5 knight.} Nb6 {Steps away from the pressure.} O-O Be7 d3 {Solid, and opens the other bishop.} O-O a3 {Prepares b4 to gain queenside space.}`],
  ['Pin with ...Bb4', `c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 {Black plans to take the knight that guards e4.} Bg2 {Carry on developing.} O-O O-O e4 {Pushes your knight.} Ng5 {Stays active and attacks e4.} Bxc3 bxc3 {Take toward the centre.} Re8 f3 {Break up the e4 pawn and open your f-file.}`],
  ['Symmetrical English', `c4 c5 {Black copies you.} Nc3 {More control of d5.} Nc6 g3 {Prepares the bishop's best diagonal.} g6 Bg2 {The bishop takes the long diagonal.} Bg7 Nf3 {Supports d4.} Nf6 O-O O-O d4 {You break the symmetry first.} cxd4 Nxd4 {You have more space in the centre.}`]] },

{ id: 'smith-morra', name: 'Smith-Morra Gambit', side: 'w', about: 'Meet the Sicilian with a pawn sacrifice for a rush of development.',
  ideas: ['Give one pawn to open the c-file and d-file.', 'Bishop to c4, queen to e2, rook to d1: the same setup nearly every time.', 'Attack before Black finishes developing.'],
  lines: [
  ['Gambit accepted', `e4 {Takes the centre.} c5 {The Sicilian Defense.} d4 {Open the centre at once.} cxd4 c3 {The Smith-Morra. You offer a pawn for fast development.} dxc3 Nxc3 {Your knight is out and two files are open.} Nc6 Nf3 {Develop with every move.} d6 Bc4 {Aims at f7 and e6.} e6 O-O Nf6 Qe2 {Clears d1 for the rook and supports e5.} Be7 Rd1 {Presses on the d6 pawn.} e5 {Black blocks the centre but weakens d5.} Be3 {Everything is developed. Rac1 comes next.}`],
  ['Dodging the Siberian Trap', `e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 {The usual square, eyeing e6 and f7.} Qc7 {Sets a trap: here the usual Qe2 can walk into ...Ng4 and ...Nd4.} O-O Nf6 Nb5 {Not Qe2. Hit the queen first.} Qb8 e5 {Open lines before Black can castle.}`],
  ['Declined with ...Nf6', `e4 c5 d4 cxd4 c3 Nf6 {Black ignores the pawn and hits e4.} e5 {Push with gain of time.} Nd5 Nf3 {Develops and will recapture on d4.} Nc6 cxd4 {You have the centre and no pawn down.} d6 Bc4 {Attacks the knight.} Nb6 Bb5 {Pins the other knight and keeps the pressure on.} dxe5 Nxe5 {Active pieces and two attackers on c6.}`]] },

{ id: 'caro-kann', name: 'Caro-Kann Defense', side: 'b', about: 'A sturdy answer to e4 that keeps your bishop free.',
  ideas: ['Support d5 with the c-pawn, so the c8 bishop stays open.', 'Bring that bishop out before playing ...e6.', 'Your pawn structure is sound, so endgames tend to suit you.'],
  lines: [
  ['Classical', `e4 c6 {The Caro-Kann. You prepare ...d5 with a pawn behind it.} d4 d5 {Challenge the centre.} Nc3 {White protects e4.} dxe4 {Trade to open the way for your bishop.} Nxe4 Bf5 {Your good bishop comes out and attacks the knight.} Ng3 Bg6 {Step back to a safe diagonal.} h4 {White threatens to trap the bishop with h5.} h6 {Gives it an escape square on h7.} Nf3 Nd7 {Stops Ne5.} h5 Bh7 {The escape square you prepared.} Bd3 Bxd3 {Trade bishops. Yours has done its job.} Qxd3 e6 {Now the pawn can move, with nothing shut in behind it.}`],
  ['Advance Variation', `e4 c6 d4 d5 e5 {White takes space.} Bf5 {Get the bishop outside the pawns first.} Nf3 e6 {Now lock in your solid structure.} Be2 c5 {Hit the base of White's pawn chain.} Be3 cxd4 {Release the tension.} Nxd4 Ne7 {Supports the bishop and heads for c6.} c4 Nbc6 {More pressure on d4 and e5.}`],
  ['Exchange Variation', `e4 c6 d4 d5 exd5 cxd5 {Take back toward the centre.} Bd3 {White stops your bishop reaching f5.} Nc6 {Attacks d4.} c3 Nf6 {Natural development.} Bf4 Bg4 {The bishop finds another active square.} Qb3 {Attacks b7 and d5.} Qd7 {Covers b7, and keeps d5 protected.} Nd2 e6 {Solid. Next come ...Bd6 and castling.}`],
  ['Panov Attack', `e4 c6 d4 d5 exd5 cxd5 c4 {White plays for active pieces.} Nf6 {Defends d5 with development.} Nc3 e6 {Holds d5 firmly.} Nf3 Be7 {Prepares to castle.} cxd5 Nxd5 {Now White has a lone d4 pawn for you to attack.} Bd3 Nc6 {Attack the d4 pawn.} O-O O-O {Your plan is to block d5 and press on d4.}`]] },

{ id: 'french', name: 'French Defense', side: 'b', about: 'Let White take space, then break it down.',
  ideas: ['Play ...d5 with ...e6 behind it.', 'Attack the base of White\'s pawn chain at d4 with ...c5.', 'Find a job for the c8 bishop, which starts out shut in.'],
  lines: [
  ['Classical', `e4 e6 {The French. You prepare ...d5.} d4 d5 {Challenge e4.} Nc3 Nf6 {Attack e4 a second time.} Bg5 {White pins the knight.} Be7 {Break the pin.} e5 Nfd7 {Step back, ready to hit d4 and e5.} Bxe7 Qxe7 f4 {White supports the front pawn.} O-O Nf3 c5 {The key French break against d4.}`],
  ['Advance Variation', `e4 e6 d4 d5 e5 {White closes the centre.} c5 {Attack the base of the chain at once.} c3 Nc6 {Another attacker on d4.} Nf3 Qb6 {A third one, and b2 is under fire as well.} a3 {White plans b4.} Nh6 {Heading for f5, where it hits d4 again.} b4 cxd4 {Trade before White's pawns roll on.} cxd4 Nf5 {Knight, knight and queen all lean on White's centre.}`],
  ['Tarrasch Variation', `e4 e6 d4 d5 Nd2 {White avoids a pin on c3.} c5 {Strike quickly, since the knight on d2 does not guard d4.} exd5 exd5 {Opens the line for your c8 bishop.} Ngf3 Nc6 {Develops and hits d4.} Bb5 Bd6 {Develops and watches e5.} dxc5 Bxc5 O-O Ne7 {Keeps c6 supported and lets you castle.} Nb3 Bd6 {Back to its best diagonal. You have active pieces for the lone d5 pawn.}`],
  ['Exchange Variation', `e4 e6 d4 d5 exd5 exd5 {Your problem bishop is free already.} Nf3 Nf6 {Natural development.} Bd3 Bd6 {Mirror White's active setup.} O-O O-O Bg5 Bg4 {Pin in return. The game is level, so keep the pieces active.}`]] },

{ id: 'najdorf', name: 'Sicilian Najdorf', side: 'b', about: "Fight for the win with Black's most famous Sicilian.",
  ideas: ['Trade a side pawn for a central one and use the c-file.', '...a6 keeps pieces off b5 and prepares ...b5.', 'Counterattack on the queenside while White attacks your king.'],
  lines: [
  ['English Attack', `e4 c5 {The Sicilian. You fight for d4 from the side.} Nf3 d6 {Controls e5 and opens the bishop.} d4 cxd4 {A side pawn for a central pawn.} Nxd4 Nf6 {Attacks e4 and makes White block the c-pawn.} Nc3 a6 {The Najdorf move. It covers b5 and prepares ...b5.} Be3 e5 {Chase the knight and take central space.} Nb3 Be6 {Watches d5, the square you must control.} f3 {White prepares g4.} Be7 {Get ready to castle.} Qd2 O-O O-O-O Nbd7 {Supports ...b5 and ...Nb6. Both sides now race to attack.}`],
  ['Bishop to g5', `e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 {The sharpest try. White pressures f6.} e6 {Lets the queen recapture on f6, so your pawns stay whole.} f4 Be7 {Break the pin.} Qf3 Qc7 {Covers e5 and takes the c-file.} O-O-O Nbd7 {Supports f6. Next comes ...b5.}`],
  ['Classical with Be2', `e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 {A calmer setup.} e5 {The same central push.} Nb3 Be7 {Get ready to castle.} O-O O-O {Then develop with ...Be6 and ...Nbd7 and watch d5.}`]] },

{ id: 'dragon', name: 'Sicilian Dragon', side: 'b', about: 'Aim a fierce bishop down the long diagonal.',
  ideas: ['The g7 bishop attacks along the whole diagonal to b2.', 'Use the open c-file with a rook on c8.', 'With kings on opposite sides, speed beats caution.'],
  lines: [
  ['Yugoslav Attack', `e4 c5 {The Sicilian.} Nf3 d6 {Controls e5 and opens the bishop.} d4 cxd4 {A side pawn for a central pawn.} Nxd4 Nf6 {Attack e4 so the knight must come to c3.} Nc3 g6 {The Dragon. Your bishop is headed for g7.} Be3 Bg7 {The Dragon bishop. Do not play ...Ng4 here, as Bb5+ is awkward.} f3 O-O {Castle. White will attack this side.} Qd2 Nc6 {Presses on d4.} Bc4 {White stops ...d5.} Bd7 {Clears c8 for the rook.} O-O-O Rc8 {The open file points at White's king.} Bb3 Ne5 {Heads for c4 to attack the bishop and queen.}`],
  ['White castles at once', `e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O {White skips Bc4, so the central push is allowed.} d5 {Strike in the centre while you can. This is the move to remember.}`],
  ['Classical Dragon', `e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 {The Dragon bishop takes its post.} O-O O-O Be3 Nc6 {Presses on d4.} Nb3 {White steps away from trades.} Be6 {Eyes c4 and supports ...d5.} f4 Rc8 {The rook takes the open file. You have an easy, active game.}`]] },

{ id: 'scandinavian', name: 'Scandinavian Defense', side: 'b', about: 'Challenge e4 on move one and reach a setup you know.',
  ideas: ['Hit e4 right away so White cannot build freely.', 'Bishop to f5, then pawns to c6 and e6: the same setup each game.', 'Keep the queen safe with ...c6 behind her.'],
  lines: [
  ['Main line', `e4 d5 {The Scandinavian. You challenge e4 at once.} exd5 Qxd5 {Take back. The queen is out early, but she has a safe square.} Nc3 {White gains time on her.} Qa5 {Safe, active, and ready to pin on the diagonal to e1.} d4 Nf6 {Develop toward the centre.} Nf3 c6 {Gives the queen a way home and guards d5.} Bc4 Bf5 {The bishop comes out before ...e6.} Bd2 {Sets up a discovered attack on your queen.} e6 {Solid, and it blocks the c4 bishop.} Nd5 Qd8 {Calmly home.} Nxf6+ Qxf6 {You are developed and solid.}`],
  ['White delays Nc3', `e4 d5 exd5 Qxd5 Nf3 {White does not chase the queen yet.} Bg4 {Pin the knight while you have the time.} Be2 Nc6 {Quick development, aiming at d4.} d4 O-O-O {Your king is tucked in and the rook hits d4 at once.}`],
  ['White pushes e5', `e4 d5 e5 {This gives you a good Caro-Kann with an extra move.} Bf5 {Bishop out first.} d4 e6 {Lock in a solid structure.} Nf3 c5 {Attack the base of the chain in one go.} c3 Nc6 {More pressure on d4.} Be2 Nge7 {Heads for g6 or c8. You already have a comfortable game.}`]] },

{ id: 'petrov', name: 'Petrov Defense', side: 'b', about: 'Answer an attack with an attack and stay rock solid.',
  ideas: ['Instead of defending e5, attack e4.', 'Always play ...d6 first, before taking on e4.', 'Expect level, open positions with free piece play.'],
  lines: [
  ['Classical', `e4 e5 {Take your share of the centre.} Nf3 Nf6 {The Petrov. You attack e4 instead of defending e5.} Nxe5 d6 {Vital. Taking on e4 at once runs into Qe2, when moving the knight allows a discovered check that wins your queen.} Nf3 Nxe4 {Now it is safe.} d4 d5 {Supports your knight in the centre.} Bd3 Nc6 {Develops and eyes d4.} O-O Be7 {Prepares to castle.} c4 {White undermines the knight.} Nb4 {Go after the d3 bishop.} Be2 O-O {King safe, with everything in play.}`],
  ['Knight to c3', `e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 {White opens lines instead of building a centre.} Nxc3 {Trade.} dxc3 Be7 {Get castled quickly, because White may castle queenside and attack.} Be3 Nc6 {Develops and watches d4 and e5.} Qd2 O-O {Now you can play ...Ne5 or ...Bf5.}`],
  ['Steinitz: d4', `e4 e5 Nf3 Nf6 d4 {White opens the centre at once.} Nxe4 {Now you can take straight away.} Bd3 d5 {Hold the knight in place.} Nxe5 Nd7 {Challenge White's best knight.} Nxd7 Bxd7 {You recapture with development.} O-O Bd6 {Active and level. Castling is next.}`]] },

{ id: 'qgd', name: "Queen's Gambit Declined", side: 'b', about: 'The classic, trusted answer to d4 and c4.',
  ideas: ['Hold the d5 pawn and get castled.', 'Trade a pair or two of pieces to ease your cramped position.', 'Free your game with ...c5 at the right time.'],
  lines: [
  ['Tartakower Defense', `d4 d5 {Take your share of the centre.} c4 e6 {Decline the pawn and support d5.} Nc3 Nf6 {Defend d5 again.} Bg5 {White pins your knight.} Be7 {Break the pin.} e3 O-O {King safe first.} Nf3 h6 {Ask the bishop a question.} Bh4 b6 {The bishop will have a good home on b7.} cxd5 Nxd5 {Trade pieces, which helps the side with less space.} Bxe7 Qxe7 Nxd5 exd5 {Your position is freer, and ...c5 comes next.}`],
  ['Exchange Variation', `d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 {Your c8 bishop is open now.} Bg5 Be7 {Break the pin.} e3 c6 {Makes d5 unbreakable.} Bd3 Nbd7 {Supports f6 and heads for f8.} Qc2 O-O {Next play ...Re8 and ...Nf8, guarding your king.}`],
  ['Bishop to f4', `d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 {The same calm development.} Bf4 {White avoids the pin.} O-O e3 c5 {The freeing move. Challenge d4 right away.} dxc5 Bxc5 {Your bishop lands on an active square.}`]] },

{ id: 'slav', name: 'Slav Defense', side: 'b', about: 'Support d5 with the c-pawn and keep your bishop free.',
  ideas: ['Hold d5 with ...c6, so the c8 bishop is not shut in.', 'Take on c4 when White cannot win it back at once.', 'Place the bishop on f5, then play ...e6.'],
  lines: [
  ['Main line', `d4 d5 {Take your share of the centre.} c4 c6 {The Slav. d5 is protected and the bishop can still come out.} Nf3 Nf6 {Another defender of d5.} Nc3 dxc4 {Take now. You threaten to keep it with ...b5.} a4 {White stops ...b5, but weakens b4.} Bf5 {The bishop comes out and guards e4.} e3 e6 {Opens the way for your other bishop.} Bxc4 Bb4 {Use the weakened b4 square and pin the knight.} O-O Nbd7 {Finish developing.} Qe2 {White wants e4.} Bg6 {Step back before the push.} e4 O-O {You are solid, with ...e5 to follow.}`],
  ['Exchange Variation', `d4 d5 c4 c6 cxd5 cxd5 {The position is balanced.} Nf3 Nf6 {Protects d5.} Nc3 Nc6 {Natural development.} Bf4 Bf5 {Copy the active bishop.} e3 e6 {Solid and level. Next come ...Bd6 and castling.}`],
  ['Quiet with e3', `d4 d5 c4 c6 Nf3 Nf6 e3 {White shuts in the c1 bishop.} Bf5 {Yours gets out, so you are doing fine.} Nc3 e6 {Complete the setup.} Nh4 {White hunts the bishop.} Bg6 {Let the trade happen on your terms.} Nxg6 hxg6 {Your rook now has an open h-file.}`]] },

{ id: 'kings-indian', name: "King's Indian Defense", side: 'b', about: "Let White build a centre, then storm the king.",
  ideas: ['Castle fast behind the g7 bishop.', 'Strike with ...e5, or ...c5 against some setups.', 'When the centre locks, throw your f-pawn and g-pawn at White\'s king.'],
  lines: [
  ['Classical: the pawn storm', `d4 Nf6 {Flexible. It stops e4 for now.} c4 g6 {Prepares the bishop.} Nc3 Bg7 {Your key piece on the long diagonal.} e4 d6 {Stops e5 and prepares your own ...e5.} Nf3 O-O {King safe first.} Be2 e5 {Strike the centre.} O-O Nc6 {Asks White to decide what to do with d4.} d5 {White locks the centre.} Ne7 {The knight heads for the kingside.} Ne1 Nd7 {Clears the way for the f-pawn.} Be3 f5 {The attack begins.} f3 f4 {Gain space and time on the bishop.} Bf2 g5 {Keep rolling. White attacks on the other side, so be quick.}`],
  ['Saemisch: f3', `d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 {White builds a wall.} O-O Be3 c5 {Offer a pawn to open your bishop's diagonal.} dxc5 dxc5 Qxd8 Rxd8 Bxc5 Nc6 {You are a pawn down with excellent, active pieces.}`],
  ['Fianchetto', `d4 Nf6 c4 g6 Nf3 Bg7 {Your key piece on the long diagonal.} g3 {White guards the king with a bishop of their own.} O-O Bg2 d6 {The usual setup.} O-O Nbd7 {Supports ...e5.} Nc3 e5 {Take your share of the centre.} e4 c6 {Limits White's bishop and prepares ...Qb6 or ...Qa5.}`],
  ['Early queen trade', `d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 Qxd8 Rxd8 Bg5 {White pressures d8 and f6. Taking on e5 instead would have met ...Nxe4.} Re8 {Step out of trouble and guard e5. The game is level.}`]] },

{ id: 'nimzo-indian', name: 'Nimzo-Indian Defense', side: 'b', about: 'Pin the knight and fight for e4 without pushing pawns.',
  ideas: ['...Bb4 stops White from playing e4 easily.', 'Trade bishop for knight to damage White\'s pawns.', 'If White avoids it with Nf3, switch to ...b6 and ...Bb7.'],
  lines: [
  ['Rubinstein: e3', `d4 Nf6 {Stops e4.} c4 e6 {Opens the way for your bishop.} Nc3 Bb4 {The Nimzo-Indian. You pin the knight that supports e4.} e3 O-O {King safe, plans still flexible.} Bd3 d5 {Claim the centre.} Nf3 c5 {More pressure on d4.} O-O Nc6 {Finish the central setup.} a3 Bxc3 {Trade and double White's pawns.} bxc3 dxc4 {Make the bishop spend another move.} Bxc4 Qc7 {Lines up on the c-file and prepares ...e5.}`],
  ['Classical: Qc2', `d4 Nf6 c4 e6 Nc3 Bb4 Qc2 {White avoids doubled pawns.} O-O a3 Bxc3+ {Trade. White spent time and is behind in development.} Qxc3 b6 {Bring the bishop to the long diagonal.} Bg5 Bb7 {Control e4 from far away.} e3 d6 {Solid. Next come ...Nbd7 and ...c5.}`],
  ['Saemisch: a3', `d4 Nf6 c4 e6 Nc3 Bb4 a3 {White forces the matter.} Bxc3+ {Take, and White's c-pawns are doubled.} bxc3 c5 {Fix the doubled pawns in place.} e3 Nc6 {Aims at a5, to attack c4.} Bd3 O-O Ne2 b6 {Prepares ...Ba6 against the weak c4 pawn.}`],
  ['White avoids it: Nf3', `d4 Nf6 c4 e6 Nf3 {No knight on c3, so there is nothing to pin.} b6 {Switch to the Queen's Indian.} g3 Bb7 {Take the long diagonal first.} Bg2 Be7 {Calm development.} O-O O-O {Then use ...Ne4 or ...d5 to hold the centre.}`]] },

/* ---------- the second set of twenty ---------- */
{ id: 'four-knights', name: 'Four Knights Game', side: 'w', about: 'Bring both knights out first and build from there.',
  ideas: ['Develop both knights before committing your pawns.', 'Pin or pressure the c6 knight with Bb5.', 'Castle early, since the centre can open quickly.'],
  lines: [
  ['Spanish Four Knights', `e4 {Takes the centre.} e5 Nf3 {Attacks e5.} Nc6 Nc3 {Both knights are out and e4 is protected.} Nf6 Bb5 {Pressure on the knight that guards e5.} Bb4 {Black copies you.} O-O {King safe before anything opens.} O-O d3 {Protects e4 and frees the other bishop.} d6 Bg5 {Pins the f6 knight, and Nd5 may follow.} Bxc3 {Black removes that knight.} bxc3 Qe7 Re1 {Supports e4 and prepares d4.}`],
  ['Rubinstein: ...Nd4', `e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 {Black ignores the pressure and goes active.} Ba4 {Keeps the bishop and leaves the knight hanging in the air.} Bc5 Nxe5 {Take the pawn.} O-O Nd3 {Hits the c5 bishop and gets out of danger.} Bb6 e5 {Chases the f6 knight and gains space.} Ne8 O-O {You are a pawn up, though Black has active pieces.}`],
  ['The fork trick', `e4 e5 Nf3 Nc6 Nc3 Bc5 {A natural move that allows a small tactic.} Nxe5 {Give the knight for a moment.} Nxe5 d4 {The point. The pawn forks bishop and knight, so you win the piece back.} Bd6 dxe5 Bxe5 Bd3 {You have the freer position and an easy setup.}`]] },

{ id: 'bishops-opening', name: "Bishop's Opening", side: 'w', about: 'Aim at f7 on move two and keep your options open.',
  ideas: ['Get the bishop to c4 before Black can prepare for it.', 'Hold e4 with d3 and develop calmly.', 'Avoid the Petrov entirely by delaying Nf3.'],
  lines: [
  ['Black builds with ...c6', `e4 {Takes the centre.} e5 Bc4 {The bishop goes straight to its best diagonal.} Nf6 d3 {Protects e4 and opens your other bishop.} c6 {Black prepares ...d5.} Nf3 {Attacks e5.} d5 Bb3 {Step back and keep the pressure on d5.} Bd6 Nc3 {Adds an attacker to d5.} dxe4 Ng5 {Aims at f7 before taking back.} O-O Ncxe4 {You have your pawn back with active knights.}`],
  ['Into an Italian setup', `e4 e5 Bc4 Nf6 d3 Nc6 Nf3 {Now it is a quiet Italian Game.} Bc5 O-O {King safe.} d6 c3 {Prepares d4 and gives the bishop a retreat.} a6 Bb3 {Moves early, out of reach of ...Na5.} Ba7 Re1 {Supports the centre.} O-O h3 {Stops ...Bg4. Next comes Nbd2 to f1.}`],
  ['Symmetrical bishops', `e4 e5 Bc4 Bc5 {Black mirrors you.} Nf3 {Attacks e5.} d6 c3 {Prepares d4 with gain of time on the bishop.} Nf6 d4 {Take the centre.} exd4 cxd4 {A strong pawn pair.} Bb6 Nc3 {Protects e4 and completes a healthy centre.}`]] },

{ id: 'evans-gambit', name: 'Evans Gambit', side: 'w', about: 'Give a wing pawn to build a big centre with speed.',
  ideas: ['Offer b4 to pull the bishop away from the centre.', 'Gain time with c3, then take the centre with d4.', 'Castle and open lines before Black does.'],
  lines: [
  ['Accepted: bishop to a5', `e4 {Takes the centre.} e5 Nf3 {Attacks e5.} Nc6 Bc4 {Eyes f7.} Bc5 b4 {The Evans Gambit. You offer a pawn to gain time.} Bxb4 c3 {Hits the bishop and prepares d4.} Ba5 d4 {You have the centre you paid for.} exd4 O-O {Development matters more than counting pawns.} Nge7 cxd4 {Now your centre pawns stand side by side.} d5 {Black strikes back.} exd5 Nxd5 Ba3 {Stops Black from castling.}`],
  ['Accepted: bishop to e7', `e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 {The most solid retreat.} d4 {Take the centre.} Na5 {Hunts your bishop.} Nxe5 {Win the pawn back.} Nxc4 Nxc4 d5 exd5 Qxd5 Ne3 {Hits the queen and centralizes the knight. Material is level and your centre is strong.}`],
  ['Declined', `e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 {Black says no thanks.} a4 {Threatens a5, which would trap the bishop.} a6 {Makes an escape square on a7.} Nc3 {Develops and eyes d5.} Nf6 Nd5 {A strong central post that also attacks the b6 bishop.}`]] },

{ id: 'danish-gambit', name: 'Danish Gambit', side: 'w', about: 'Offer two pawns for two ferocious bishops.',
  ideas: ['Open the centre at once and develop with threats.', 'Aim both bishops at the black king.', 'If Black gives pawns back, be ready for a level endgame.'],
  lines: [
  ['Accepted: the main defense', `e4 {Takes the centre.} e5 d4 {Open the centre right away.} exd4 c3 {Offer a pawn for quick development.} dxc3 Bc4 {Offer a second one. The bishop hits f7.} cxb2 Bxb2 {Two bishops point at Black's king.} d5 {The best defense: Black gives a pawn back to slow you down.} Bxd5 Nf6 Bxf7+ {Give the bishop to uncover the queen on d8.} Kxf7 Qxd8 Bb4+ {Black wins the queen back with this check.} Qd2 {Block and trade.} Bxd2+ Nxd2 {Material is level in an open endgame.}`],
  ['Declined with ...d5', `e4 e5 d4 exd4 c3 d5 {Black refuses and hits the centre.} exd5 Qxd5 cxd4 {You have a central pawn and open lines.} Nc6 Nf3 {Protects d4.} Bg4 {Pins the knight.} Be2 {Breaks the pin.} Bb4+ Nc3 {Blocks the check and develops. Next you castle.}`],
  ['Accepted: Black keeps both pawns', `e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Bb4+ {Black holds the extra pawns.} Nc3 {Block with development.} Nf6 Ne2 {Protects c3 and gets ready to castle.} Nxe4 O-O {Both of you are ready to fight. You are behind in pawns and far ahead in development.}`]] },

{ id: 'ponziani', name: 'Ponziani Opening', side: 'w', about: 'An old surprise weapon that prepares d4 with c3.',
  ideas: ['Play c3 at once so that d4 comes with support.', 'Kick the c6 knight with d5 when it helps.', 'Know the sharp replies, because many opponents will not.'],
  lines: [
  ['Black takes on e4', `e4 {Takes the centre.} e5 Nf3 {Attacks e5.} Nc6 c3 {The Ponziani. You prepare d4.} Nf6 {Attacks e4.} d4 {Go ahead with the plan.} Nxe4 d5 {Chases the knight that guards e5.} Ne7 Nxe5 {You win the pawn back.} Ng6 Qd4 {Hits the knight on e4 and guards e5.} Qf6 Qxe4 {Take the knight. Black takes yours in return.} Qxe5 Qxe5+ Nxe5 Nd2 {Level material and easy development.}`],
  ['Black strikes with ...d5', `e4 e5 Nf3 Nc6 c3 d5 {The most direct answer.} Qa4 {Pins the c6 knight and defends e4.} f6 {Protects e5.} Bb5 {Adds pressure on c6.} Ne7 exd5 {Open the centre while Black's king is there.} Qxd5 O-O {King safe, and d4 comes next.}`],
  ['Black opens with ...exd4', `e4 e5 Nf3 Nc6 c3 Nf6 d4 exd4 e5 {Push before taking back.} Nd5 cxd4 {A strong centre.} Bb4+ Bd2 {Block and offer a trade. You keep more space.}`]] },

{ id: 'alapin', name: 'Alapin Sicilian', side: 'w', about: 'A calm way to meet the Sicilian: build a centre with c3 and d4.',
  ideas: ['Prepare d4 so you can recapture with a pawn.', 'Avoid pages of sharp Sicilian theory.', 'Use your space and quick development.'],
  lines: [
  ['Black plays ...Nf6', `e4 {Takes the centre.} c5 {The Sicilian Defense.} c3 {The Alapin. You plan d4 with a pawn ready to recapture.} Nf6 {Hits e4, which c3 left without the knight's help.} e5 {Push with gain of time.} Nd5 d4 {Build the centre.} cxd4 Nf3 {Develop first. The pawn on d4 can wait.} Nc6 cxd4 {Now your centre is complete.} d6 Bc4 {Hits the knight.} Nb6 Bb5 {Pins the other knight.}`],
  ['Black plays ...d5', `e4 c5 c3 d5 {The other main reply. Your c3 pawn stops Nc3 from hitting the queen.} exd5 Qxd5 d4 {Take the centre.} Nf6 Nf3 {Develop and protect d4.} e6 Bd3 {Points toward h7.} Nc6 O-O {King safe.} cxd4 cxd4 {You have a lone d-pawn and open lines for your pieces.} Be7 Nc3 {Now this comes with a hit on the queen.}`],
  ['Black plays ...e6', `e4 c5 c3 e6 d4 {Take the centre as planned.} d5 e5 {Gain space. This is now a French Advance.} Nc6 Nf3 {Protects d4.} Bd7 Be2 {Prepares to castle.} Nge7 O-O {Solid. Your pawn chain gives you room on the kingside.}`]] },

{ id: 'closed-sicilian', name: 'Closed Sicilian', side: 'w', about: 'Keep the centre shut and attack the king slowly.',
  ideas: ['Fianchetto the bishop to g2 and play d3.', 'Line up queen and bishop to trade off the g7 bishop.', 'Expand on the kingside while Black goes to the queenside.'],
  lines: [
  ['Black expands on the queenside', `e4 {Takes the centre.} c5 {The Sicilian Defense.} Nc3 {Controls d5 and delays d4.} Nc6 g3 {Prepares the bishop's long diagonal.} g6 Bg2 {The bishop supports e4.} Bg7 d3 {Solid, and frees the other bishop.} d6 Be3 {Develops and prepares Qd2.} Rb8 {Supports ...b5.} Qd2 {Lines up for Bh6.} b5 Nge2 {Keeps the f-pawn free to advance.} b4 Nd1 {Step back. The knight can return through f2 or e3.}`],
  ['Going for the g7 bishop', `e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e6 Qd2 {Ready for Bh6.} Nge7 Bh6 {Trade off the bishop that guards Black's king.} O-O h4 {Start opening the h-file. Your king can go queenside.}`],
  ['Black strikes with ...d5', `e4 c5 Nc3 e6 g3 {The same plan.} d5 {Black takes space before you are set up.} exd5 {Trade to open the long diagonal.} exd5 Bg2 {Hits d5 at once.} Nf6 d3 {Stay solid.} d4 Ne4 {Use the square the pawn just gave up.}`]] },

{ id: 'trompowsky', name: 'Trompowsky Attack', side: 'w', about: 'Go after the f6 knight on move two and dodge the main lines.',
  ideas: ['Bg5 on move two takes Black out of familiar plans.', 'Be happy to trade on f6 when it doubles pawns.', 'If the knight jumps to e4, chase it with f3.'],
  lines: [
  ['Knight to e4', `d4 {Takes the centre.} Nf6 Bg5 {The Trompowsky. You challenge the knight at once.} Ne4 {Hits the bishop.} Bf4 {Step back and leave the knight loose.} c5 f3 {Chase it.} Qa5+ {A useful check that saves time for Black.} c3 {Block.} Nf6 Nd2 {Heads for b3 to hit the queen.} cxd4 Nb3 {Gain time on the queen before taking back.} Qb6 Qxd4 {Offer the queen trade with a comfortable game.}`],
  ['Black plays ...e6', `d4 Nf6 Bg5 e6 e4 {Take the whole centre.} h6 Bxf6 {Trade, since retreating would drop the e4 pawn.} Qxf6 Nf3 {Develops and controls e5.} d6 Nc3 {You lead in development and space. Black has the bishop pair.}`],
  ['Black plays ...d5', `d4 Nf6 Bg5 d5 Bxf6 {Double Black's pawns.} exf6 e3 {Opens the other bishop.} Bd6 c4 {Hit d5, which has lost a pawn defender.} dxc4 Bxc4 {Active and simple.} O-O Nc3 {You have the healthier pawns.}`]] },

{ id: 'colle', name: 'Colle System', side: 'w', about: 'An easy setup that builds up to one big push: e4.',
  ideas: ['Set up d4, e3, Nf3, Bd3 and castle.', 'Support the e4 push with a knight on d2.', 'When e4 opens the centre, your bishop hits h7.'],
  lines: [
  ['Colle-Koltanowski', `d4 {Takes the centre.} d5 Nf3 {Develops and controls e5.} Nf6 e3 {Supports d4 and opens the bishop.} e6 Bd3 {Aims at h7.} c5 c3 {Holds d4 firmly.} Nc6 Nbd2 {Supports the e4 push.} Bd6 O-O {King safe before the centre opens.} O-O dxc5 {Clear the way first.} Bxc5 e4 {The Colle break. Your pieces spring to life.}`],
  ['Black develops the bishop to f5', `d4 d5 Nf3 Nf6 e3 Bf5 {Black opposes your best bishop.} Bd3 {Offer the trade.} Bxd3 Qxd3 {Your queen lands on a good central square.} e6 O-O {King safe.} Nbd7 c4 {Switch plans and press on d5.}`],
  ['Against ...g6', `d4 Nf6 Nf3 g6 e3 {Keep to your setup.} Bg7 Bd3 {Supports e4.} O-O O-O {King safe.} d6 e4 {With ...d5 not played, you can take the full centre at once.}`]] },

{ id: 'reti', name: 'Reti Opening', side: 'w', about: "Control the centre with pieces first, pawns later.",
  ideas: ['Hold your centre pawns back and invite Black to commit.', 'Pressure d5 with c4 and the g2 bishop.', 'Add the second bishop on b2 for control of both long diagonals.'],
  lines: [
  ['Black holds with ...e6', `Nf3 {Controls d4 and e5 without committing a pawn.} d5 c4 {Challenges d5 from the side.} e6 g3 {Prepares the long diagonal.} Nf6 Bg2 {More pressure on d5.} Be7 O-O {King safe.} O-O b3 {Protects c4 and prepares the other bishop.} c5 Bb2 {Both bishops look across the board.} Nc6 e3 {Flexible. You can play d4 or keep the tension.}`],
  ['Black takes on c4', `Nf3 d5 c4 dxc4 e3 {Opens the bishop to win the pawn back.} Nf6 Bxc4 {Material is level.} e6 O-O {King safe.} c5 Qe2 {Clears d1 for the rook and supports e4.}`],
  ['Black pushes ...d4', `Nf3 d5 c4 d4 {Black takes space.} g3 {Let the pawn advance, then attack it from afar.} Nc6 Bg2 {The bishop's diagonal is wide open.} e5 d3 {Stops ...e4.} Nf6 O-O {You are playing a King's Indian with an extra move.}`]] },

{ id: 'two-knights', name: 'Two Knights Defense', side: 'b', about: 'Meet the Italian bishop with a counterattack on e4.',
  ideas: ['Attack e4 at once instead of copying White.', 'Against Ng5, give a pawn for quick development.', 'Never recapture on d5 with the knight after Ng5.'],
  lines: [
  ['White attacks f7', `e4 e5 {Take your share of the centre.} Nf3 Nc6 {Defend e5.} Bc4 Nf6 {The Two Knights. You attack e4.} Ng5 {White goes for f7.} d5 {Block the bishop. It is the only good defense.} exd5 Na5 {Go after the bishop. Taking on d5 allows the Fried Liver Attack.} Bb5+ c6 {Block and offer a pawn.} dxc6 bxc6 {Open lines and gain time on the bishop.} Be2 h6 {Now chase the knight.} Nf3 e4 {Chase it again.} Ne5 Bd6 {Attack it once more. You have a lead in development for the pawn.}`],
  ['White plays quietly', `e4 e5 Nf3 Nc6 Bc4 Nf6 d3 {White protects e4.} Bc5 {An active square, eyeing f2.} O-O d6 {Supports e5 and frees the other bishop.} c3 a6 {Gives your bishop a home on a7.} Re1 O-O {King safe, and the game is level.}`],
  ['White opens with d4', `e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 {Take the pawn.} O-O Nxe4 {Take this one too, and be ready to give a piece back.} Re1 d5 {Protects the knight and hits the bishop.} Bxd5 Qxd5 {The trade works, thanks to your next queen move.} Nc3 Qa5 {Step out of the attack.} Nxe4 Be6 {Close the e-file. Your king will be safe soon.}`],
  ['White pushes e5', `e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 {White attacks the knight.} d5 {Counterattack the bishop instead of moving the knight.} Bb5 Ne4 {A strong central post.} Nxd4 Bd7 {Break the pin on c6. You stand well.}`]] },

{ id: 'sveshnikov', name: 'Sicilian Sveshnikov', side: 'b', about: 'Accept a hole on d5 in return for very active pieces.',
  ideas: ['Hit the d4 knight with an early ...e5.', 'Chase the knight to the edge with ...a6 and ...b5.', 'Fight for the d5 square with your pieces.'],
  lines: [
  ['Main line', `e4 c5 {The Sicilian. You fight for d4 from the side.} Nf3 Nc6 {More control of d4.} d4 cxd4 {A side pawn for a central pawn.} Nxd4 Nf6 {Attacks e4.} Nc3 e5 {The Sveshnikov. You gain time and accept a hole on d5.} Ndb5 d6 {Stops the knight check on d6.} Bg5 a6 {Chase the knight.} Na3 b5 {Take away c4 and threaten a fork with ...b4.} Nd5 Be7 {Break the pin.} Bxf6 Bxf6 {Take back with the bishop and keep your pawns whole.} c3 O-O {King safe.} Nc2 Bg5 {The bishop finds an active diagonal.}`],
  ['White doubles your pawns', `e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 {Take back with the pawn. If the queen takes, Nd5 hits her with tempo.} Nd5 f5 {Use the doubled pawn to attack e4.}`],
  ['White plays an early Nd5', `e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 {Trade the strong knight.} exd5 Nb8 {Back home, and heading for d7. Your kingside pawns can now advance.}`],
  ['White avoids it with Bb5', `e4 c5 Nf3 Nc6 Bb5 {The Rossolimo. White skips d4.} g6 {Prepare the long diagonal.} O-O Bg7 {Control d4.} Re1 e5 {Claim space and stop White's e5 push.} Bxc6 dxc6 {Take toward the centre and open your bishop.}`]] },

{ id: 'accelerated-dragon', name: 'Accelerated Dragon', side: 'b', about: 'Reach a Dragon setup faster and aim for ...d5 in one go.',
  ideas: ['Skip ...d6 so that ...d5 can come in a single move.', 'The g7 bishop presses on d4 and b2.', 'Trade pieces if White clamps down with c4.'],
  lines: [
  ['Main line', `e4 c5 {The Sicilian.} Nf3 Nc6 {Pressure on d4.} d4 cxd4 {A side pawn for a central pawn.} Nxd4 g6 {The Accelerated Dragon. The bishop is headed for g7.} Nc3 Bg7 {Presses on d4.} Be3 Nf6 {Attacks e4.} Bc4 O-O {King safe.} Bb3 d6 {Now it is safe to open the other bishop.} f3 Bd7 {Finish developing. The c-file is yours to use.}`],
  ['Maroczy Bind', `e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 {White clamps down on d5.} Nf6 {Hit e4 so White must defend.} Nc3 d6 {Supports e5 and frees the bishop.} Be2 Nxd4 {Trade pieces, since you have less space.} Qxd4 Bg7 {Now the bishop faces the queen.} Be3 O-O {Solid. Next come ...Be6 and ...Qa5.}`],
  ['White takes on c6', `e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Nxc6 bxc6 {Take toward the centre.} e5 {White chases the knight.} Nd5 {Offer a pawn for active play.} Nxd5 cxd5 Qxd5 Rb8 {You have pressure on b2 and e5 in return for the pawn.}`]] },

{ id: 'pirc', name: 'Pirc Defense', side: 'b', about: 'Invite White to take the centre, then undermine it.',
  ideas: ['Develop with ...Nf6, ...g6 and ...Bg7, then castle.', 'Strike at the centre with ...e5, ...c5 or ...b5.', 'Stay flexible until White shows a plan.'],
  lines: [
  ['Austrian Attack', `e4 d6 {The Pirc. You control e5 and wait.} d4 Nf6 {Attack e4 so White must defend it.} Nc3 g6 {Prepare the long diagonal.} f4 {White's most aggressive plan.} Bg7 {The bishop watches d4 and e5.} Nf3 O-O {King safe.} Bd3 Nc6 {Pressure on d4.} O-O Bg4 {Pin the knight that protects d4.}`],
  ['Classical', `e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 {Your key bishop.} Be2 O-O {King safe.} O-O c6 {Prepares ...b5 or ...d5.} a4 {White stops ...b5.} Nbd7 {Supports ...e5, your next break.}`],
  ['White attacks with Be3 and Qd2', `e4 d6 d4 Nf6 Nc3 g6 Be3 c6 {Delay ...Bg7, so White cannot trade it with Bh6 in one move.} Qd2 b5 {Start your own play at once.} f3 Nbd7 {Flexible. Next come ...Nb6 or ...Bb7.}`]] },

{ id: 'alekhine', name: "Alekhine's Defense", side: 'b', about: 'Lure the white pawns forward, then attack them.',
  ideas: ['Provoke e5 and make the pawns a target.', 'Chip away at the centre with ...d6.', 'Develop the c8 bishop before playing ...e6.'],
  lines: [
  ['Modern Variation', `e4 Nf6 {Alekhine's Defense. You dare White to push.} e5 Nd5 {Let the pawns come.} d4 d6 {Attack e5 immediately.} Nf3 Bg4 {Pin the knight that supports the centre.} Be2 e6 {Supports d5 and opens the other bishop.} O-O Be7 {Get ready to castle.} c4 Nb6 {Step back and eye c4.} Nc3 O-O {You are solid, with ...Nc6 to follow.}`],
  ['Exchange Variation', `e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 {The knight attacks c4.} exd6 exd6 {A simple, solid structure.} Nc3 Be7 {Get castled.} Bd3 O-O {King safe.} Nge2 Nc6 {Pressure on d4.}`],
  ['Four Pawns Attack', `e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 {White takes as much space as possible.} dxe5 {Open the centre while White is undeveloped.} fxe5 Nc6 {Hit d4.} Be3 Bf5 {Bishop out before ...e6.} Nc3 e6 {Next come ...Be7 and ...f6 to break the centre.}`],
  ['White declines with Nc3', `e4 Nf6 Nc3 d5 {Take the centre since White did not push.} exd5 Nxd5 {Your knight is well placed.} Bc4 Nb6 {Gain time on the bishop.} Bb3 Nc6 {Easy development.}`]] },

{ id: 'grunfeld', name: 'Grunfeld Defense', side: 'b', about: 'Give White the centre, then tear it down.',
  ideas: ['Play ...d5 and trade a knight on c3.', 'Hit d4 with ...c5, ...Nc6 and the g7 bishop.', 'Keep your pieces active; passive play loses here.'],
  lines: [
  ['Exchange Variation', `d4 Nf6 {Controls e4.} c4 g6 {Prepare the bishop.} Nc3 d5 {The Grunfeld. You challenge the centre before White plays e4.} cxd5 Nxd5 {Take back with the knight.} e4 Nxc3 {Trade, or you would lose time.} bxc3 Bg7 {The bishop bears down on d4.} Bc4 c5 {Attack d4.} Ne2 Nc6 {Attack it again.} Be3 O-O {King safe.} O-O Bg4 {Provoke a weakness.} f3 Na5 {Hit the c4 bishop first.}`],
  ['Russian System', `d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 {Calm development.} Qb3 {White piles up on d5.} dxc4 {Make the queen take back.} Qxc4 O-O {King safe.} e4 a6 {Prepares ...b5 to chase the queen.} Be2 b5 {Gain time and space.}`],
  ['Bishop to f4', `d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 {Develop and watch d4.} e3 c5 {Hit the centre quickly.} dxc5 Qa5 {Pin the c3 knight and prepare to win the pawn back.}`]] },

{ id: 'benko-gambit', name: 'Benko Gambit', side: 'b', about: 'Give a queenside pawn for long-lasting pressure.',
  ideas: ['Trade a pawn for the open a-file and b-file.', 'Put the bishop on g7 and rooks on the open files.', 'Your pressure lasts even into the endgame.'],
  lines: [
  ['Fully accepted', `d4 Nf6 {Controls e4.} c4 c5 {Challenge d4.} d5 b5 {The Benko Gambit. You offer a pawn to open the queenside.} cxb5 a6 {Offer to open a second file.} bxa6 g6 {Prepare the long diagonal before taking back.} Nc3 Bxa6 {The bishop stops White castling easily.} e4 Bxf1 {Trade, and the king loses the right to castle.} Kxf1 d6 {Hold e5.} Nf3 Bg7 {The bishop looks at the whole queenside.} g3 O-O {King safe.} Kg2 Nbd7 {Next come ...Qa5 and ...Rfb8, with steady pressure.}`],
  ['White returns the pawn with b6', `d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6 {White keeps the files closed.} Qxb6 {Take it. Material is level.} Nc3 d6 {Stops e5.} e4 g6 {The usual setup. You have the open b-file.}`],
  ['White avoids it with Nf3', `d4 Nf6 c4 c5 Nf3 {White does not push d5.} cxd4 {Trade a side pawn for a central one.} Nxd4 e5 {Chase the knight and take space.} Nb5 d5 {A pawn offer to get your pieces out fast.} cxd5 Bc5 {Active and aimed at f2.}`]] },

{ id: 'benoni', name: 'Modern Benoni', side: 'b', about: 'Unbalance the game early and play for a win.',
  ideas: ['Trade on d5 to get a queenside pawn majority.', 'Use the half-open e-file and the g7 bishop.', 'Push ...b5 when you can.'],
  lines: [
  ['Classical', `d4 Nf6 {Controls e4.} c4 c5 {Challenge d4.} d5 e6 {The Benoni. Attack the d5 pawn.} Nc3 exd5 {Trade to open the e-file.} cxd5 d6 {Stops d6 and e5.} e4 g6 {Prepare the long diagonal.} Nf3 Bg7 {Your best piece.} Be2 O-O {King safe.} O-O Re8 {Press on e4.} Nd2 Nbd7 {Heads for e5 and supports ...b5 plans.}`],
  ['White plays h3 and Bd3', `d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 h3 O-O {King safe.} Bd3 b5 {A key trick. If Bxb5, then ...Nxe4 and ...Qa5+ wins the piece back.} Nxb5 Re8 {Now e4 is under fire.}`],
  ['Fianchetto', `d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 {The usual setup.} g3 Bg7 {Take the long diagonal.} Bg2 O-O {King safe.} O-O Re8 {Control e4 and wait for ...a6 and ...b5.}`],
  ['Taimanov: f4 and Bb5+', `d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 {White's most dangerous try.} Bg7 {Carry on.} Bb5+ Nfd7 {The right block. Other moves allow e5 with great force.} a4 {White stops ...b5.} O-O {King safe. Next comes ...Na6 to b4 or c7.}`]] },

{ id: 'semi-slav', name: 'Semi-Slav Defense', side: 'b', about: 'Build a fortress in the centre, then expand with ...b5.',
  ideas: ['Pawns on c6, d5 and e6 make a very solid base.', 'Take on c4 at the right moment, then play ...b5.', 'Free the light-squared bishop on b7.'],
  lines: [
  ['Meran Variation', `d4 d5 {Take your share of the centre.} c4 c6 {Support d5.} Nf3 Nf6 {Defend d5 again.} Nc3 e6 {The Semi-Slav. Your centre is rock solid.} e3 Nbd7 {Supports ...c5 and ...e5.} Bd3 dxc4 {Take now, so the bishop has to move twice.} Bxc4 b5 {Gain time on it.} Bd3 Bb7 {The bishop will be strong once ...c5 comes.}`],
  ['White pins with Bg5', `d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 {Ask the bishop to decide.} Bxf6 Qxf6 {You have the bishop pair.} e3 Nd7 {Supports ...e5.} Bd3 dxc4 {Make the bishop move again.} Bxc4 g6 {Prepares ...Bg7.} O-O Bg7 {Solid, with ...O-O and a later ...c5 or ...e5.}`],
  ['White plays Qc2', `d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 {Active, and supports ...e5.} Bd3 O-O {King safe.} O-O dxc4 {The same idea as the Meran.} Bxc4 b5 {Gain space with time.}`]] },

{ id: 'dutch', name: 'Dutch Defense', side: 'b', about: 'Claim e4 with the f-pawn and attack the king.',
  ideas: ['Control e4 from move one.', 'Build the Stonewall: pawns on f5, e6, d5 and c6.', 'Plant a knight on e4 and bring the queen to the kingside.'],
  lines: [
  ['Stonewall', `d4 f5 {The Dutch. You claim the e4 square.} c4 Nf6 {More control of e4.} g3 e6 {Opens the bishop.} Bg2 d5 {Lock down e4.} Nf3 c6 {The Stonewall is complete.} O-O Bd6 {The bishop points at the king.} b3 {White wants to trade that bishop with Ba3.} Qe7 {Stops Ba3.} Bb2 O-O {King safe. Next comes ...Ne4.}`],
  ['Staunton Gambit', `d4 f5 e4 {White offers a pawn to open the game.} fxe4 {Take it.} Nc3 Nf6 {Protect e4 with development.} Bg5 Nc6 {Hit d4 rather than clinging to the pawn.} d5 Ne5 {A strong central square.} Qd4 Nf7 {Hits the bishop and shields your king.}`],
  ['White plays Bg5', `d4 f5 Bg5 {White stops an easy ...e6 and ...Nf6.} g6 {Prepare the long diagonal instead.} Nc3 Bg7 {Pressure on d4.} e4 fxe4 {Remove the attacker.} Nxe4 d5 {Gain time on the knight and take the centre.}`]] },
];

/* ---------- turn the text into moves and a lookup by position ---------- */
export const key = sans => sans.join(' ');
for (const o of OPENINGS) {
  o.notes = new Map(); o.next = new Map();
  o.lines = o.lines.map(([name, text]) => {
    const sans = [];
    for (const [, note, san] of text.matchAll(/\{([^}]*)\}|(\S+)/g)) {
      if (san) { const k = key(sans); if (!o.next.has(k)) o.next.set(k, new Set()); o.next.get(k).add(san); sans.push(san); }
      else if (!o.notes.has(key(sans))) o.notes.set(key(sans), note);
    }
    return { name, sans };
  });
}
// Moves without their own note still say what they do.
export function noteFor(o, moves) {
  const note = o.notes.get(key(moves.map(m => m.san))); if (note) return note;
  const m = moves.at(-1), p = moves.at(-2);
  if (/[kq]/.test(m.flags)) return 'Castles, bringing the king to safety and a rook into play.';
  if (m.captured && p?.captured && p.to === m.to) return 'Takes back.';
  if (m.captured) return 'Captures and opens lines.';
  const home = m.color === 'w' ? '1' : '8';
  if ('nb'.includes(m.piece) && m.from[1] === home) return `Develops the ${m.piece === 'n' ? 'knight' : 'bishop'}.`;
  if (m.piece === 'p') return 'cdef'.includes(m.to[0]) ? 'Gains space in the centre.' : 'A useful pawn move on the side.';
  return `Moves the ${{ n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }[m.piece]} to a better square.`;
}
export const LINES = OPENINGS.reduce((n, o) => n + o.lines.length, 0);
export const byId = id => OPENINGS.find(o => o.id === id);
export const verbose = sans => { const g = new Chess(); return sans.map(s => g.move(s)); };
