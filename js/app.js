/*
 * Jazz Tension Map
 * A browser jazz generator: chords are built from note vectors on the circle of fifths,
 * and the polygon area they span sets the tension.
 * Sections: data -> chord geometry -> instruments -> key changes -> harmony engine ->
 * arrangement (build) -> mood analysis -> state/blocks -> audio + scheduler -> drawing ->
 * rendering -> library/song -> sheet music (ABC) -> geometry panel -> views -> controls.
 */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const $=s=>document.querySelector(s);
const NN=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const LV=[{n:'Home',c:'#3fa58e'},{n:'Glow',c:'#7dbb6a'},{n:'Lift',c:'#d9b23a'},{n:'Pull',c:'#ec8a3c'},{n:'Bite',c:'#e5484d'},{n:'Burn',c:'#b42f78'}];
const FEEL=['Resolved, at rest','Settled, with colour','Leaving home','Wants to resolve','Leaning hard','Maximum friction'];
const MEL=['Root, 3rd and 5th','Chord tones plus a 6th or 9th','Chord tones plus 9th and 11th','9ths and 13ths take the lead','♭9, ♯11 and altered colour','♯9, ♭13 and chromatic approach notes'];
const EV={M:'Measured',N:'Nearest tested',C:'Jazz convention'};
const SRC={1:['Lahdelma & Eerola 2016a','Single chords convey distinct emotional qualities to both naïve and expert listeners. Psychology of Music 44(1).','https://durham-repository.worktribe.com/OutputFile/1443719'],
 2:['Lahdelma & Eerola 2016b','Mild dissonance preferred over consonance in single chord perception. i-Perception 7(3).','https://jyx.jyu.fi/bitstreams/2da68ddd-e10c-4529-9787-7d791c0488d1/download'],
 3:['Lahdelma & Eerola 2015','Theoretical proposals on how vertical harmony may convey nostalgia and longing. Empirical Musicology Review 10(3).','https://jyx.jyu.fi/bitstreams/57c8ecf3-aa81-4f85-996b-bf60fa0c51fe/download'],
 4:['Temperley & Tan 2013','Emotional connotations of diatonic modes. Music Perception. Ranking as summarised in Stolzenburg (arXiv) and author abstracts.','https://arxiv.org/pdf/1306.6458'],
 5:['Bostwick, Seror & Neill 2018','Tonality without structure. Music Perception 36(2).','https://www.x-mol.com/paper/1346200075458695168'],
 6:['Mode, pitch & dynamics study 2018','The effects of mode, pitch, and dynamics on valence in piano scales and chord progressions.','https://research.uca.ac.uk/7016/1/2018%20-%20The%20Effects%20of%20Mode%2C%20Pitch%2C%20and%20Dynamics%20on%20Valence%20in%20Piano%20Scales%20and%20Chord%20Progressions.pdf'],
 7:['Korsakova-Kreyn & Dowling 2014','Emotional processing in music: affective responses to tonal modulation in controlled harmonic progressions and real music.','https://labs.utdallas.edu/mpac/files/2021/03/2014-2.pdf'],
 8:['Smit, Dobrowohl, Schaal, Milne & Herff 2020','Perceived emotions of harmonic cadences. Music & Science 3.','https://core.ac.uk/download/351841508.pdf'],
 9:['Horn & Huron 2015, on Hevner 1935','On the changing use of the major and minor modes 1750–1900. Music Theory Online 21(1).','https://mtosmt.org/issues/mto.15.21.1/mto.15.21.1.horn_huron.html'],
 10:['Hunter, Schellenberg & Schimmack 2010','Tempo × mode study of perceived and felt happiness, sadness and mixed feelings.','https://sites.utm.utoronto.ca/sites/sites.utm.utoronto.ca.glenn_website/files/download/HunterEtAl2010.pdf'],
 11:['Russell 1980, via Hunter & Schellenberg 2010','The valence × arousal circumplex, as used in music-emotion research.','https://sites.utm.utoronto.ca/sites/sites.utm.utoronto.ca.glenn_website/files/download/HunterSchellenberg2010.pdf'],
 12:['Jazz pedagogy','Chord-scale theory (Open Music Theory); modes (Maricopa open text); jazz scales (Skoove).','https://viva.pressbooks.pub/openmusictheory/chapter/chord-scale-theory/',[['Maricopa modes','https://open.maricopa.edu/mtc130/?p=212'],['Skoove jazz scales','https://www.skoove.com/blog/jazz-scales']]],
 13:['Chord-progression rating study (NSF PAR)','Novice and experienced listeners rating and composing happy and sad progressions.','https://par.nsf.gov//servlets/purl/10532010'],
 14:['Huron 2006','Sweet Anticipation: Music and the Psychology of Expectation. MIT Press.','https://mitpressbookstore.mit.edu/book/9780262582780'],
 15:['Wikipedia: The Lick','History of the phrase, its scale degrees and its meme status.','https://en.wikipedia.org/wiki/The_Lick'],
 16:['Piano With Jonny: The Lick guide','Players heard using it, from Chet Baker and Charlie Parker to Herbie Hancock.','https://pianowithjonny.com/piano-lessons/the-lick-jazz-meme-the-complete-guide/'],
 17:['Free Jazz Lessons: Coltrane 1235','The 1-2-3-5 pattern by chord type, and Coltrane’s use of it on “Giant Steps”.','https://www.freejazzlessons.com/?p=7583'],
 18:['Lydian Dominant blog: Coltrane’s Giant Steps patterns','A count of the most common patterns in Coltrane’s “Giant Steps” solo.','https://lydiandominant.blogspot.com/2018/09/coltranes-giant-steps-patterns.html'],
 19:['Wikipedia: Jazz scale','Bebop scales, including the dominant bebop scale’s passing tone.','https://en.wikipedia.org/wiki/Jazz_scale'],
 20:['Jazzadvice: How to effectively use enclosure','Enclosure explained, with Charlie Parker as its great user.','https://www.jazzadvice.com/lessons/how-to-effectively-use-enclosure/'],
 21:['Guitar World: Anatomy of a George Benson lick','3-to-9 arpeggios and major pentatonic over a dominant chord.','https://guitarworld.com/lessons/jazz-guitar-corner-anatomy-lick-george-benson-bluesy-ii-v-i'],
 22:['JazzGuitar.be: Charlie Parker licks, patterns and clichés','Includes the 3-to-♭9 leap and diminished arpeggios on dominants.','https://www.jazzguitar.be/blog/charlie-parker/'],
 23:['JazzGuitar.be: Pattern 3 – short ii-V','The ♭9–♯9–♭9 triplet bebop motif.','https://www.jazzguitar.be/courses/lessons/pattern-3-short-ii-v-or-short-minor-ii-v/'],
 24:['Peter Spitzer: Charlie Parker solo notes','Notes on Parker running a chord from 3 to ♭9 and his ♭9–♯9 device.','https://peterspitzer.blogspot.com/2011/?m=1'],
 26:['Yust 2021, after Quinn and Amiot','Fourier methods on pitch-class sets: spread on the circle of fifths, measured by the 5th Fourier coefficient, is a standard measure of diatonicity.','https://math-musique.pages.math.unistra.fr/biblioth%C3%A8que/2021%20-%20YUST%20-%20Fourier%20Methods%20for%20Computational%20Analysis%20of%20Enharmonicism%20and%20other%20Harmonic%20Properties.pdf'],
 27:['Tymoczko 2006','The geometry of musical chords. Science 313, 72–74.','https://collaborate.princeton.edu/en/publications/the-geometry-of-musical-chords/'],
 28:['Interval vector (Open Music Theory for the 21st Century)','Counting the interval classes between every pair of notes in a chord.','https://musictheory.pugetsound.edu/mt21c/IntervalVector.html'],
 29:['Cook & Fujisawa 2006','The psychophysics of harmony perception: evenly spaced three-note chords (augmented, diminished) sound tense and unstable.','https://kb.osu.edu/server/api/core/bitstreams/6f502052-0866-5c85-bc6a-341e75d04d34/content'],
 25:['Titlebaum: Enclosures','Book chapter on enclosures as used by Charlie Parker and Dizzy Gillespie.','https://www.taylorfrancis.com/chapters/mono/10.4324/9780367854751-8/enclosures-mike-titlebaum']};
const Q={
 maj7:{s:'maj7',v:[4,7,11,14],ct:[0,4,7,11],col:[2,9],out:[6]},
 '69':{s:'6/9',v:[4,7,9,14],ct:[0,4,7,9],col:[2],out:[6,11]},
 maj7s11:{s:'maj7♯11',v:[4,11,14,18],ct:[0,4,7,11],col:[2,6,9],out:[]},
 m7:{s:'m9',v:[3,7,10,14],ct:[0,3,7,10],col:[2,5],out:[9]},
 m6:{s:'m6/9',v:[3,7,9,14],ct:[0,3,7,9],col:[2,5],out:[11]},
 mM7:{s:'m(maj9)',v:[3,7,11,14],ct:[0,3,7,11],col:[2,5,9],out:[]},
 hd:{s:'m7♭5',v:[0,3,6,10],ct:[0,3,6,10],col:[5,8],out:[2]},
 sus:{s:'9sus',v:[5,7,10,14],ct:[0,5,7,10],col:[2,9],out:[],d:1},
 d9:{s:'9',v:[4,10,14,19],ct:[0,4,7,10],col:[2,9],out:[6],d:1},
 d13:{s:'13',v:[4,9,10,14],ct:[0,4,7,10],col:[2,9],out:[6],d:1},
 b9:{s:'7♭9',v:[4,10,13,19],ct:[0,4,7,10],col:[1,9],out:[3,6],d:1},
 b913:{s:'13♭9',v:[4,9,10,13],ct:[0,4,7,10],col:[1,9],out:[3,6],d:1},
 s11:{s:'9♯11',v:[4,10,14,18],ct:[0,4,7,10],col:[2,6,9],out:[],d:1},
 alt:{s:'7alt',v:[4,10,15,20],ct:[0,4,10],col:[1,3,8],out:[6],d:1},
 dim:{s:'°7',v:[0,3,6,9],ct:[0,3,6,9],col:[2,5,8,11],out:[]}};
/* chord moods: tag, valence, arousal, evidence, sources, why, scale */
const QM={
 maj7:['Nostalgic',.4,-.8,'M',[1,3],'Major 7th tied for most nostalgic and came 2nd in tenderness; heard as more melancholy than joyful.','ion'],
 '69':['Content',1.4,-.5,'N',[1,2],'Closest tested: the major triad (highest valence, lowest tension). The major ninth was the best-liked chord.','pent'],
 maj7s11:['Dreamy',.8,0,'N',[4,12],'Lydian colour: bright, but the Lydian mode was rated less happy than plain major.','lyd'],
 m7:['Tender',.5,-.9,'M',[1,2],'Minor 7th rated highest for tenderness, fairly positive, low in sadness. Minor ninths were among the best liked.','dor'],
 m6:['Wistful',-.4,-.6,'N',[1,6],'Minor colour carries nostalgia and melancholy. The melodic-minor 6th softens it (the most positive minor scale tested).','mel'],
 mM7:['Mysterious',-.4,.3,'C',[12,6],'A minor triad under a major 7th: the film-noir tonic.','mel'],
 hd:['Brooding',-1,.3,'N',[1],'Closest tested: the diminished triad. Low valence, melancholic, tense.','loc2'],
 sus:['Open',.3,-.1,'C',[12],'No third, so it reads as neither happy nor sad: suspended and floating.','mix'],
 d9:['Expectant',.6,.8,'M',[1,2],'Dominant 7th: high interest/expectancy and tension, 2nd in happiness. The dominant 9th was rated energetic.','mix'],
 d13:['Bluesy',.6,.6,'N',[1,12],'Dominant colour over Mixolydian, which teachers call relaxed and bluesy.','mix'],
 b9:['Urgent',-.5,1.2,'N',[1,8],'Dominant tension plus a dissonant ♭9. Adding a dissonant four-note chord lowered valence in cadences.','hw'],
 b913:['Dramatic',-.6,1.1,'N',[1,6,8],'♭9 and ♭13 borrow harmonic-minor colour, the lowest-valence scale tested.','phd'],
 s11:['Electric',-.1,1.6,'M',[2],'Dominant 7♯11 was rated the most energetic chord and 2nd most tense, though less liked.','lydd'],
 alt:['Fierce',-1.2,1.8,'N',[1,2],'Stacked alterations. The most dissonant chords tested had the highest tension and lowest valence.','alt'],
 dim:['Ominous',-1.4,1.2,'M',[1],'Diminished: among the lowest valence, with high tension and melancholy.','wh']};
const SC={
 ion:['Ionian',[0,2,4,5,7,9,11],'Happy, bright','M',[4,9],'Rated the happiest of six modes.'],
 pent:['Major pentatonic',[0,2,4,7,9],'Sunny, open','C',[12],'The major scale without its half steps — nothing rubs.'],
 lyd:['Lydian',[0,2,4,6,7,9,11],'Dreamy, bright','M',[4,12],'Raised 4th: bright, yet rated less happy than Ionian.'],
 dor:['Dorian',[0,2,3,5,7,9,10],'Cool, hopeful minor','M',[4,5],'The brightest of the minor-third modes in the happiness ranking.'],
 mel:['Melodic minor',[0,2,3,5,7,9,11],'Bittersweet','M',[6],'The most positive-sounding minor scale tested.'],
 loc2:['Locrian ♮2',[0,2,3,5,6,8,10],'Unsettled','N',[5],'Minor-third modes, Locrian included, sounded sadder and tenser.'],
 mix:['Mixolydian',[0,2,4,5,7,9,10],'Relaxed, bluesy','M',[4,12],'Ranked 2nd happiest. Teachers call it relaxed and bluesy.'],
 hw:['Half-whole diminished',[0,1,3,4,6,7,9,10],'Tense, ominous','C',[12],'Symmetrical and full of half steps — built for dominant tension.'],
 phd:['Phrygian dominant',[0,1,4,5,7,8,10],'Exotic, dark','N',[6,9],'5th mode of harmonic minor, the lowest-valence scale tested. Minor also read as “exotic”.'],
 lydd:['Lydian dominant',[0,2,4,6,7,9,10],'Bright tension','N',[2,12],'Its chord, dominant 7♯11, was rated the most energetic.'],
 alt:['Altered',[0,1,3,4,6,8,10],'Fierce, unstable','N',[2,12],'Every tension is altered: maximum friction before the release.'],
 wh:['Whole-half diminished',[0,2,3,5,6,8,9,11],'Eerie, suspended','C',[12],'Symmetrical, with no clear centre — it floats and unsettles.']};
const MAJ=[[2,'m7',2,'ii'],[5,'maj7',2,'IV'],[7,'sus',2,'V'],[9,'m7',1,'vi'],[4,'m7',1,'iii'],[0,'maj7s11',1,'I'],
 [7,'d9',3,'V'],[7,'d13',3,'V'],[5,'m6',3,'iv'],[10,'d9',3,'♭VII'],[11,'hd',3,'viiø'],
 [7,'b9',4,'V'],[9,'b9',4,'V/ii'],[4,'b9',4,'V/vi'],[2,'d13',4,'V/V'],[1,'s11',4,'subV'],
 [7,'alt',5,'V'],[1,'dim',5,'♯I°'],[6,'hd',5,'♯ivø'],[8,'s11',5,'♭VI'],[3,'s11',5,'subV/ii']];
const MIN=[[0,'mM7',1,'i'],[8,'maj7',1,'♭VI'],[3,'maj7',1,'♭III'],[5,'m7',2,'iv'],[2,'hd',2,'iiø'],[10,'sus',2,'♭VII'],
 [7,'b9',3,'V'],[10,'d9',3,'♭VII'],[8,'maj7s11',3,'♭VI'],
 [7,'b913',4,'V'],[0,'b9',4,'V/iv'],[2,'b9',4,'V/V'],[8,'s11',4,'♭VI7'],
 [7,'alt',5,'V'],[11,'dim',5,'vii°'],[1,'s11',5,'subV'],[6,'hd',5,'♯ivø']];
/* home modes: name, key suffix, base pool, tonic chords, extras, drops, mood tag, v, a, ev, src, why */
const MODES={
 ion:['Major (Ionian)','','maj',[[0,'maj7',0,'I'],[0,'69',0,'I']],[],[],'Happy, bright',1.5,.3,'M',[4,9,10],'The happiest mode; major reads as happy, more so when fast.'],
 lyd:['Lydian',' Lyd','maj',[[0,'maj7s11',0,'I'],[0,'69',0,'I']],[[2,'d9',1,'II'],[7,'maj7',2,'V△']],['5:maj7','5:m6'],'Dreamy, bright',1,.2,'M',[4,12],'Bright, but rated less happy than major.'],
 mix:['Mixolydian',' Mix','maj',[[0,'d13',0,'I'],[0,'sus',0,'I']],[[10,'maj7',1,'♭VII'],[7,'m7',2,'v']],['0:maj7s11','11:hd'],'Relaxed, bluesy',1,0,'M',[4,12],'Ranked 2nd happiest of the modes.'],
 dor:['Dorian',' Dor','min',[[0,'m7',0,'i'],[0,'m6',0,'i']],[[5,'d9',1,'IV'],[2,'m7',2,'ii']],['8:maj7','8:maj7s11','0:mM7'],'Cool, hopeful',-.2,0,'M',[4,5],'The happiest of the minor-third modes.'],
 aeo:['Minor (Aeolian)','m','min',[[0,'m7',0,'i'],[0,'m6',0,'i']],[],['0:mM7'],'Sad, serious',-1,-.4,'M',[9,6,10],'Minor reads as sad, and also serious and exotic. Natural-minor progressions were the most negative.'],
 hmin:['Harmonic minor','m harm.','min',[[0,'mM7',0,'i'],[0,'m6',0,'i']],[[7,'b913',2,'V']],[],'Exotic, dramatic',-1.1,.5,'M',[6,9],'Harmonic-minor scales had the lowest valence.'],
 phr:['Phrygian',' Phr','min',[[0,'m7',0,'i'],[0,'sus',0,'i']],[[1,'maj7',1,'♭II'],[1,'maj7s11',2,'♭II'],[10,'m7',2,'♭vii']],['2:hd','2:b9','0:mM7'],'Darkest',-1.5,.3,'M',[4],'The least happy of the six modes tested.']};
const poolFor=m=>{const M=MODES[m],dr=new Set(M[5]);return[...M[3],...M[4],...(M[2]==='maj'?MAJ:MIN).filter(c=>!dr.has(c[0]+':'+c[1]))]};
/* key moves: name, semitones, description, mood, v, a, ev, src, why */
const MOVES={
 up3:['Up a minor third',3,'A bright, dramatic lift — the big-band shout-chorus move.','Lifting, tenser',.3,.6,'N',[7],'Three steps round the circle of fifths. More distant keys raised tension.'],
 up2:['Up a whole step',2,'The “one more time” push: more energy, still familiar.','Energised',.5,.5,'N',[7],'Two steps round the circle: a moderate rise in tension.'],
 half:['Up a half step',1,'The smallest move with the biggest jolt.','Bright jolt',.8,.7,'M',[7],'A major target a semitone up was rated quite positive despite its distance.'],
 up5:['Up a fifth',7,'Step to the dominant side — the classic move to the dominant key.','Warm, relaxed',1,-.3,'M',[7],'Rated happiest, warmest and brightest; in real music the most relaxed.'],
 up4:['Up a fourth',5,'Step to the subdominant side — softer and cooler.','Softer, cooler',-.3,.3,'M',[7],'Rated weaker than the dominant move; in real music tenser and sadder.'],
 down2:['Down a whole step',10,'A ii–V staircase, each key a step lower, as in “Tune Up”.','Sliding',0,.3,'N',[7],'Two steps round the circle the other way; minor targets here rated low.'],
 m3:['Down a major third',8,'Coltrane’s cycle: three keys split the octave evenly, as in “Giant Steps”.','Dark, tense',-1,1,'M',[7],'Same as up a minor sixth, which was rated the tensest, least happy and darkest move.'],
 tri:['A tritone away',6,'The farthest key there is — a door into another room.','Far away',-.4,1.2,'N',[7],'The most distant key, and tension rises with distance.'],
 rel:['Relative major/minor',null,'Same notes, new centre: the gentlest change of colour.','Shade shift',0,0,'M',[7,9],'Minor targets rated more negative, major targets more positive.'],
 par:['Parallel major/minor',null,'Same root, flipped mood — minor turning to major, or back.','Mood flip',0,.1,'M',[7,9],'Major targets rated more positive; minor ones more negative.'],
 rand:['Mix it up',null,'A different move at every change point.','Varied',0,.5,'C',[],'Mixes all of the moves above.']};
/* root motions: name, why, ev, src, dv, da */
const MOT={res:['Resolves','Satisfying release. Authentic cadences sat at the top for valence, and better-resolved progressions sounded happier.','M',[8,13],.3,-.2],
 tts:['Tritone-sub landing','The same release, with the bass sliding down a half step — smoother and more urbane.','C',[12],.2,-.1],
 dec:['Deceptive turn','The dominant lands somewhere unexpected: slightly more arousing, with about the same valence.','M',[8,14],0,.3],
 pla:['Plagal landing','The gentle “amen” arrival, rated lower in valence than an authentic cadence.','M',[8],-.3,0],
 chn:['Dominant chain','Tension passed from one dominant to the next. Expectancy keeps building.','N',[1,14],0,.3],
 fif:['Falling fifth','Circle-of-fifths motion, the strongest root move in tonal harmony.','C',[12],.1,0],
 col:['Colour change','Same root, new colour: the mood shifts without moving.','C',[12],0,0],
 stp:['Step motion','Roots move by step: smooth, with less pull.','C',[12],0,0],
 lep:['Leap','A wider root jump brings a fresher, less expected chord.','N',[14],0,.1],
 key:['Key change','Enters a new key. See the key change lab for that move’s mood.','M',[7],0,.2]};
const MOODS={joy:['Joyful',1.5,1.2,'ion',184],content:['Content',1.2,-.8,'ion',96],tender:['Tender',.6,-1.1,'ion',76],nost:['Nostalgic',.2,-.7,'ion',88],
 dream:['Dreamy',.8,0,'lyd',104],blues:['Bluesy',.6,.5,'mix',126],mel:['Melancholy',-1,-.9,'aeo',66],myst:['Mysterious',-.6,.3,'hmin',100],
 brood:['Brooding',-1.3,.4,'phr',92],drama:['Dramatic',-.9,1.5,'hmin',168]};
const CAT={maj7:'maj','69':'maj',maj7s11:'maj',m7:'min',m6:'min',mM7:'mm',hd:'hd',sus:'sus',d9:'dom',d13:'dom',s11:'lyd7',b9:'alt',b913:'alt',alt:'alt',dim:'dim'};
const FITN={maj:'major 7',min:'minor 7',mm:'minor-major 7',dom:'dominant 9/13',alt:'altered dominant',lyd7:'dominant 7♯11',hd:'m7♭5',b9:'7♭9',b913:'13♭9'};
const FITQ={maj:'maj7',min:'m7',mm:'mM7',dom:'d9',alt:'alt',lyd7:'s11',hd:'hd',b9:'b9',b913:'b913'};
const E=a=>a.map(x=>Array.isArray(x)?x:[x,1]);
const TRI=n9=>[[13,2/3],[15,2/3],[13,2/3],[10,1],[n9,1],[7,1],[4,3]];
const LICKS=[
 {id:'lick',n:'The Lick',who:'Anonymous jazz cliché, named in 2011',feel:'Playful, knowing',t:[0,3],span:1,f:{min:E([0,2,3,5,[2,2],-2,0])},src:[15,16],why:'Called “the most famous jazz cliché ever”. Players from Parker and Coltrane to Hancock used it, and it became a meme.'},
 {id:'c1235',n:'Coltrane 1-2-3-5',who:'John Coltrane, “Giant Steps” solo',feel:'Driving, bright',t:[0,3],f:{maj:E([0,2,4,7,5,7,9,12]),dom:E([0,2,4,7,5,7,9,12]),lyd7:E([0,2,4,7,6,7,9,12]),min:E([0,2,3,7,5,7,9,12]),mm:E([0,2,3,7,5,7,9,12]),hd:E([0,2,3,6])},src:[17,18],why:'The four-note “digital pattern” Coltrane used through the fast changes of “Giant Steps”. Here it plays twice, a fourth apart.'},
 {id:'c4332',n:'Coltrane 4-3-♭3-2',who:'John Coltrane, “Giant Steps” solo',feel:'Smooth, falling',t:[1,3],span:1,f:{min:E([5,4,3,2,[0,4]]),mm:E([5,4,3,2,[0,4]])},src:[18],why:'One of his most common minor-chord cells. The chromatic step walks down to the 5th of the next dominant.'},
 {id:'bebop',n:'Bebop scale descent',who:'Bebop vocabulary (Parker, Gillespie)',feel:'Swinging, classic',t:[2,4],f:{dom:E([12,11,10,9,7,5,4,2])},src:[19],why:'The dominant bebop scale adds a passing note between the root and ♭7, so chord tones land on the beats.'},
 {id:'encl',n:'Parker enclosure',who:'Charlie Parker and Dizzy Gillespie',feel:'Arriving, sure-footed',t:[0,3],pk:2,f:{maj:E([5,3,4,7,11,[14,3]]),dom:E([5,3,4,7,10,[14,3]]),min:E([4,2,3,7,10,[14,3]])},src:[20,25],why:'Circles the 3rd from above and below so the chord tone lands on the downbeat. Parker used it constantly.'},
 {id:'t39',n:'3-to-9 arpeggio',who:'Bebop staple; George Benson',feel:'Lush, modern',t:[1,4],f:{maj:E([4,7,11,14,11,7,4,2]),dom:E([4,7,10,14,10,7,4,2]),min:E([3,7,10,14,10,7,3,2])},src:[21,22],why:'Arpeggiates from the 3rd up to the 9th and skips the root, for a richer sound right away.'},
 {id:'t3b9',n:'Parker 3-to-♭9',who:'Charlie Parker',feel:'Biting, urgent',t:[3,5],f:{alt:E([4,7,10,13,12,11,10,7]),dom:E([4,7,10,13,12,11,10,7])},src:[22,24],why:'A diminished arpeggio from the 3rd up to the ♭9, then a chromatic slide down — a Parker trademark.'},
 {id:'trip',n:'♭9–♯9–♭9 turn',who:'Bebop vocabulary (Parker and followers)',feel:'Tense, spiky',t:[4,5],f:{alt:TRI(8),b9:TRI(9),b913:TRI(9)},src:[23,24],why:'A fast triplet flicking between ♭9 and ♯9, then falling through the chord: altered-dominant tension at its most direct.'},
 {id:'benson',n:'Benson pentatonic',who:'George Benson',feel:'Bluesy, sunny',t:[1,3],f:{dom:E([9,7,4,2,[0,4]]),lyd7:E([9,7,4,2,[0,4]])},src:[21],why:'Major pentatonic over a dominant chord, the way Benson closes his well-known bluesy ii-V-I lick.'}];
const lkN=(l,q)=>l.f[q]||l.f[CAT[q]],lkLen=ns=>ns.reduce((a,x)=>a+x[1],0);
function pickLick(c,t,R,last,i,n,bpc){const cs=LICKS.filter(l=>{const ns=lkN(l,c.q);if(!ns||t<l.t[0]||t>l.t[1])return false;if(l.pk&&i===0)return false;
  return true});
 if(!cs.length)return null;const w=cs.map(l=>l.id===last?.25:1);let r=w.reduce((a,b)=>a+b,0)*R();return cs.find((l,k)=>(r-=w[k])<=0)||cs[0]}
const SHAPES={Arch:(i,N)=>Math.round(5*Math.sin(Math.PI*(i+.5)/N)),Climb:(i,N)=>i===N-1?0:Math.round(5*i/Math.max(1,N-2)),
 Wave:(i,N)=>Math.round(2.5-2.5*Math.cos(i/N*Math.PI*4)),Breathing:i=>[1,2,4,0][i%4],
 Calm:(i,N,R)=>Math.floor(R()*3),Storm:(i,N,R)=>i===N-1?0:3+Math.floor(R()*3)};
/* ---------- chord geometry: notes as vectors on the circle of fifths ---------- */
const F5=pc=>((pc*7)%12+12)%12;                       /* position on the circle of fifths */
const pAng=pc=>2*Math.PI*F5(pc)/12;
const uniq=a=>[...new Set(a.map(p=>((p%12)+12)%12))];
function geoArea(pcs){const a=uniq(pcs).map(pAng).sort((x,y)=>x-y);if(a.length<3)return 0;let s=0;
 for(let i=0;i<a.length;i++)s+=Math.sin((i+1<a.length?a[i+1]:a[0]+2*Math.PI)-a[i]);return .5*s/Math.PI}   /* polygon area ÷ circle area */
const GB=[0,.17,.26,.36,.46,.6,.85];                   /* area thresholds for levels 0–5 */
function geoLevel(A){for(let k=0;k<6;k++)if(A<GB[k+1]||k===5)return cl(k+(A-GB[k])/(GB[k+1]-GB[k])-.5,-.5,5.9)}
const geoLv=A=>cl(Math.round(geoLevel(A)),0,5);
function icVec(pcs){const p=uniq(pcs),v=[0,0,0,0,0,0];for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const d=Math.abs(p[i]-p[j])%12,ic=Math.min(d,12-d);if(ic)v[ic-1]++}return v}
function spread(pcs){const p=uniq(pcs);let x=0,y=0;p.forEach(q=>{x+=Math.sin(pAng(q));y+=Math.cos(pAng(q))});return p.length?Math.hypot(x,y)/p.length:0}
function chordSuffix(iv){const h=n=>iv.includes(n),M3=h(4),m3=h(3)&&!M3,sus=!M3&&!m3&&h(5);
 const alt=[],add=x=>alt.push(x);
 if(m3&&h(6)&&h(9)&&!h(10)&&!h(7)){[2,5,8,11].forEach(x=>{if(h(x))add({2:'9',5:'11',8:'♭13',11:'maj7'}[x])});return'°7'+(alt.length?'('+alt.join(',')+')':'')}
 if(m3&&h(6)&&h(10)&&!h(7)){[[2,'9'],[5,'11'],[8,'♭13']].forEach(([x,s])=>{if(h(x))add(s)});return'm7♭5'+(alt.length?'('+alt.join(',')+')':'')}
 const sev=h(11)?'maj':h(10)?'dom':null,six=!sev&&h(9);
 let num='';if(sev){num=h(9)?'13':(h(5)&&m3)?'11':h(2)?'9':'7'}
 if(h(1))add('♭9');if(h(3)&&M3)add('♯9');if(h(6)&&(sev||M3)&&h(7)||h(6)&&sev&&!h(7)&&M3)add('♯11');
 if(h(8)&&sev)add('♭13');if(h(8)&&!sev&&!h(7)&&M3)add('♯5');if(num==='13'&&!h(2)&&!alt.length){}
 if(h(6)&&m3&&!h(7)&&!sev&&!h(9))add('♭5');
 let s;
 if(six)s=(m3?'m':'')+(h(2)?'6/9':'6');
 else if(!sev)s=(m3?'m':'')+(h(2)?(m3?'(add9)':'add9'):'');
 else if(sev==='maj')s=m3?`m(maj${num==='7'?'7':num})`:'maj'+num;
 else s=(m3?'m':'')+num;
 if(sus)s+='sus4';
 if(!sev&&!six&&M3&&h(8)&&!h(7)){s='aug'+(h(2)?'(add9)':'');const k=alt.indexOf('♯5');if(k>=0)alt.splice(k,1)}
 return s+alt.join('')}
/* extension tones each base chord may take, and its note-by-note variants */
function extsFor(q){const Qq=Q[q],ct=Qq.ct;let e=[...Qq.col,...Qq.out];if(Qq.d&&ct.includes(4))e=e.concat([1,2,3,6,8,9]);
 e=uniq(e).filter(x=>!ct.includes(x)&&!(x===5&&ct.includes(4))&&!(x===1&&!Qq.d&&q!=='dim')&&!(x===11&&ct.includes(10))&&!(x===10&&ct.includes(11))&&!(x===4&&ct.includes(3))&&!(x===3&&ct.includes(4)&&!Qq.d));return e}
const VCACHE={};
function variants(q){if(VCACHE[q])return VCACHE[q];const ct=Q[q].ct,e=extsFor(q),out=[[]];
 const ok=a=>a.every((x,i)=>a.every((y,j)=>i>=j||Math.abs(x-y)!==1));
 for(let i=0;i<e.length;i++){out.push([e[i]]);for(let j=i+1;j<e.length;j++){if(!ok([e[i],e[j]]))continue;out.push([e[i],e[j]]);
  for(let k=j+1;k<e.length;k++)if(Q[q].d&&ok([e[i],e[j],e[k]]))out.push([e[i],e[j],e[k]])}}
 return VCACHE[q]=out.map(ex=>{const iv=uniq([...ct,...ex]).sort((a,b)=>a-b),A=geoArea(iv);return{ex,iv,A,gl:geoLevel(A),suf:chordSuffix(iv)}})}
function voicingIv(iv){let v=iv.filter(x=>x!==0);if(v.length>4&&v.includes(7))v=v.filter(x=>x!==7);while(v.length>5)v.pop();
 const g=x=>[3,4,5].includes(x)?0:[10,11,9].includes(x)?1:2;return v.sort((a,b)=>g(a)-g(b)||a-b)}
function nearestQ(iv){let best='maj7',bs=-1;for(const q of Object.keys(Q)){const ct=Q[q].ct,hit=ct.filter(x=>iv.includes(x)).length,s=hit*2-ct.length-(ct.includes(4)!==iv.includes(4)?3:0);if(s>bs){bs=s;best=q}}return best}
/* ---------- instruments ---------- */
const INS={
 p:{n:'Piano',snd:[['rhodes','Rhodes'],['grand','Acoustic'],['organ','Organ']],sty:[['rootless','Rootless voicings'],['shells','Shells (3rd and 7th)'],['big','Big (doubled top)']],d:'Low tension: long, soft held chords. Middle: Charleston comping. High: pushed stabs, with an extra altered note on top.'},
 b:{n:'Bass',snd:[['upright','Upright'],['electric','Electric'],['synth','Synth']],sty:[['auto','Follows tension'],['two','Two-feel'],['walk','Walking'],['pedal','Pedal point']],d:'Low: two-feel half notes. Middle: walking quarters. High: chromatic approaches and skip notes. Bossa and funk drums switch it to their own patterns.'},
 d:{n:'Drums',sty:[['swing','Swing ride'],['brush','Brushes'],['bossa','Bossa nova'],['funk','Straight funk']],d:'Low: light time. High: snare comping, kick bombs, fills into rising chords and crashes on the peaks. Bossa and funk play straight eighths.'},
 m:{n:'Melody',snd:[['vibes','Vibes'],['trumpet','Muted trumpet'],['sax','Tenor sax'],['flute','Flute']],sty:[['0','Middle register'],['-12','Low register'],['12','High register']],d:'Tension sets how busy the line is, how far outside it reaches and which famous licks fit.'},
 x:{n:'Strings',snd:[['ens','Ensemble'],['pad','Warm pad']],sty:[['0','Middle register'],['12','High register'],['-12','Low register']],d:'Low: soft sustained chord tones. High: slow swells and clustered tension notes. Off until you turn it on.'}};
const IK=['p','b','d','m','x'];
const defInst=()=>({p:{on:1,vol:.9,snd:'rhodes',sty:'rootless',follow:1,tens:[]},b:{on:1,vol:1,snd:'upright',sty:'auto',follow:1,tens:[]},d:{on:1,vol:.7,sty:'swing',follow:1,tens:[]},m:{on:1,vol:.75,snd:'vibes',sty:'0',follow:1,tens:[]},x:{on:0,vol:.55,snd:'ens',sty:'0',follow:1,tens:[]}});
const TI=(k,i)=>{const I=S.inst[k];return I.follow?(S.tens[i]??0):(I.tens[i]??S.tens[i]??0)};
const effSwing=()=>['bossa','funk'].includes(S.inst.d.sty)?.5:S.swing;
const S={engine:'geo',pins:{},lick:.6,key:0,mode:'ion',bars:8,per:1,tempo:132,swing:.64,dens:.55,crea:.4,seed:7,tens:[],loop:false,L:32,mood:'none',mpull:.5,
 mod:{on:false,move:'up3',where:'peaks',home:true,man:new Set()},inst:defInst()};
let chords=[],keys=[],events=[],cps=new Set(),cur=-1,sel=0;
const N=()=>S.bars*S.per,same=(a,b)=>a.pc===b.pc&&a.mode===b.mode,KN=k=>NN[k.pc]+MODES[k.mode][1];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),sg=x=>(x>0?'+':x<0?'−':'')+Math.abs(x).toFixed(1);
const refs=a=>a.map(n=>`<a class="ref" href="#src-${n}">${n}</a>`).join('');
const evb=e=>`<span class="ev ${e}">${EV[e]}</span>`;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(a,R)=>a[Math.floor(R()*a.length)];

/* ---------- key changes ---------- */
function changePts(n){const s=new Set(),m=S.mod,T=S.tens;if(!m.on)return s;
 for(let i=1;i<n;i++){
  if(m.where==='peaks'){const p=T[i-1];if(p>=4&&p>=(T[i-2]??0)&&T[i]<p)s.add(i)}
  else if(m.where==='man'){if(m.man.has(i))s.add(i)}
  else if(i%(+m.where*S.per)===0)s.add(i)}
 return s}
function mv(k,id,R){if(id==='rand')id=pick(Object.keys(MOVES).filter(x=>x!=='rand'),R);
 const d=MOVES[id][1],b=MODES[k.mode][2];
 if(d!==null)return{pc:(k.pc+d)%12,mode:k.mode};
 if(id==='rel')return b==='maj'?{pc:(k.pc+9)%12,mode:'aeo'}:{pc:(k.pc+3)%12,mode:'ion'};
 return{pc:k.pc,mode:b==='maj'?'aeo':'ion'}}
function keysFor(n,R){cps=changePts(n);let k={pc:S.key,mode:S.mode};const o=[];
 for(let i=0;i<n;i++){if(cps.has(i))k=mv(k,S.mod.move,R);o.push(k)}
 if(S.mod.on&&S.mod.home&&n>S.per){const h=n-S.per,st={pc:S.key,mode:S.mode};
  if(o.slice(h-1).some(x=>!same(x,st))){for(let i=h;i<n;i++)o[i]=st;for(const c of [...cps])if(c>h)cps.delete(c);if(!same(o[h-1],st))cps.add(h);else cps.delete(h)}}
 return o}
function pivot(k){const r=MODES[k.mode][2]==='maj'?[[2,'m7',2,'ii'],[7,'sus',2,'V'],[7,'d9',3,'V'],[7,'b9',4,'V'],[7,'alt',5,'V']]:[[2,'hd',2,'iiø'],[7,'b9',3,'V'],[7,'b913',4,'V'],[7,'alt',5,'V']];
 return r.map(c=>({off:c[0],q:c[1],lv:c[2],rn:c[3]+' of '+KN(k),k,piv:1}))}

/* ---------- harmony ---------- */
function genCore(){const n=N(),R=rng(S.seed);keys=keysFor(n,R);chords=[];let p=null;const T=MOODS[S.mood];
 for(let i=0;i<n;i++){const t=S.tens[i],k=keys[i],nk=keys[i+1];
  const pin=S.pins[i];if(pin){const q=nearestQ(pin.iv),A=geoArea(pin.iv);p={root:pin.root,q,rn:'pinned',k,iv:pin.iv,ex:pin.iv.filter(x=>!Q[q].ct.includes(x)),A,gl:geoLevel(A),suf:chordSuffix(pin.iv),pin:1,t};p.sym=NN[p.root]+p.suf;p.vi=voicingIv(pin.iv);chords.push(p);continue}
  const base=(nk&&!same(nk,k)&&t>=2)?pivot(nk):poolFor(k.mode).map(c=>({off:c[0],q:c[1],lv:c[2],rn:c[3],k}));
  const cs=S.engine==='geo'?base.flatMap(c=>variants(c.q).map(v=>({...c,...v,lv:v.gl}))):base;
  let best=null,bs=1e9;
  for(const c of cs){const root=(c.k.pc+c.off)%12;let s=Math.abs(c.lv-t)*6+R()*7*S.crea+(c.ex?c.ex.length*.35:0);
   if(p){const iv=(root-p.root+12)%12;if(Q[p.q].d)s+=iv===5?-5:iv===11?-3:3;else{if(iv===5)s-=2;if(iv===0)s+=p.q===c.q?9:2}}
   const nt=S.tens[i+1];if(Q[c.q].d&&nt!==undefined&&nt<t-1)s-=2;
   if((i===n-1||i===0)&&t<=1&&c.off===0&&!c.piv)s-=3;
   if(T){const m=QM[c.q];s+=S.mpull*6*Math.hypot(m[1]-T[1],m[2]-T[2])}
   if(s<bs){bs=s;best={...c,root}}}
  best.t=t;if(S.engine==='geo'){best.sym=NN[best.root]+best.suf;best.vi=voicingIv(best.iv)}else{best.iv=uniq([...Q[best.q].ct,...Q[best.q].v]).sort((a,b)=>a-b);best.ex=[];best.A=geoArea(best.iv);best.gl=geoLevel(best.A);best.sym=NN[best.root]+Q[best.q].s}chords.push(best);p=best}
 if(sel>=n)sel=0;build()}
function gen(){genCore();render();if(playing&&prog&&prog.mode==='take'){prog.segs[0]=takeSeg();resync()}sheetSoon()}
function voice(c,pv){const pcs=(c.vi||Q[c.q].v).map(x=>(c.root+x)%12);let best=null,bs=1e9;
 for(let r=0;r<pcs.length;r++)for(let base=50;base<=61;base++){if(base%12!==pcs[r])continue;const nt=[base];
  for(let j=1;j<pcs.length;j++){let m=nt[j-1]+1;while(m%12!==pcs[(r+j)%pcs.length])m++;nt.push(m)}
  if(nt[nt.length-1]>79)continue;
  const s=pv?nt.reduce((a,m)=>a+Math.min(...pv.map(x=>Math.abs(m-x))),0)+pv.reduce((a,x)=>a+Math.min(...nt.map(m=>Math.abs(m-x))),0)*.5:Math.abs(nt[0]+nt[nt.length-1]-122);
  if(s<bs){bs=s;best=nt}}
 return best||pcs.map(x=>60+x)}
function melNote(c,t,prev,R,reg){const Q0=Q[c.q],q={ct:Q0.ct,col:uniq([...Q0.col,...(c.ex||[])]),out:Q0.out};
 if(t===5&&R()<.3)return cl(prev+(R()<.5?1:-1),62+reg,88+reg);
 let p=t===0?[0,q.ct[1],q.ct[2]]:t===1?[...q.ct,q.col[0]]:t===2?[...q.ct,...q.col]:t===3?[...q.col,...q.col,q.ct[1],q.ct[3]??q.ct[2]]:t===4?[...q.col,...q.out,q.ct[1]]:[...q.out,...q.col];
 const set=new Set(p.filter(x=>x!==undefined).map(x=>(c.root+x)%12)),cand=[];
 for(let m=65+reg;m<=86+reg;m++)if(set.has(m%12)){const d=Math.abs(m-prev);let w=d===0?.3:1/(1+((d-2)**2)/3);if(d>9)w*=.1;cand.push([m,w])}
 let s=cand.reduce((a,x)=>a+x[1],0)*R();for(const [m,w] of cand){s-=w;if(s<=0)return m}return cand[0][0]}
const upTo=(m,pc)=>{let x=m+1;while(((x%12)+12)%12!==pc)x++;return x};
function build(){const R=rng(S.seed*7+3),bpc=4/S.per,n=chords.length,L=n*bpc,ev=[],I=S.inst,reg=+I.m.sty;let pv=null,bs=43,mel=74+reg,busy=-1e9,lastL=null;
 const near=(pc,ref,lo,hi)=>{let b=null;for(let m=lo;m<=hi;m++)if(m%12===pc&&(b===null||Math.abs(m-ref)<Math.abs(b-ref)))b=m;return b};
 const push=e=>{if(I[e.x==='dr'?'d':e.x].on)ev.push(e)};
 chords.forEach((c,i)=>{const b0=i*bpc,q=Q[c.q],nx=chords[(i+1)%n],tp=TI('p',i),tb=TI('b',i),tm=TI('m',i),tx=TI('x',i);
  c.v=voice(c,pv);pv=c.v;c.bass=near(c.root,43,36,47);
  /* piano */
  let vo=c.v.slice();
  if(I.p.sty==='shells')vo=[q.ct[1],q.ct[3]??q.ct[2]].map(x=>near((c.root+x)%12,c.v[0]+3,50,67));
  else if(I.p.sty==='big')vo=vo.concat(vo[0]+12);
  if(tp>=4){const ext=q.out[0]??q.col[0];if(ext!==undefined)vo=vo.concat(upTo(Math.max(...vo),(c.root+ext)%12))}
  const hit=(b,d,v)=>vo.forEach(m=>push({b,d,x:'p',m,v,s:I.p.snd,nd:d>=bpc*.9?bpc:d>.9?2:d>.5?1:.5}));
  if(tp===0)hit(b0,bpc*.95,.42);
  else if(tp===1){hit(b0,bpc*.6,.5);if(bpc===4&&R()<.35)hit(b0+2.5,.6,.4)}
  else if(tp<=3){hit((i>0&&R()<.2+tp*.06)?b0-.5:b0,bpc*.45+.3,.55+tp*.05);if(bpc===4&&R()<.55)hit(b0+pick([1.5,2.5,2],R),.35,.4+tp*.04)}
  else if(tp===4){hit(i>0&&R()<.5?b0-.5:b0,.45,.7);if(bpc===4){hit(b0+1.5,.3,.55);hit(b0+2.5,.3,.6)}}
  else{hit(i>0&&R()<.6?b0-.5:b0,.35,.8);for(let k=1.5;k<bpc;k+=1)hit(b0+k,.25,.6+R()*.15)}
  /* bass */
  const ds=I.d.sty,bst=I.b.sty==='auto'?(ds==='bossa'?'bossa':ds==='funk'?'funk':tb<=1?'two':'walk'):I.b.sty;
  const bn=(b,m,d,v)=>push({b,d,x:'b',m,v,s:I.b.snd,nd:d>1.6?2:d>1.2?1.5:d>.7?1:.5});
  const r0=near(c.root,bs,36,50),f5=near((c.root+7)%12,r0,36,52),nr=near(nx.root,r0,36,50),ap=R()<.65?(nr>r0?nr-1:nr+1):near((nx.root+7)%12,r0,36,52);
  if(bst==='two'){bn(b0,r0,1.9,.8);if(bpc===4)bn(b0+2,tb>=1?ap:f5,1.9,.75);bs=r0}
  else if(bst==='pedal'){const pr=near(keys[i].pc,40,36,47);for(let j=0;j<bpc;j+=(tb<=1?2:1))bn(b0+j,pr,tb<=1?1.9:.9,.8);bs=pr}
  else if(bst==='bossa'){[[0,r0,1.4],[1.5,f5,.4],[2,f5,1.4],[3.5,r0,.4]].filter(x=>x[0]<bpc).forEach(x=>bn(b0+x[0],x[1],x[2],.8));bs=r0}
  else if(bst==='funk'){[[0,r0,.4],[1.5,r0,.3],[2,r0+12,.3],[2.5,f5,.3],[3.5,ap,.3]].filter(x=>x[0]<bpc).forEach(x=>bn(b0+x[0],x[1],x[2],.85));if(tb>=4&&bpc===4)bn(b0+.75,r0+12,.2,.5);bs=r0}
  else for(let j=0;j<bpc;j++){let m;
   if(j===0)m=near(c.root,bs,36,50);
   else if(j===bpc-1){const n2=near(nx.root,bs,36,50);m=R()<.65?(n2>bs?n2-1:n2+1):near((nx.root+7)%12,bs,36,52)}
   else{const o=q.ct.slice(1).map(x=>near((c.root+x)%12,bs,36,52)).filter(x=>x!==bs);m=o.length?pick(o,R):bs}
   bn(b0+j,m,.9,.8);if(tb>=4&&j<bpc-1&&R()<(tb-3)*.3)bn(b0+j+.5,m,.2,.45);bs=m}
  /* melody */
  c.lick=null;const dm=S.dens*(.55+tm*.13);
  if(I.m.on&&R()<S.lick){const lk=pickLick(c,tm,R,lastL,i,n,bpc);if(lk){let ns=lkN(lk,c.q);const st=b0-(lk.pk||0)*.5;
   if(lkLen(ns)-(lk.pk||0)>bpc*2+1e-6&&!(lk.span&&i<n-1)){const o=[];let a=0;for(const x of ns){if(a+x[1]>bpc*2+(lk.pk||0)+1e-6)break;o.push(x);a+=x[1]}ns=o}
   if(st>=busy-1e-6){let base=null,bd=1e9;for(let o=4;o<=7;o++){const b=12*o+c.root,ms=ns.map(x=>b+x[0]);if(Math.min(...ms)<60+reg||Math.max(...ms)>90+reg)continue;const d=Math.abs(ms[0]-mel);if(d<bd){bd=d;base=b}}
    if(base!==null){for(let j=ev.length-1;j>=0;j--)if(ev[j].x==='m'&&ev[j].b>=st-1e-6)ev.splice(j,1);
     let p=st;ns.forEach(([iv,du])=>{push({b:p,d:du*.5*.92,nd:du*.5,x:'m',m:base+iv,v:.62+tm*.05,s:I.m.snd});p+=du*.5});
     busy=p+.5;mel=base+ns[ns.length-1][0];c.lick=lk;c.lkn=ns;lastL=lk.id}}}}
  let e=Math.max(0,Math.ceil((busy-b0)*2-1e-6));while(e<bpc*2){const pos=b0+e*.5,bar=Math.floor(pos/4);
   if((bar%2===1&&pos%4>=3)||R()>dm){e++;continue}
   const d=Math.min(pick(tm<=1?[2,3,4,1]:tm>=4?[1,1,1,2]:[1,1,2,3],R),bpc*2-e),m=melNote(c,tm,mel,R,reg);
   push({b:pos,d:d*.5*.92,nd:d*.5,x:'m',m,v:.55+tm*.06,s:I.m.snd});mel=m;e+=d}
  /* strings */
  if(I.x.on){let xs=c.v.map(m=>m+12+(+I.x.sty));
   if(tx>=3&&q.col[0]!==undefined)xs.push(upTo(Math.max(...xs),(c.root+q.col[0])%12));
   if(tx>=5&&q.out.length)xs.push(upTo(xs[1],(c.root+q.out[0])%12));
   xs.forEach(m=>push({b:b0,d:bpc,x:'x',m,v:.45+tx*.11,t:tx,s:I.x.snd}))}
 });
 /* drums */
 const dr=(b,k,v)=>push({b,x:'dr',k,v});
 for(let b=0;b<L;b++){const si=Math.floor(b/bpc),td=TI('d',si),bi=b%4,sty=I.d.sty,g=.55+td*.09;
  if(sty==='swing'){dr(b,'r',(bi%2?.85:.6)*g);if(bi%2){dr(b+.5,'r',.45*g);dr(b,'h',.7)}if(td>0)dr(b,'k',.14+td*.03);if(R()<td*.07)dr(b+.5,'s',.3+R()*.3)}
  else if(sty==='brush'){dr(b,'w',(bi%2?.8:.55)*g);dr(b+.5,'w',.35*g);if(bi%2)dr(b,'h',.45);if(td>=3&&R()<.25)dr(b+.5,'s',.2)}
  else if(sty==='bossa'){dr(b,'h',.45*g);dr(b+.5,'h',.3*g);const bb=b%8;[0,1.5,3,5,6.5].forEach(p=>{if(p>=bb&&p<bb+1)dr(b+p-bb,'rim',.55*g)});[0,1.5,2,3.5].forEach(p=>{if(p>=bi&&p<bi+1)dr(b+p-bi,'k',.3+td*.04)})}
  else{dr(b,'h',.5*g);dr(b+.5,'h',.35*g);if(td>=4){dr(b+.25,'h',.2);dr(b+.75,'h',.2)}if(bi%2)dr(b,'s',.75*g);if(bi===0)dr(b,'k',.7);if(bi===1&&td>=3)dr(b+.5,'k',.5);if(bi===2)dr(b+.5,'k',.6);if(td>=3&&R()<.4)dr(b+.75,'s',.18)}
  if(b%bpc===0&&td===5){if(si===0||TI('d',si-1)<5)dr(b,'c',.8);if(R()<.5&&sty!=='bossa'){dr(b,'s',.85);dr(b,'k',.75)}}
  if(b%bpc===bpc-1&&si<n-1&&td>=1&&TI('d',si+1)>=td+2)[0,1/3,2/3].forEach((o,k)=>dr(b+o,'s',.35+k*.2))}
 ev.forEach(e=>{if(e.b<0)e.b+=L});ev.sort((a,b)=>a.b-b.b);events=ev;S.L=L}

/* ---------- mood analysis ---------- */
function motion(i){const n=chords.length,c=chords[i],p=chords[(i-1+n)%n],iv=(c.root-p.root+12)%12;
 if(i>0&&!same(keys[i],keys[i-1]))return'key';
 if(Q[p.q].d)return iv===5?'res':iv===11?'tts':Q[c.q].d?'chn':'dec';
 return iv===7&&c.t<=1?'pla':iv===5?'fif':iv===0?'col':[1,2,10,11].includes(iv)?'stp':'lep'}
function takeMood(){let v=0,a=0;const n=chords.length;
 chords.forEach((c,i)=>{const m=QM[c.q],mo=MOT[motion(i)];v+=m[1]+mo[4];a+=m[2]+mo[5]});
 const M=MODES[S.mode];v=cl(.6*v/n+.4*M[7],-2,2);a=cl(.7*a/n+.3*M[8]+(S.tempo-120)/100,-2,2);
 let nm='',bd=1e9;for(const m of Object.values(MOODS)){const d=Math.hypot(m[1]-v,m[2]-a);if(d<bd){bd=d;nm=m[0]}}
 return{v,a,nm}}

/* ---------- state snapshots ---------- */
const clone=o=>JSON.parse(JSON.stringify(o));
function snap(){return{key:S.key,mode:S.mode,bars:S.bars,per:S.per,tempo:S.tempo,swing:S.swing,dens:S.dens,crea:S.crea,lick:S.lick,mood:S.mood,mpull:S.mpull,seed:S.seed,tens:S.tens.slice(),loop:S.loop,
 mod:{on:S.mod.on,move:S.mod.move,where:S.mod.where,home:S.mod.home,man:[...S.mod.man]},inst:clone(S.inst),engine:S.engine,pins:clone(S.pins)}}
function apply(o){o=o&&typeof o==='object'?o:{};const num=(v,a,b,d)=>typeof v==='number'&&isFinite(v)?cl(v,a,b):d;
 S.key=num(o.key,0,11,0)|0;S.mode=MODES[o.mode]?o.mode:'ion';S.bars=[4,8,12,16].includes(o.bars)?o.bars:8;S.per=o.per===2?2:1;
 S.tempo=num(o.tempo,60,240,132);S.swing=num(o.swing,.5,.75,.64);S.dens=num(o.dens,.1,.95,.55);S.crea=num(o.crea,0,1,.4);S.lick=num(o.lick,0,1,.6);
 S.mood=(MOODS[o.mood]||o.mood==='none')?o.mood:'none';S.mpull=num(o.mpull,0,1,.5);S.seed=num(o.seed,-2e9,2e9,7)|0;S.loop=!!o.loop;S.engine=o.engine==='label'?'label':'geo';
 S.pins={};if(o.pins&&typeof o.pins==='object')Object.entries(o.pins).forEach(([i,v])=>{const k=+i;if(Number.isInteger(k)&&k>=0&&k<S.bars*S.per&&v&&Number.isInteger(v.root)&&v.root>=0&&v.root<12&&Array.isArray(v.iv)){const iv=uniq(v.iv.filter(Number.isInteger));if(iv.includes(0)&&iv.length>=3&&iv.length<=7)S.pins[k]={root:v.root,iv:iv.sort((a,b)=>a-b)}}});
 const n=S.bars*S.per,lane=a=>Array.from({length:n},(_,i)=>Array.isArray(a)?num(a[i],0,5,0)|0:0);S.tens=lane(o.tens);
 const m=o.mod||{};S.mod={on:!!m.on,move:MOVES[m.move]?m.move:'up3',where:['peaks','2','4','man'].includes(m.where)?m.where:'peaks',home:m.home!==false,man:new Set((Array.isArray(m.man)?m.man:[]).filter(x=>Number.isInteger(x)&&x>0&&x<n))};
 const d=defInst();IK.forEach(k=>{const s=(o.inst||{})[k]||{},D=d[k];if(s.on!==undefined)D.on=s.on?1:0;D.vol=num(s.vol,0,1,D.vol);
  if(INS[k].snd&&INS[k].snd.some(x=>x[0]===s.snd))D.snd=s.snd;if(INS[k].sty.some(x=>x[0]===s.sty))D.sty=s.sty;
  D.follow=Array.isArray(s.tens)&&s.follow===0?0:1;D.tens=lane(s.tens)});S.inst=d}
function withState(st,fn){const keep={st:snap(),chords,keys,cps,events,sel,L:S.L};apply(st);
 try{return fn()}finally{apply(keep.st);chords=keep.chords;keys=keep.keys;cps=keep.cps;events=keep.events;sel=keep.sel;S.L=keep.L}}
const segOf=name=>({events,L:S.L,tempo:S.tempo,swing:effSwing(),inst:clone(S.inst),chords,keys,name});
const takeSeg=()=>segOf('Editor');
function compileBlock(b,add){return withState(b.st,()=>{S.seed=(S.seed+add)|0;genCore();return segOf(b.name)})}

/* ---------- audio ---------- */
let G=null,playing=false,prog=null,si=0,idx=0,segStart=0,marks=[],tm,raf,songEnd=null,songCur=null,rec=null,recChunks=[];
const mf=m=>440*2**((m-69)/12),spbOf=sg=>60/sg.tempo;
function makeGraph(c){const g={c};const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;comp.connect(c.destination);
 try{g.rdest=c.createMediaStreamDestination();comp.connect(g.rdest)}catch(e){g.rdest=null}
 const mst=c.createGain();mst.gain.value=.8;mst.connect(comp);
 const len=c.sampleRate*2.2|0,ir=c.createBuffer(2,len,c.sampleRate);
 for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 const cv=c.createConvolver();cv.buffer=ir;const wet=c.createGain();wet.gain.value=.2;wet.connect(cv);cv.connect(mst);
 g.noise=c.createBuffer(1,c.sampleRate,c.sampleRate);const nd=g.noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 g.bus={};for(const [k,w] of [['p',1],['b',.25],['d',.45],['m',1],['x',1.3]]){const gn=c.createGain();gn.gain.value=0;gn.connect(mst);const s=c.createGain();s.gain.value=w;gn.connect(s);s.connect(wet);g.bus[k]=gn}
 g.mt=c.createGain();g.mt.gain.value=.85;g.mt.connect(g.bus.m);const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=5.2;lg.gain.value=.15;lfo.connect(lg);lg.connect(g.mt.gain);lfo.start();
 return g}
function initA(){if(G)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;G=makeGraph(new AC());applyMix(S.inst,0);return true}
function applyMix(inst,t){if(!G)return;IK.forEach(k=>G.bus[k].gain.setTargetAtTime(inst[k].on?inst[k].vol:0,Math.max(t,G.c.currentTime),.02))}
const osc=(type,f,t)=>{const o=G.c.createOscillator();o.type=type;o.frequency.value=f;o.start(t);return o},gn=v=>{const g=G.c.createGain();g.gain.value=v;return g};
function env(g,t,a,pk,sus,dec,end,rel){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.setTargetAtTime(sus,t+a,dec);g.gain.setTargetAtTime(0,end,rel)}
function piano(s,m,t,d,v){const c=G.c,f=mf(m),g=gn(0);g.connect(G.bus.p);let os=[];
 if(s==='organ'){[[1,.5],[2,.3],[3,.18],[4,.08]].forEach(([h,a])=>{const o=osc('sine',f*h,t),a2=gn(a);o.connect(a2);a2.connect(g);os.push(o)});env(g,t,.01,.07*v,.07*v,1,t+d,.04)}
 else if(s==='grand'){const o=osc('triangle',f,t),o2=osc('sine',f*2.003,t),a2=gn(.35);o.connect(g);o2.connect(a2);a2.connect(g);os=[o,o2];env(g,t,.003,.16*v,.0001,.5+60/m*.4,t+d,.15)}
 else{const o=osc('sine',f,t),mo=osc('sine',f,t),mg=gn(0);mg.gain.setValueAtTime(f*2*v,t);mg.gain.setTargetAtTime(f*.2,t,.25);mo.connect(mg);mg.connect(o.frequency);o.connect(g);os=[o,mo];env(g,t,.006,.14*v,.07*v,.35,t+d,.12)}
 os.forEach(o=>o.stop(t+d+1))}
function bass(s,m,t,d,v){const f=mf(m),g=gn(0),lp=G.c.createBiquadFilter();lp.connect(g);g.connect(G.bus.b);let os;
 if(s==='electric'){os=[osc('sawtooth',f,t)];lp.frequency.value=700;env(g,t,.005,.32*v,.2*v,.4,t+d,.05)}
 else if(s==='synth'){os=[osc('square',f,t)];lp.frequency.setValueAtTime(2200,t);lp.frequency.setTargetAtTime(300,t,.09);lp.Q.value=6;env(g,t,.004,.22*v,.12*v,.2,t+d,.04)}
 else{os=[osc('triangle',f,t),osc('sine',f,t)];lp.frequency.setValueAtTime(1100,t);lp.frequency.setTargetAtTime(380,t,.08);env(g,t,.008,.5*v,.22*v,.15,t+d,.05)}
 os.forEach(o=>{o.connect(lp);o.stop(t+d+.6)})}
function lead(s,m,t,d,v){const c=G.c,f=mf(m);
 if(s==='vibes'){const o=osc('sine',f,t),o2=osc('sine',f*4,t),g=gn(0),g2=gn(0);g2.gain.setValueAtTime(.05*v,t);g2.gain.setTargetAtTime(0,t,.05);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2*v,t+.004);g.gain.setTargetAtTime(0,t+.004,.6);g.gain.setTargetAtTime(0,t+d,.08);
  o.connect(g);o2.connect(g2);g.connect(G.mt);g2.connect(G.mt);o.stop(t+d+1);o2.stop(t+d+1);return}
 const g=gn(0),fl=c.createBiquadFilter();fl.connect(g);g.connect(G.bus.m);const os=[];
 const vib=(o,dp)=>{const l=osc('sine',5.2,t),lg=gn(0);lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*dp,t+.25);l.connect(lg);lg.connect(o.frequency);os.push(l)};
 if(s==='trumpet'){const o=osc('sawtooth',f,t);o.connect(fl);os.push(o);fl.type='bandpass';fl.frequency.value=1500;fl.Q.value=2.5;env(g,t,.03,.22*v,.16*v,.2,t+d,.06)}
 else if(s==='sax'){const o=osc('sawtooth',f,t),o2=osc('square',f*.999,t),a=gn(.4);o.connect(fl);o2.connect(a);a.connect(fl);os.push(o,o2);vib(o,.006);fl.frequency.value=1700;fl.Q.value=1.4;env(g,t,.04,.14*v,.11*v,.25,t+d,.08)}
 else{const o=osc('sine',f,t),o2=osc('triangle',f*2,t),a=gn(.12);o.connect(fl);o2.connect(a);a.connect(fl);os.push(o,o2);vib(o,.004);fl.frequency.value=4000;
  const nz=c.createBufferSource(),nb=c.createBiquadFilter(),ng=gn(0);nz.buffer=G.noise;nb.type='bandpass';nb.frequency.value=f*2;nb.Q.value=3;ng.gain.setValueAtTime(.05*v,t);ng.gain.setTargetAtTime(.01*v,t,.08);ng.gain.setTargetAtTime(0,t+d,.05);nz.connect(nb);nb.connect(ng);ng.connect(G.bus.m);nz.start(t,Math.random()*.5);nz.stop(t+d+.4);
  env(g,t,.06,.2*v,.16*v,.3,t+d,.08)}
 os.forEach(o=>o.stop(t+d+.6))}
function strings(s,m,t,d,v,tx){const f=mf(m),g=gn(0),lp=G.c.createBiquadFilter();lp.frequency.value=(s==='pad'?500:800)+tx*420;lp.connect(g);g.connect(G.bus.x);
 const os=[-7,0,7].map(c=>{const o=osc(s==='pad'?'triangle':'sawtooth',f,t);o.detune.value=c;o.connect(lp);return o});
 const a=cl(1.3-tx*.2,.15,1.3),pk=.035*v;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(tx>=4?pk*.55:pk,t+a);if(tx>=4)g.gain.linearRampToValueAtTime(pk*1.3,t+d);g.gain.setTargetAtTime(0,t+d,.45);
 os.forEach(o=>o.stop(t+d+2.5))}
function nz(t,type,fq,q,pk,dec){const s=G.c.createBufferSource(),f=G.c.createBiquadFilter(),g=gn(0);s.buffer=G.noise;f.type=type;f.frequency.value=fq;f.Q.value=q;
 g.gain.setValueAtTime(pk,t);g.gain.setTargetAtTime(0,t+.002,dec);s.connect(f);f.connect(g);g.connect(G.bus.d);s.start(t,Math.random()*.5);s.stop(t+dec*8)}
function kick(t,v){const o=osc('sine',95,t),g=gn(0);o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);
 g.gain.setValueAtTime(.55*v,t);g.gain.setTargetAtTime(0,t+.002,.07);o.connect(g);g.connect(G.bus.d);o.stop(t+.6)}
function drum(k,t,v){switch(k){case'r':nz(t,'highpass',6500,.7,.06*v,.12);nz(t,'bandpass',5200,8,.12*v,.3);break;case'h':nz(t,'highpass',9000,.7,.06*v,.014);break;
 case's':nz(t,'bandpass',1800,.8,.16*v,.05);break;case'k':kick(t,v);break;case'w':nz(t,'bandpass',2800,.5,.07*v,.16);break;
 case'rim':nz(t,'bandpass',2600,5,.4*v,.018);break;case'c':nz(t,'highpass',4000,.5,.14*v,.6)}}
function play(e,t,sg){const d=(e.d||0)*spbOf(sg);
 switch(e.x){case'p':piano(e.s,e.m,t,d,e.v);break;case'b':bass(e.s,e.m,t,d,e.v);break;case'm':lead(e.s,e.m,t,d,e.v);break;case'x':strings(e.s,e.m,t,d,e.v,e.t);break;case'dr':drum(e.k,t,e.v)}}
function tOfS(b,sg){const f=b-Math.floor(b);return(Math.floor(b)+(Math.abs(f-.5)<.01?sg.swing:f))*spbOf(sg)}
function startProg(p){if(!initA()){$('#now span').textContent='This browser cannot play Web Audio';return false}G.c.resume();stopAll(true);
 prog=p;si=0;idx=0;segStart=G.c.currentTime+.1;marks=[{t:segStart,si:0}];songEnd=null;songCur=null;applyMix(p.segs[0].inst,segStart);
 playing=true;tm=setInterval(tick,25);anim();playUI();return true}
function tick(){const now=G.c.currentTime,ah=now+.15;
 for(let guard=0;guard<6000;guard++){let sg=prog.segs[si];
  if(idx>=sg.events.length){const end=segStart+sg.L*spbOf(sg);
   if(si+1>=prog.segs.length){if(!prog.loop){if(songEnd===null)songEnd=end;return}
    if(prog.mode==='take'&&S.loop){S.seed=Math.random()*1e9|0;genCore();render();prog.segs[0]=takeSeg()}si=0}else si++;
   segStart=end;idx=0;marks.push({t:segStart,si});if(marks.length>64)marks.shift();applyMix(prog.segs[si].inst,segStart);continue}
  const e=sg.events[idx],at=segStart+tOfS(e.b,sg);if(at>ah)break;if(at>=now-.02)play(e,at,sg);idx++}}
function resync(){const sg=prog.segs[si],now=G.c.currentTime+.05;idx=sg.events.findIndex(e=>segStart+tOfS(e.b,sg)>now);if(idx<0)idx=sg.events.length}
function anim(){if(!playing)return;const now=G.c.currentTime;
 if(songEnd!==null&&now>songEnd+1.5){stopAll();return}
 let mk=marks[0];for(const x of marks)if(x.t<=now)mk=x;const sg=prog.segs[mk.si],pos=(now-mk.t)/spbOf(sg),i=Math.floor(pos/(sg.L/sg.chords.length));
 if(prog.mode==='take'){if(i!==cur&&i>=0&&i<chords.length){cur=i;sel=i;hl()}}
 else{const k=mk.si+':'+i;if(k!==songCur&&i>=0&&i<sg.chords.length){songCur=k;songShow(mk.si,i)}}
 raf=requestAnimationFrame(anim)}
function stopAll(quiet){if(!playing)return;playing=false;clearInterval(tm);cancelAnimationFrame(raf);const wasSong=prog&&prog.mode==='song';prog=null;cur=-1;songCur=null;
 if(G){const t=G.c.currentTime;IK.forEach(k=>{const b=G.bus[k].gain;b.cancelScheduledValues(t);b.setTargetAtTime(0,t,.08)});setTimeout(()=>{if(!playing)applyMix(S.inst,0)},400)}
 if(rec&&rec.state==='recording')setTimeout(()=>{if(rec&&rec.state==='recording')rec.stop()},quiet?0:900);
 if(!quiet){hl();songShow(-1)}playUI()}
function playUI(){$('#play').textContent=playing&&prog.mode==='take'?'■ Stop':'▶ Play';$('#splay').textContent=playing&&prog.mode==='song'?'■ Stop song':'▶ Play song';
 $('#srec').textContent=rec?'● Recording…':'● Record song';$('#aplay').textContent=playing&&prog.mode==='song'?'■ Song':'▶ Song'}
function preview(i){if(!initA())return;G.c.resume();if(!playing)applyMix(S.inst,0);const c=chords[i],t=G.c.currentTime+.03;c.v.forEach(m=>piano(S.inst.p.snd,m,t,1.3,.7));bass(S.inst.b.snd,c.bass,t,1.3,.8)}

/* ---------- drawing ---------- */
const svg=$('#ed'),msv=$('#mood');let laneK='h';
const laneVals=()=>laneK==='h'?S.tens:S.tens.map((_,i)=>TI(laneK,i));
function draw(){const W=svg.clientWidth,H=svg.clientHeight,n=S.tens.length;if(!W)return;const cw=W/n,u=(H-10)/6,vals=laneVals();let h='';
 for(let l=1;l<6;l++)h+=`<line x1="0" x2="${W}" y1="${H-l*u}" y2="${H-l*u}" class="gl"/>`;
 if(S.per>1)for(let i=S.per;i<n;i+=S.per)h+=`<line x1="${i*cw}" x2="${i*cw}" y1="0" y2="${H}" class="bl"/>`;
 cps.forEach(i=>h+=`<line x1="${i*cw}" x2="${i*cw}" y1="0" y2="${H}" class="cp"/>`);
 vals.forEach((t,i)=>{const bh=(t+1)*u-4;h+=`<rect x="${i*cw+4}" y="${H-bh}" width="${Math.max(2,cw-8)}" height="${bh}" rx="7" fill="${LV[t].c}" opacity="${cur<0||i===cur?1:.5}"/>`});
 const P=v=>v.map((t,i)=>[((i+.5)*cw).toFixed(1),(H-(t+1)*u-4).toFixed(1)]),pts=P(vals);
 if(laneK!=='h')h+=`<polyline points="${P(S.tens).map(p=>p.join(',')).join(' ')}" class="ghost"/>`;
 h+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" class="cv"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" class="dot"/>`).join('');
 if(laneK==='h')chords.forEach((c,i)=>{if(c.gl===undefined)return;const y=H-(cl(c.gl,-.5,5.5)+.5)*u-4,x=(i+.5)*cw;h+=`<path d="M${x-7} ${y}h14" class="meas"/>${c.pin?`<circle cx="${x}" cy="${y}" r="5" class="pinm"/>`:''}`});
 svg.innerHTML=h}
function drawMood(){const W=msv.clientWidth,H=msv.clientHeight;if(!W||!chords.length)return;const pd=30,sx=v=>W/2+v/2*(W/2-pd),sy=a=>H/2-a/2*(H/2-pd);
 let h=`<line x1="${pd}" x2="${W-pd}" y1="${H/2}" y2="${H/2}" class="ax"/><line x1="${W/2}" x2="${W/2}" y1="${pd}" y2="${H-pd}" class="ax"/>`;
 h+=`<text x="6" y="18" class="ql">Tense</text><text x="${W-6}" y="18" class="ql" text-anchor="end">Excited</text><text x="6" y="${H-8}" class="ql">Sad</text><text x="${W-6}" y="${H-8}" class="ql" text-anchor="end">Calm</text>`;
 h+=`<text x="${W/2+5}" y="${pd-6}" class="ql">arousal</text><text x="${W-pd}" y="${H/2-6}" class="ql" text-anchor="end">pleasant</text>`;
 const T=MOODS[S.mood];if(T){const x=sx(T[1]),y=sy(T[2]);h+=`<circle cx="${x}" cy="${y}" r="20" class="tg"/><text x="${cl(x,40,W-40)}" y="${y>50?y-26:y+38}" class="tl" text-anchor="middle">${T[0]}</text>`}
 const P=chords.map(c=>[sx(QM[c.q][1]),sy(QM[c.q][2])]);
 h+=`<polyline points="${P.map(p=>p.map(z=>z.toFixed(1)).join(',')).join(' ')}" class="jp"/>`;
 chords.forEach((c,i)=>{if(i!==sel)h+=`<circle cx="${P[i][0]}" cy="${P[i][1]}" r="6" fill="${LV[c.t].c}" opacity=".85"/>`});
 const s=chords[sel];if(s)h+=`<circle cx="${P[sel][0]}" cy="${P[sel][1]}" r="10" fill="${LV[s.t].c}" stroke="var(--ink)" stroke-width="2.5"/>`;
 const tk=takeMood(),ax=sx(tk.v),ay=sy(tk.a);
 h+=`<rect x="${ax-7}" y="${ay-7}" width="14" height="14" transform="rotate(45 ${ax} ${ay})" class="avg"/><text x="${cl(ax,44,W-44)}" y="${ay<H-40?ay+24:ay-14}" class="al" text-anchor="middle">This take</text>`;
 msv.innerHTML=h}
const spark=(a,w=120,h=28)=>{const n=a.length;if(!n)return'';const x=i=>(n===1?w/2:i*(w-4)/(n-1)+2).toFixed(1),y=t=>(h-3-t*(h-6)/5).toFixed(1);
 return`<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${a.map((t,i)=>x(i)+','+y(t)).join(' ')}"/>${a.map((t,i)=>`<circle cx="${x(i)}" cy="${y(t)}" r="2.2" fill="${LV[t].c}"/>`).join('')}</svg>`};
new ResizeObserver(draw).observe(svg);new ResizeObserver(drawMood).observe(msv);
let drag=false;
function setLane(i,l){if(laneK==='h'){S.tens[i]=l;return}const I=S.inst[laneK];if(I.follow){I.tens=S.tens.slice();I.follow=0}I.tens[i]=l}
function setT(e){const r=svg.getBoundingClientRect(),n=S.tens.length,i=cl(Math.floor((e.clientX-r.left)/r.width*n),0,n-1),
 l=cl(Math.floor((r.bottom-e.clientY)/(r.height/6)),0,5);if(laneVals()[i]!==l){setLane(i,l);draw()}}
svg.addEventListener('pointerdown',e=>{drag=true;svg.setPointerCapture(e.pointerId);setT(e)});
svg.addEventListener('pointermove',e=>{if(drag)setT(e)});
const end=()=>{if(drag){drag=false;gen();laneUI()}};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);

/* ---------- rendering ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hl(){document.querySelectorAll('.ch').forEach((b,i)=>{b.classList.toggle('on',i===cur);b.classList.toggle('sel',i===sel)});draw();drawMood();insp();if(gm==='sel')drawGeo();
 const c=chords[cur],nw=$('#now');
 if(c){nw.querySelector('b').textContent=c.sym;nw.querySelector('span').textContent=`${c.t} · ${LV[c.t].n} · ${QM[c.q][0]}${c.lick?' · ♪ '+c.lick.n:''} — key of ${KN(keys[cur])}`}
 else if(!playing){nw.querySelector('b').textContent='';nw.querySelector('span').textContent='Press play, or click any chord to hear it'}}
function insp(){const c=chords[sel];if(!c)return;const m=QM[c.q],sc=SC[m[6]],mi=motion(sel),mo=MOT[mi],k=keys[sel];
 const notes=sc[1].map(x=>NN[(c.root+x)%12]).join(' ');
 let mvtxt='';if(mi==='key'){const mm=MOVES[S.mod.move];mvtxt=` Into ${KN(k)}: <strong>${mm[3]}</strong> — ${mm[8]} ${evb(mm[6])}${refs(mm[7])}`}
 const band=IK.map(x=>`${INS[x].n} ${S.inst[x].on?TI(x,sel)+' '+LV[TI(x,sel)].n:'off'}`).join(' · ');
 $('#insp').innerHTML=`<p class="ih"><b>${c.sym}</b><span>${c.rn} in ${KN(k)} · harmony tension ${c.t} ${LV[c.t].n}</span></p><dl>
 <dt>Chord mood</dt><dd><strong>${m[0]}</strong> (valence ${sg(m[1])}, arousal ${sg(m[2])}) — ${m[5]} ${evb(m[3])}${refs(m[4])}</dd>
 <dt>Scale</dt><dd><strong>${sc[0]}</strong>: ${notes}. <strong>${sc[2]}</strong> — ${sc[5]} ${evb(sc[3])}${refs(sc[4])}</dd>
 <dt>Motion in</dt><dd><strong>${mo[0]}</strong>${sel===0?' (from the loop’s last chord)':''} — ${mo[1]} ${evb(mo[2])}${refs(mo[3])}${mvtxt}</dd>
 <dt>Lick</dt><dd>${c.lick?`<strong>${c.lick.n}</strong> — ${c.lick.who}. Notes: ${c.lkn.map(x=>NN[((c.root+x[0])%12+12)%12]).join(' ')}. ${c.lick.why} Feel: ${c.lick.feel}.${refs(c.lick.src)}`:`No famous lick starts here. The melody improvises from ${sc[0]}, or carries on a lick from the chord before.`}</dd>
 <dt>Geometry</dt><dd>Notes ${uniq(c.iv.map(x=>c.root+x)).map(x=>NN[x]).join(' ')} cover <strong>${Math.round(c.A*100)}%</strong> of the circle of fifths, which is tension ${geoLevel(c.A).toFixed(1)} (${LV[geoLv(c.A)].n}). The lane asked for ${c.t} (${LV[c.t].n}). Interval vector ⟨${icVec(c.iv).join(' ')}⟩.${refs([26,29])}</dd>
 <dt>Band tension</dt><dd>${band}</dd>
 <dt>Home mode</dt><dd><strong>${MODES[k.mode][0]}</strong>: ${MODES[k.mode][6]} — ${MODES[k.mode][11]} ${evb(MODES[k.mode][9])}${refs(MODES[k.mode][10])}</dd></dl>
 <p class="foot">Click any chord to inspect it. While playing, this follows the band.</p>`}
function render(){const n=chords.length;$('#lane').style.setProperty('--n',n);
 $('#bars').innerHTML=chords.map((c,i)=>`<span>${i%S.per===0?'Bar '+(i/S.per+1):''}</span>`).join('');
 $('#chs').innerHTML=chords.map((c,i)=>{const m=QM[c.q];return`<button class="ch${i===cur?' on':''}${i===sel?' sel':''}" data-i="${i}" aria-label="Chord ${i+1}: ${c.sym}, tension ${c.t} ${LV[c.t].n}, mood ${m[0]}"><small>${c.rn}</small><b>${c.sym}</b><i style="--c:${LV[c.t].c}">${c.t} · ${LV[c.t].n}</i><em>${m[0]}</em><span class="am" title="Area ${Math.round(c.A*100)}% of the circle"><span style="width:${Math.round(Math.min(1,c.A/.85)*100)}%;background:${LV[geoLv(c.A)].c}"></span></span><small>${c.pin?'Pinned · ':''}area ${Math.round(c.A*100)}%</small><small>${SC[m[6]][0]}</small>${c.lick?`<small class="lk">♪ ${c.lick.n}</small>`:''}</button>`}).join('');
 const man=S.mod.on&&S.mod.where==='man';$('#ks').classList.toggle('man',man);
 $('#ks').innerHTML=keys.map((k,i)=>{const ch=i===0||cps.has(i);return`<button class="k${ch&&i?' chg':''}" data-i="${i}" ${man&&i?`aria-pressed="${cps.has(i)}" aria-label="Key change before chord ${i+1}"`:'disabled'}>${ch?KN(k):''}</button>`}).join('');
 const pth=[KN(keys[0]),...[...cps].sort((a,b)=>a-b).map(i=>KN(keys[i]))],mm=MOVES[S.mod.move];
 $('#path').textContent=!S.mod.on?'Staying in one key':pth.length>1?pth.join(' → '):'No change points yet';
 $('#mx').innerHTML=!S.mod.on?'Turn key changes on, or press Discover to try one.':(pth.length>1?`<strong>${mm[0]}</strong> — ${mm[2]} Mood: <strong>${mm[3]}</strong>. ${mm[8]} ${evb(mm[6])}${refs(mm[7])}`:S.mod.where==='peaks'?'Peaks need a column at Bite or Burn followed by a lower one. Raise a column to 4 or 5.':'Click the key row under the chords to add changes.');
 const tk=takeMood();$('#msum').innerHTML=`This take reads as <b>${tk.nm}</b> · valence ${sg(tk.v)}, arousal ${sg(tk.a)}`;
 laneUI();instStatus();draw();drawMood();insp();legend();drawGeo()}
function laneUI(){document.querySelectorAll('[data-lane]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lane===laneK));
 const f=$('#follow'),hint=$('#kh');
 if(laneK==='h'){f.hidden=true;hint.textContent=S.mod.on&&S.mod.where==='man'?'Click the key row under a chord to start a new key there. Click again to remove it.':'Harmony lane: drag to set how tense each chord is. Pick an instrument tab to give that player its own tension.'}
 else{const I=S.inst[laneK];f.hidden=false;f.textContent=I.follow?'Following harmony':'Follow harmony again';f.disabled=!!I.follow;
  hint.textContent=`${INS[laneK].n} lane${I.on?'':' (instrument is off)'}: ${I.follow?'copying the harmony lane (dashed). Drag to give it its own shape.':'its own shape; the dashed line is the harmony lane.'}`}}
function legend(){const P=poolFor(S.mode),G=S.engine==='geo';
 const items=G?P.flatMap(c=>variants(c[1]).map(v=>({nm:NN[(S.key+c[0])%12]+v.suf,lv:geoLv(v.A),A:v.A,rn:c[3]}))):P.map(c=>({nm:NN[(S.key+c[0])%12]+Q[c[1]].s,lv:c[2],rn:c[3]+' · '+QM[c[1]][0]}));
 $('#lg').innerHTML=LV.map((l,i)=>{const its=items.filter(x=>x.lv===i);const seen=new Set(),sh=its.filter(x=>!seen.has(x.nm)&&seen.add(x.nm));const lim=sh.slice(0,G?10:99);
  return`<tr><td><span class="sw" style="--c:${l.c}"></span>${i} · ${l.n}${G?`<br><small>area ${Math.round(GB[i]*100)}–${Math.round(GB[i+1]*100)}%</small>`:''}</td><td>${FEEL[i]}</td><td>${lim.map(x=>`${x.nm} <small>${x.rn}${G?' · '+Math.round(x.A*100)+'%':''}</small>`).join(', ')}${sh.length>lim.length?` <small>and ${sh.length-lim.length} more</small>`:''}</td><td>${MEL[i]}</td></tr>`}).join('')}
function renderInst(){$('#inst').innerHTML=IK.map(k=>{const D=INS[k],I=S.inst[k],lab=k==='d'?'Style':k==='p'?'Voicing':k==='b'?'Style':'Register';
 return`<div class="ip" data-k="${k}"><div class="iph"><h3>${D.n}</h3><button class="btn sm" data-a="on" aria-pressed="${!!I.on}">${I.on?'On':'Off'}</button></div>
 <label class="f"><span class="lb">Volume <output>${Math.round(I.vol*100)}%</output></span><input type="range" min="0" max="100" value="${Math.round(I.vol*100)}" data-a="vol"></label>
 ${D.snd?`<label class="f">Sound<select data-a="snd">${D.snd.map(([v,t])=>`<option value="${v}"${v===I.snd?' selected':''}>${t}</option>`).join('')}</select></label>`:''}
 <label class="f">${lab}<select data-a="sty">${D.sty.map(([v,t])=>`<option value="${v}"${v===I.sty?' selected':''}>${t}</option>`).join('')}</select></label>
 <div class="ist"><span data-st></span><button class="btn sm" data-a="lane">Edit its tension</button></div>
 <p class="note">${D.d}</p></div>`}).join('');instStatus()}
function instStatus(){IK.forEach(k=>{const el=document.querySelector(`.ip[data-k="${k}"] [data-st]`);if(!el)return;const I=S.inst[k];
 el.innerHTML=`${spark(S.tens.map((_,i)=>TI(k,i)))}<small>${I.follow?'Follows harmony':'Own tension lane'}</small>`})}
function legendLicks(){$('#tl').innerHTML=LICKS.map(l=>{const k=Object.keys(l.f)[0],ns=l.f[k];return`<tr><td>${l.n}</td><td>${l.who}</td><td>${Object.keys(l.f).map(x=>FITN[x]).join(', ')}</td><td>Over C${Q[FITQ[k]].s}: ${ns.map(x=>NN[((x[0])%12+12)%12]).join(' ')}</td><td>${l.feel}</td><td>${l.why}${refs(l.src)}</td><td><button class="btn" data-lk="${l.id}" aria-label="Play ${l.n}">▶ Hear it</button></td></tr>`}).join('')}
function atlas(){
 $('#tq').innerHTML=Object.entries(QM).map(([k,m])=>`<tr><td>C${Q[k].s}</td><td>${m[0]}</td><td class="n">${sg(m[1])} / ${sg(m[2])}</td><td>${evb(m[3])}</td><td>${m[5]}${refs(m[4])}</td><td>${SC[m[6]][0]}</td></tr>`).join('');
 $('#ts').innerHTML=Object.values(SC).map(s=>`<tr><td>${s[0]}</td><td>${s[2]}</td><td>${evb(s[3])}</td><td>${s[5]}${refs(s[4])}</td></tr>`).join('');
 $('#tm').innerHTML=Object.values(MODES).map(m=>`<tr><td>${m[0]}</td><td>${m[6]}</td><td class="n">${sg(m[7])} / ${sg(m[8])}</td><td>${evb(m[9])}</td><td>${m[11]}${refs(m[10])}</td></tr>`).join('');
 $('#tr').innerHTML=Object.values(MOT).map(m=>`<tr><td>${m[0]}</td><td class="n">${sg(m[4])} / ${sg(m[5])}</td><td>${evb(m[2])}</td><td>${m[1]}${refs(m[3])}</td></tr>`).join('');
 $('#tk').innerHTML=Object.entries(MOVES).filter(([k])=>k!=='rand').map(([,m])=>`<tr><td>${m[0]}</td><td>${m[3]}</td><td class="n">${sg(m[4])} / ${sg(m[5])}</td><td>${evb(m[6])}</td><td>${m[8]}${refs(m[7])}</td></tr>`).join('');
 legendLicks();
 $('#srcs').innerHTML=Object.entries(SRC).map(([n,s])=>`<li id="src-${n}"><a href="${s[2]}">${s[0]}</a> — ${s[1]}${s[3]?' Also: '+s[3].map(x=>`<a href="${x[1]}">${x[0]}</a>`).join(', ')+'.':''}</li>`).join('')}
function syncUI(){$('#engine').value=S.engine;$('#key').value=S.key;$('#mode').value=S.mode;$('#bars').value=S.bars;$('#per').value=S.per;
 [['tempo',S.tempo],['swing',Math.round(S.swing*100)],['dens',Math.round(S.dens*100)],['crea',Math.round(S.crea*100)],['lick',Math.round(S.lick*100)],['mpull',Math.round(S.mpull*100)]].forEach(([id,v])=>{const el=$('#'+id);el.value=v;el.dispatchEvent(new Event('sync'))});
 $('#loop').checked=S.loop;document.querySelectorAll('[data-mo]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mo===S.mood));
 $('#home').checked=S.mod.home;modUI();renderInst()}

/* ---------- blocks, song, saving ---------- */
let LIB={blocks:[],song:{name:'My song',items:[],vary:true,loop:false}},loadedId=null,store='local',dref=null,DL=null,saving=false,dirty=false,pcache={};
function sanitizeLib(o){const L={blocks:[],song:{name:'My song',items:[],vary:true,loop:false}};if(!o||typeof o!=='object')return L;
 if(Array.isArray(o.blocks))o.blocks.slice(0,150).forEach(b=>{if(b&&typeof b.id==='string'&&/^[\w-]{1,40}$/.test(b.id)&&b.st&&typeof b.st==='object'&&!L.blocks.some(x=>x.id===b.id))L.blocks.push({id:b.id,name:String(b.name||'Block').slice(0,40),st:b.st,at:Number(b.at)||0})});
 const s=o.song&&typeof o.song==='object'?o.song:{};L.song.name=String(s.name||'My song').slice(0,60);L.song.vary=s.vary!==false;L.song.loop=!!s.loop;
 if(Array.isArray(s.items))s.items.slice(0,120).forEach(it=>{if(it&&L.blocks.some(b=>b.id===it.id))L.song.items.push({id:it.id,rep:cl(Number(it.rep)||1,1,8)|0})});return L}
const setStat=t=>{$('#lstat').textContent=t;const ts=$('#toast');ts.textContent=t;clearTimeout(setStat.h);setStat.h=setTimeout(()=>{ts.textContent=''},3500)};
async function persist(){try{localStorage.setItem('jtm-lib',JSON.stringify(LIB))}catch(e){}
 if(store!=='cloud'){setStat('Saved in this browser');return}dirty=true;if(saving)return;saving=true;setStat('Saving…');
 while(dirty){dirty=false;try{await dref.set(clone(LIB));setStat('Saved to your account')}
  catch(e){const c=e&&e.code;setStat(c==='quota_exceeded'?'Your library is full — delete some blocks, then save again':c==='invalid_argument'||c==='revoked'?'This view can’t save to your account; saved in this browser':'Couldn’t reach your account; saved in this browser');if(c==='invalid_argument'||c==='revoked')store='local';break}}
 saving=false}
const bById=id=>LIB.blocks.find(b=>b.id===id);
function preview4(b){const key=b.id+':'+(b.at||0);if(!pcache[key])pcache[key]=withState(b.st,()=>{genCore();return chords.slice(0,4).map(c=>c.sym).join(' ')});return pcache[key]}
function blockMeta(b){const st=b.st,md=MODES[st.mode]?MODES[st.mode][1]:'';return`${(st.bars|0)||8} bars · ${NN[st.key|0]||'C'}${md} · ${(st.tempo|0)||132} bpm`}
function nextName(){const used=new Set(LIB.blocks.map(b=>b.name));for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')if(!used.has(c))return c;return'Block '+(LIB.blocks.length+1)}
function renderLib(){const L=$('#lib');
 L.innerHTML=LIB.blocks.length?LIB.blocks.map(b=>`<div class="bc${b.id===loadedId?' cur':''}" data-id="${b.id}"><div class="bch"><b>${esc(b.name)}</b>${b.id===loadedId?'<span class="ev M">In editor</span>':''}</div>
  <small>${esc(blockMeta(b))}</small>${spark(Array.isArray(b.st.tens)?b.st.tens.map(x=>cl(x|0,0,5)):[],160,30)}<small class="pc">${esc(preview4(b))} …</small>
  <div class="bb"><button class="btn sm" data-b="load">Load</button><button class="btn sm" data-b="add">+ Song</button><button class="btn sm" data-b="del">Delete</button></div></div>`).join('')
  :'<p class="note">No blocks yet. Shape a take you like, name it, and save it. Then build a song from your blocks below.</p>';
 $('#bupd').disabled=!loadedId;$('#bupd').textContent=loadedId&&bById(loadedId)?`Update “${bById(loadedId).name}”`:'Update loaded block';
 if(!$('#bname').value)$('#bname').placeholder=`Block name, e.g. ${nextName()}`;
 renderSong()}
function renderSong(){const it=LIB.song.items;$('#sname').value=LIB.song.name;$('#svary').checked=LIB.song.vary;$('#sloop').checked=LIB.song.loop;
 $('#song').innerHTML=it.length?it.map((x,i)=>{const b=bById(x.id);return`<li class="si" data-i="${i}"><button class="sn" data-s="load" title="Load into editor">${esc(b.name)}</button><span class="rp">×${x.rep}</span>
  <span class="sb"><button class="btn xs" data-s="l" aria-label="Move earlier"${i?'':' disabled'}>◀</button><button class="btn xs" data-s="r" aria-label="Move later"${i<it.length-1?'':' disabled'}>▶</button><button class="btn xs" data-s="m" aria-label="Fewer repeats">−</button><button class="btn xs" data-s="p" aria-label="More repeats">+</button><button class="btn xs" data-s="x" aria-label="Remove">✕</button></span></li>`}).join('')
  :'<li class="empty">Your song is empty. Press “+ Song” on a block to add it.</li>';
 let sec=0,bars=0;it.forEach(x=>{const st=bById(x.id).st,b=((st.bars|0)||8)*x.rep;bars+=b;sec+=b*4*60/((st.tempo)||132)});
 $('#slen').textContent=it.length?`${it.length} section${it.length>1?'s':''} · ${bars} bars · about ${Math.floor(sec/60)}:${String(Math.round(sec%60)).padStart(2,'0')}`:'';
 $('#splay').disabled=!it.length;$('#srec').disabled=!it.length;$('#aplay').disabled=!it.length;if($('#shsrc').value==='song')sheetSoon()}
function songShow(s,i){document.querySelectorAll('#song .si').forEach(li=>li.classList.remove('on'));if(s<0||!prog)return;const sg=prog.segs[s];
 const li=document.querySelector(`#song .si[data-i="${sg.item}"]`);if(li)li.classList.add('on');const c=sg.chords[i],nw=$('#now');
 nw.querySelector('b').textContent=c.sym;nw.querySelector('span').textContent=`${sg.name} (${sg.rep+1}/${sg.reps}) · ${c.t} ${LV[c.t].n} · ${QM[c.q][0]}${c.lick?' · ♪ '+c.lick.n:''} — key of ${KN(sg.keys[i])}`}
function songSegs(){const out=[];LIB.song.items.forEach((x,k)=>{const b=bById(x.id);for(let r=0;r<x.rep;r++){const sg=compileBlock(b,LIB.song.vary?r*7919:0);sg.item=k;sg.rep=r;sg.reps=x.rep;out.push(sg)}});return out}
function loadBlock(id){const b=bById(id);if(!b)return;stopAll();apply(clone(b.st));loadedId=id;$('#bname').value=b.name;syncUI();gen();renderLib();setStat(`Loaded “${b.name}” into the editor`)}
const fname=s=>(String(s).replace(/[^\w \-]/g,'').trim()||'song').slice(0,60);
function recStart(){if(!window.MediaRecorder||!G.rdest)return false;const ty=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));if(!ty)return false;
 recChunks=[];try{rec=new MediaRecorder(G.rdest.stream,{mimeType:ty})}catch(e){rec=null;return false}
 rec.ondataavailable=e=>{if(e.data&&e.data.size)recChunks.push(e.data)};
 rec.onstop=async()=>{const blob=new Blob(recChunks,{type:ty}),ext=ty.includes('mp4')?'mp4':'webm';rec=null;playUI();
  try{await DL.save({filename:fname(LIB.song.name)+'.'+ext,data:blob});setStat('Recording saved')}catch(e){setStat(e&&e.code==='declined'?'Recording not saved':'Couldn’t save the recording in this view')}};
 rec.start(500);return true}

/* ---------- sheet music (ABC notation) ---------- */
const LETS='CDEFGAB',NAT={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const PARENT={ion:0,lyd:7,mix:5,dor:10,aeo:3,hmin:3,phr:8},SIGN={0:0,7:1,2:2,9:3,4:4,11:5,6:-6,1:-5,8:-4,3:-3,10:-2,5:-1},ABCM={ion:'',lyd:'lyd',mix:'mix',dor:'dor',aeo:'m',hmin:'m',phr:'phr'};
function keySig(k){const n=SIGN[(k.pc+PARENT[k.mode])%12],acc={C:0,D:0,E:0,F:0,G:0,A:0,B:0};
 if(n>0)for(let i=0;i<n;i++)acc['FCGDAEB'[i]]=1;else for(let i=0;i<-n;i++)acc['BEADGCF'[i]]=-1;return{n,acc}}
function spellPc(pc,sig){for(const L of LETS)if((NAT[L]+sig.acc[L]+12)%12===pc)return{L,a:sig.acc[L]};
 for(const L of LETS)if(NAT[L]===pc)return{L,a:0};
 for(const L of LETS){if(sig.n>0&&(NAT[L]+1)%12===pc)return{L,a:1};if(sig.n<=0&&(NAT[L]+11)%12===pc)return{L,a:-1}}
 for(const L of LETS)if((NAT[L]+1)%12===pc)return{L,a:1};return{L:'C',a:0}}
const pcName=(pc,sig)=>{const s=spellPc(pc,sig);return s.L+(s.a>0?'#':s.a<0?'b':'')};
const abcKey=k=>{const sig=keySig(k);return pcName(k.pc,sig)+(ABCM[k.mode]?' '+ABCM[k.mode]:'')};
const rootName=(pc,sig)=>{for(const L of LETS)if((NAT[L]+sig.acc[L]+12)%12===pc)return pcName(pc,sig);return pc===6&&sig.n>0?'F#':['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'][pc]};
const chordName=(c,k)=>rootName(c.root,keySig(k))+(c.suf||Q[c.q].s).replace(/♭/g,'b').replace(/♯/g,'#').replace('°7','dim7').replace('6/9','69');
function abcNote(m,sig,st){const sp=spellPc(((m%12)+12)%12,sig),nat=m-sp.a,oct=Math.floor(nat/12)-1,key=sp.L+oct,cur=key in st?st[key]:sig.acc[sp.L];
 let acc='';if(cur!==sp.a){acc=sp.a>0?'^':sp.a<0?'_':'=';st[key]=sp.a}
 let s=oct>=5?sp.L.toLowerCase():sp.L;if(oct>=6)s+="'".repeat(oct-5);if(oct<=3)s+=','.repeat(4-oct);return acc+s}
const lenStr=l=>l===1?'':String(l);
/* turn one voice's events into timed elements on an eighth-note grid, split at half bars */
function voiceEls(evs,U,trip){const items=[],used=new Set();
 if(trip){const fr=evs.filter(e=>Math.abs(e.b*2-Math.round(e.b*2))>.01);
  const beats=new Set(fr.map(e=>Math.floor(e.b+1e-6)));beats.forEach(B=>{const g=evs.filter(e=>e.b>=B-1e-6&&e.b<B+1-1e-6).sort((a,b)=>a.b-b.b);
   if(g.length===3){g.forEach(e=>used.add(e));items.push({s:B*2,l:2,trip:g.map(e=>[e.m])})}})}
 evs.forEach(e=>{if(used.has(e))return;const s=Math.round(e.b*2);if(s<0||s>=U)return;const l=Math.max(1,Math.round((e.nd||e.d||.5)*2));
  const ex=items.find(x=>x.s===s&&!x.trip);if(ex){if(!ex.notes.includes(e.m))ex.notes.push(e.m);ex.l=Math.max(ex.l,l)}else items.push({s,l,notes:[e.m]})});
 items.sort((a,b)=>a.s-b.s);const out=[];let u=0;
 items.forEach((it,i)=>{if(it.s<u)return;const nx=i+1<items.length?items[i+1].s:U;if(it.s>u)out.push({s:u,l:it.s-u,rest:1});const l=it.trip?2:Math.max(1,Math.min(it.l,nx-it.s,U-it.s));out.push({...it,l});u=it.s+l});
 if(u<U)out.push({s:u,l:U-u,rest:1});
 const sp=[];out.forEach(el=>{if(el.trip){sp.push(el);return}let s=el.s,rem=el.l;while(rem>0){const cut=Math.min(rem,4-(s%4));sp.push({...el,s,l:cut,tie:!el.rest&&rem>cut});s+=cut;rem-=cut}});return sp}
function sectionAbc(sg,opt,state){const bpc=sg.L/sg.chords.length,U=Math.round(sg.L*2),cu=Math.round(bpc*2),bars=U/8,V={};
 const sel={M:'m',P:'p',B:'b'},voices=opt.parts==='full'?['M','P','B']:opt.parts==='bass'?['M','B']:['M'];
 voices.forEach(v=>{const els=voiceEls(sg.events.filter(e=>e.x===sel[v]),U,v==='M'),bs=[];let st={},cur='',ci=-1;
  els.forEach(el=>{if(el.s%8===0&&el.s>0){bs.push(cur);cur='';st={}}
   if(el.s%cu===0&&Math.floor(el.s/cu)!==ci){ci=Math.floor(el.s/cu);const k=sg.keys[ci],kk=abcKey(k);
    if(kk!==state.key[v]){cur+=`[K:${kk}${v==='B'?' clef=bass':''}] `;state.key[v]=kk;st={}}
    if(v==='M'){if(el.s===0&&opt.label)cur+=`"^${opt.label.replace(/"/g,'')}"`;cur+=`"${chordName(sg.chords[ci],k)}"`;const c=sg.chords[ci];if(opt.licks&&c.lick)cur+=`"_${c.lick.n.replace(/"/g,'')}"`}}
   const sig=keySig(sg.keys[Math.min(sg.keys.length-1,Math.floor(el.s/cu))]);
   if(el.rest)cur+='z'+lenStr(el.l)+' ';
   else if(el.trip)cur+='(3'+el.trip.map(n=>abcNote(n[0],sig,st)).join('')+' ';
   else{const ns=el.notes.slice().sort((a,b)=>a-b).map(n=>abcNote(n,sig,st));cur+=(ns.length>1?'['+ns.join('')+']':ns[0])+lenStr(el.l)+(el.tie?'-':'')+' '}});
  bs.push(cur);while(bs.length<bars)bs.push('z8 ');V[v]=bs});
 return{V,voices,bars}}
function buildAbc(segs,opt){const first=segs[0],state={key:{}},lines=[],sw=first.swing>.52;
 const voices=opt.parts==='full'?['M','P','B']:opt.parts==='bass'?['M','B']:['M'];
 const hdr=[`X:1`,`T:${(opt.title||'Jazz Tension Map').replace(/[\r\n]/g,' ')}`,`C:Jazz Tension Map`,`M:4/4`,`L:1/8`,`Q:"${sw?'Swing':'Straight'}" 1/4=${Math.round(first.tempo)}`];
 if(voices.length>1){hdr.push(`%%score ${voices.length===3?'M P B':'M B'}`);hdr.push('V:M clef=treble name="Melody" snm="Mel."');if(voices.includes('P'))hdr.push('V:P clef=treble name="Piano" snm="Pno."');hdr.push('V:B clef=bass name="Bass" snm="Bs."')}
 hdr.push(`K:${abcKey(first.keys[0])}`);voices.forEach(v=>state.key[v]=abcKey(first.keys[0]));
 let tempo=first.tempo;
 segs.forEach((sg,si)=>{const r=sectionAbc(sg,{...opt,label:segs.length>1?sg.name+(sg.reps>1?` (${sg.rep+1}/${sg.reps})`:''):''},state);
  const tq=Math.round(sg.tempo)!==Math.round(tempo)?`[Q:1/4=${Math.round(sg.tempo)}] `:'';tempo=sg.tempo;
  for(let b=0;b<r.bars;b+=4){const last=si===segs.length-1&&b+4>=r.bars;
   voices.forEach(v=>{const bs=r.V[v].slice(b,b+4);lines.push((voices.length>1?`[V:${v}] `:'')+(b===0&&v===voices[0]?tq:'')+bs.join('| ')+(last?'|]':'|'))})}});
 return hdr.join('\n')+'\n'+lines.join('\n')+'\n'}
/* rendering and saving */
const libs={};function loadLib(src){return libs[src]||(libs[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];no()};document.body.appendChild(s)}))}
const ABCJS_URL='https://cdn.jsdelivr.net/npm/abcjs@6.7.2/dist/abcjs-basic-min.js',JSPDF_URL='https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js';
let sheetAbc='',sheetTimer=null;
function sheetOpt(){return{src:$('#shsrc').value,parts:$('#shparts').value,tr:+$('#shtr').value,licks:$('#shlicks').checked}}
function sheetSegs(o){if(o.src==='song'&&LIB.song.items.length)return songSegs();return[takeSeg()]}
async function renderSheet(){const box=$('#score'),o=sheetOpt();$('#shmsg').textContent='Writing out the music…';
 try{await loadLib(ABCJS_URL)}catch(e){$('#shmsg').textContent='The notation library couldn’t load. Check your connection, then reopen this tab.';return}
 const segs=sheetSegs(o);sheetAbc=buildAbc(segs,{...o,title:o.src==='song'&&LIB.song.items.length?LIB.song.name:($('#bname').value.trim()||'Take')});
 const narrow=box.clientWidth<620;window.ABCJS.renderAbc(box,sheetAbc,narrow?{add_classes:true,visualTranspose:o.tr,paddingtop:10,paddingbottom:10,staffwidth:Math.max(260,box.clientWidth-40),wrap:{minSpacing:1.5,maxSpacing:2.6,preferredMeasuresPerLine:2}}:{responsive:'resize',add_classes:true,visualTranspose:o.tr,paddingtop:10,paddingbottom:10,staffwidth:760});
 const bars=segs.reduce((a,s)=>a+s.L/4,0);$('#shmsg').textContent=`${bars} bars${o.src==='song'&&!LIB.song.items.length?' (your song is empty, so this is the current take)':''}${o.tr?` · written for ${o.tr===2?'B♭':'E♭'} instruments`:''}. Swing eighths are written straight, as on most jazz lead sheets.`}
const sheetSoon=()=>{if(!$('#v-sheet').hidden){clearTimeout(sheetTimer);sheetTimer=setTimeout(renderSheet,250)}};
async function saveSheet(kind){if(!DL){$('#shmsg').textContent='Saving files isn’t available in this view.';return}const nm=fname($('#shsrc').value==='song'?LIB.song.name:($('#bname').value||'take'));
 try{if(kind==='abc'){await DL.save({filename:nm+'-abc.txt',data:sheetAbc});return done('ABC text saved')}
  const svgs=[...$('#score').querySelectorAll('svg')];if(!svgs.length)return;
  if(kind==='svg'){const s=svgs[0].cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('style','background:#fff');await DL.save({filename:nm+'.svg',data:new XMLSerializer().serializeToString(s)});return done('SVG saved')}
  $('#shmsg').textContent='Laying out the PDF…';await loadLib(JSPDF_URL);
  const tmp=document.createElement('div');tmp.style.cssText='position:absolute;left:-10000px;top:0;width:900px;background:#fff';document.body.appendChild(tmp);
  window.ABCJS.renderAbc(tmp,sheetAbc,{oneSvgPerLine:true,staffwidth:720,visualTranspose:+$('#shtr').value,paddingtop:6,paddingbottom:6});
  const pdf=new window.jspdf.jsPDF({unit:'pt',format:'letter',compress:true}),PW=612,PH=792,M=40,W=PW-2*M;let y=M,page=1;
  for(const s of tmp.querySelectorAll('svg')){const w=+s.getAttribute('width')||s.viewBox.baseVal.width,h=+s.getAttribute('height')||s.viewBox.baseVal.height;if(!w||!h)continue;
   s.setAttribute('xmlns','http://www.w3.org/2000/svg');const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)],{type:'image/svg+xml'}));
   const img=await new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=url});
   const cv=document.createElement('canvas'),sc=3;cv.width=w*sc;cv.height=h*sc;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
   const dh=h*W/w;if(y+dh>PH-M&&y>M){pdf.addPage();page++;y=M}pdf.addImage(cv,'PNG',M,y,W,dh,undefined,'FAST');y+=dh}
  tmp.remove();await DL.save({filename:nm+'.pdf',data:pdf.output('arraybuffer')});done(`PDF saved (${page} page${page>1?'s':''})`)}
 catch(e){$('#shmsg').textContent=e&&e.code==='declined'?'Not saved':'Couldn’t save that file here'+(e&&e.code?` (${e.code})`:'')}}
function done(t){$('#shmsg').textContent=t}

/* ---------- controls ---------- */
$('#play').onclick=()=>{if(playing&&prog.mode==='take')stopAll();else{genCore();render();startProg({mode:'take',loop:true,segs:[takeSeg()]})}};
$('#chs').addEventListener('click',e=>{const b=e.target.closest('.ch');if(!b)return;sel=+b.dataset.i;gm='sel';preview(sel);hl()});
$('#chs').addEventListener('keydown',e=>{const b=e.target.closest('.ch');if(!b||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();
 const i=+b.dataset.i;sel=i;setLane(i,cl(laneVals()[i]+(e.key==='ArrowUp'?1:-1),0,5));gen();$(`.ch[data-i="${i}"]`).focus()});
$('#ks').addEventListener('click',e=>{const b=e.target.closest('.k');if(!b||b.disabled)return;const i=+b.dataset.i,m=S.mod.man;m.has(i)?m.delete(i):m.add(i);gen();$(`.k[data-i="${i}"]`)?.focus()});
$('#lanes').innerHTML=[['h','Harmony'],...IK.map(k=>[k,INS[k].n])].map(([k,n])=>`<button class="btn sm" data-lane="${k}" aria-pressed="${k==='h'}">${n}</button>`).join('');
$('#lanes').addEventListener('click',e=>{const b=e.target.closest('[data-lane]');if(!b)return;laneK=b.dataset.lane;laneUI();draw()});
$('#follow').onclick=()=>{if(laneK==='h')return;S.inst[laneK].follow=1;gen()};
function setShape(nm){const R=rng(Date.now()%1e9),n=N(),a=Array.from({length:n},(_,i)=>cl(SHAPES[nm](i,n,R),0,5));
 if(laneK==='h')S.tens=a;else{S.inst[laneK].tens=a;S.inst[laneK].follow=0}gen()}
$('#shapes').insertAdjacentHTML('beforeend',Object.keys(SHAPES).map(k=>`<button class="btn" data-s="${k}">${k}</button>`).join(''));
$('#shapes').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)setShape(b.dataset.s)});
$('#take').onclick=()=>{S.seed=Math.random()*1e9|0;gen()};
$('#copy').onclick=async()=>{let s='',bar=[];chords.forEach((c,i)=>{if(i===0||cps.has(i))s+=`[${KN(keys[i])}] `;bar.push(`${c.sym} (${QM[c.q][0]})`);if((i+1)%S.per===0){s+='| '+bar.join(' ')+' ';bar=[]}});s+='|';
 const b=$('#copy');try{await navigator.clipboard.writeText(s);b.textContent='Copied'}catch(e){b.textContent='Copy blocked'}setTimeout(()=>b.textContent='Copy chart',1500)};
$('#key').innerHTML=NN.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
$('#mode').innerHTML=Object.entries(MODES).map(([k,m])=>`<option value="${k}">${m[0]} — ${m[6]}</option>`).join('');
$('#move').innerHTML=Object.entries(MOVES).map(([k,v])=>`<option value="${k}">${v[0]} — ${v[3]}</option>`).join('');
const rs=(old,n)=>Array.from({length:n},(_,i)=>old[Math.floor(i*old.length/n)]??0);
const resample=()=>{const n=N();S.pins={};S.tens=rs(S.tens,n);IK.forEach(k=>{S.inst[k].tens=rs(S.inst[k].tens.length?S.inst[k].tens:S.tens,n)});S.mod.man=new Set()};
$('#key').onchange=e=>{S.key=+e.target.value;gen()};$('#mode').onchange=e=>{S.mode=e.target.value;gen()};
$('#bars').onchange=e=>{S.bars=+e.target.value;resample();gen()};
$('#per').onchange=e=>{S.per=+e.target.value;resample();gen()};
function setTempo(v){if(playing&&prog.mode==='take'){const sg=prog.segs[si],pos=(G.c.currentTime-segStart)/spbOf(sg);S.tempo=v;sg.tempo=v;segStart=G.c.currentTime-pos*spbOf(sg);marks=[{t:segStart,si}];resync()}else S.tempo=v}
const sl=(id,set,fmt,after)=>{const el=$('#'+id),o=$('#'+id+'O');const show=()=>{o.textContent=fmt(+el.value)};el.addEventListener('sync',show);show();el.oninput=()=>{show();set(+el.value);if(after)after()}};
sl('tempo',setTempo,v=>v+' bpm',()=>render());
sl('swing',v=>{S.swing=v/100;if(playing&&prog.mode==='take')prog.segs[0].swing=effSwing()},v=>v<=52?'straight':v+'%');
sl('dens',v=>S.dens=v/100,v=>v+'%',()=>gen());
sl('crea',v=>S.crea=v/100,v=>v<20?'by the book':v<60?'some':'a lot',()=>gen());
sl('lick',v=>S.lick=v/100,v=>v<5?'off':v<40?'now and then':v<80?'often':'whenever one fits',()=>gen());
sl('mpull',v=>S.mpull=v/100,v=>v<15?'off':v<50?'gentle':v<80?'firm':'strong',()=>gen());
$('#moods').innerHTML=`<button class="btn" data-mo="none" aria-pressed="true">No target</button>`+Object.entries(MOODS).map(([k,m])=>`<button class="btn" data-mo="${k}" aria-pressed="false">${m[0]}</button>`).join('');
$('#moods').addEventListener('click',e=>{const b=e.target.closest('[data-mo]');if(!b)return;S.mood=b.dataset.mo;
 document.querySelectorAll('[data-mo]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const T=MOODS[S.mood];if(T&&$('#mset').checked){S.mode=T[3];$('#mode').value=T[3];setTempo(T[4]);$('#tempo').value=T[4];$('#tempo').dispatchEvent(new Event('sync'))}
 gen()});
$('#loop').onchange=e=>S.loop=e.target.checked;
function modUI(){const b=$('#modOn');b.setAttribute('aria-pressed',S.mod.on);b.textContent='Key changes: '+(S.mod.on?'on':'off');$('#move').value=S.mod.move;$('#where').value=S.mod.where}
$('#modOn').onclick=()=>{S.mod.on=!S.mod.on;modUI();gen()};
$('#move').onchange=e=>{S.mod.move=e.target.value;gen()};$('#where').onchange=e=>{S.mod.where=e.target.value;gen()};
$('#home').onchange=e=>{S.mod.home=e.target.checked;gen()};
$('#disc').onclick=()=>{const ks=Object.keys(MOVES).filter(k=>k!=='rand'&&k!==S.mod.move),T=MOODS[S.mood];
 if(T){const w=ks.map(k=>1/(.25+Math.hypot(MOVES[k][4]-T[1],MOVES[k][5]-T[2]))**2);let r=w.reduce((a,b)=>a+b,0)*Math.random();S.mod.move=ks.find((k,i)=>(r-=w[i])<=0)||ks[0]}
 else S.mod.move=pick(ks,Math.random);
 S.mod.on=true;S.mod.where=pick(['peaks','4','2'],Math.random);if(S.mod.where==='peaks'&&changePts(N()).size===0)S.mod.where='4';modUI();gen()};
/* instruments */
$('#inst').addEventListener('input',e=>{const p=e.target.closest('.ip'),a=e.target.dataset.a;if(!p||a!=='vol')return;const k=p.dataset.k;S.inst[k].vol=+e.target.value/100;
 e.target.parentElement.querySelector('output').textContent=e.target.value+'%';if(playing&&prog.mode==='take'){prog.segs[0].inst=clone(S.inst);applyMix(S.inst,0)}});
$('#inst').addEventListener('change',e=>{const p=e.target.closest('.ip'),a=e.target.dataset.a;if(!p||!['snd','sty'].includes(a))return;S.inst[p.dataset.k][a]=e.target.value;gen()});
$('#inst').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.tagName!=='BUTTON')return;const k=b.closest('.ip').dataset.k,I=S.inst[k];
 if(b.dataset.a==='on'){I.on=I.on?0:1;b.setAttribute('aria-pressed',!!I.on);b.textContent=I.on?'On':'Off';gen();if(playing&&prog.mode==='take')applyMix(S.inst,0)}
 else if(b.dataset.a==='lane'){laneK=k;laneUI();draw();$('.deck').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}});
/* licks */
$('#tl').addEventListener('click',e=>{const b=e.target.closest('[data-lk]');if(!b||!initA())return;G.c.resume();if(!playing)applyMix(S.inst,0);const l=LICKS.find(x=>x.id===b.dataset.lk),k=Object.keys(l.f)[0],ns=l.f[k],q=FITQ[k],pk=l.pk||0;
 const sg={tempo:S.tempo,swing:effSwing()},t0=G.c.currentTime+.08+pk*.5*spbOf(sg);voice({root:0,q},null).forEach(m=>piano(S.inst.p.snd,m,t0,2.2,.6));bass(S.inst.b.snd,36,t0,2.2,.8);
 let p=-pk*.5;const base=Math.min(...ns.map(x=>x[0]))<-1?72:60;ns.forEach(([iv,du])=>{lead(S.inst.m.snd,base+iv+(+S.inst.m.sty),t0+tOfS(p,sg),du*.5*spbOf(sg)*.92,.8);p+=du*.5})});
/* blocks & song */
$('#bsave').onclick=()=>{if(LIB.blocks.length>=150){setStat('Your library holds up to 150 blocks — delete one first');return}
 const id='b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name=($('#bname').value.trim()||nextName()).slice(0,40);
 LIB.blocks.push({id,name,st:snap(),at:Date.now()});loadedId=id;$('#bname').value=name;renderLib();persist();setStat(`Saved “${name}”`)};
$('#bupd').onclick=()=>{const b=bById(loadedId);if(!b)return;b.st=snap();b.at=Date.now();b.name=($('#bname').value.trim()||b.name).slice(0,40);renderLib();persist()};
let delArm=null;
$('#lib').addEventListener('click',e=>{const btn=e.target.closest('[data-b]');if(!btn)return;const id=btn.closest('.bc').dataset.id,a=btn.dataset.b,b=bById(id);if(!b)return;
 if(a==='load')loadBlock(id);
 else if(a==='add'){if(LIB.song.items.length>=120)return;LIB.song.items.push({id,rep:1});renderSong();persist()}
 else if(a==='del'){if(delArm!==id){delArm=id;btn.textContent='Sure? Delete';setTimeout(()=>{if(delArm===id){delArm=null;btn.textContent='Delete'}},3000);return}
  delArm=null;LIB.blocks=LIB.blocks.filter(x=>x.id!==id);LIB.song.items=LIB.song.items.filter(x=>x.id!==id);if(loadedId===id)loadedId=null;renderLib();persist();setStat(`Deleted “${b.name}”`)}});
$('#song').addEventListener('click',e=>{const btn=e.target.closest('[data-s]');if(!btn)return;const i=+btn.closest('.si').dataset.i,it=LIB.song.items,a=btn.dataset.s;
 if(a==='load'){loadBlock(it[i].id);return}
 if(a==='l'&&i>0)[it[i-1],it[i]]=[it[i],it[i-1]];else if(a==='r'&&i<it.length-1)[it[i+1],it[i]]=[it[i],it[i+1]];
 else if(a==='m')it[i].rep=Math.max(1,it[i].rep-1);else if(a==='p')it[i].rep=Math.min(8,it[i].rep+1);else if(a==='x')it.splice(i,1);
 renderSong();persist()});
$('#sname').onchange=e=>{LIB.song.name=e.target.value.slice(0,60);persist()};
$('#svary').onchange=e=>{LIB.song.vary=e.target.checked;persist()};$('#sloop').onchange=e=>{LIB.song.loop=e.target.checked;persist()};
$('#splay').onclick=()=>{if(playing&&prog.mode==='song'){stopAll();return}if(!LIB.song.items.length)return;setStat('Arranging…');const segs=songSegs();startProg({mode:'song',loop:LIB.song.loop,segs});setStat('Playing your song')};
$('#srec').onclick=()=>{if(rec){stopAll();return}if(!LIB.song.items.length||!DL||!initA())return;const segs=songSegs();
 if(!startProg({mode:'song',loop:false,segs}))return;if(!recStart()){setStat('This browser can’t record audio here');return}playUI();setStat('Recording — it will offer the file when the song ends')};
$('#sexp').onclick=async()=>{if(!DL)return;try{await DL.save({filename:fname(LIB.song.name)+'.json',data:JSON.stringify({app:'jazz-tension-map',v:1,...clone(LIB)},null,1)});setStat('Exported')}catch(e){setStat(e&&e.code==='declined'?'Export cancelled':'Couldn’t export in this view')}};
$('#simp').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>2e6)throw 0;const inc=sanitizeLib(JSON.parse(await f.text()));if(!inc.blocks.length){setStat('No blocks found in that file');return}
  const map={};inc.blocks.forEach(b=>{let id=b.id;if(bById(id))id='b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);map[b.id]=id;if(LIB.blocks.length<150)LIB.blocks.push({...b,id})});
  const items=inc.song.items.filter(x=>map[x.id]&&bById(map[x.id])).map(x=>({id:map[x.id],rep:x.rep}));if(items.length){LIB.song.items=items;LIB.song.name=inc.song.name}
  renderLib();persist();setStat(`Imported ${inc.blocks.length} block${inc.blocks.length>1?'s':''}${items.length?' and the song':''}`)}catch(err){setStat('That file isn’t a song export from this page')}};
/* ---------- chord geometry panel ---------- */
const gsv=$('#gsv');let gm='sel',gview='fifths',gset=[],groot=0;
const posAng=pc=>gview==='fifths'?pAng(pc):2*Math.PI*(((pc%12)+12)%12)/12;
const ORDER5=[0,7,2,9,4,11,6,1,8,3,10,5];
function chromArea(pcs){const a=uniq(pcs).map(p=>2*Math.PI*p/12).sort((x,y)=>x-y);if(a.length<3)return 0;let s=0;for(let i=0;i<a.length;i++)s+=Math.sin((i+1<a.length?a[i+1]:a[0]+2*Math.PI)-a[i]);return .5*s/Math.PI}
const IC_COL=['#e5484d','#9aa7a1','#5b8def','#5b8def','#3fa58e','#b42f78'],IC_N=['semitone / major 7th','whole tone / minor 7th','minor 3rd / major 6th','major 3rd / minor 6th','perfect 4th / 5th','tritone'];
function geoCur(){if(gm==='build')return{pcs:gset.slice(),root:gset.includes(groot)?groot:gset[0]??0};const c=chords[sel];if(!c)return{pcs:[],root:0};return{pcs:uniq(c.iv.map(x=>c.root+x)),root:c.root,c}}
function drawGeo(){const W=gsv.clientWidth,H=gsv.clientHeight;if(!W)return;const {pcs,root,c}=geoCur(),cx=W/2,cy=H/2,r=Math.min(W,H)/2-34,A=geoArea(pcs),lv=geoLv(A);
 const P=pc=>{const a=posAng(pc);return[cx+r*Math.sin(a),cy-r*Math.cos(a)]};let h=`<circle cx="${cx}" cy="${cy}" r="${r}" class="gring"/>`;
 const sorted=pcs.slice().sort((a,b)=>posAng(a)-posAng(b));
 for(let i=0;i<pcs.length;i++)for(let j=i+1;j<pcs.length;j++){const d=Math.abs(pcs[i]-pcs[j])%12,ic=Math.min(d,12-d),[x1,y1]=P(pcs[i]),[x2,y2]=P(pcs[j]);h+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${IC_COL[ic-1]}" stroke-width="2" opacity=".55"/>`}
 if(sorted.length>=3)h+=`<polygon points="${sorted.map(p=>P(p).map(z=>z.toFixed(1)).join(',')).join(' ')}" fill="${LV[lv].c}" fill-opacity=".38" stroke="${LV[lv].c}" stroke-width="2.5"/>`;
 pcs.forEach(p=>{const [x,y]=P(p);h+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="gvec"/>`});
 if(pcs.length){let x=0,y=0;pcs.forEach(p=>{const a=posAng(p);x+=Math.sin(a);y+=Math.cos(a)});x/=pcs.length;y/=pcs.length;const ex=cx+x*r,ey=cy-y*r;
  if(Math.hypot(x,y)>.04)h+=`<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" class="gres" marker-end="url(#gar)"/>`}
 h=`<defs><marker id="gar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`+h;
 for(let pc=0;pc<12;pc++){const [x,y]=P(pc),on=pcs.includes(pc),a=posAng(pc),lx=cx+(r+20)*Math.sin(a),ly=cy-(r+20)*Math.cos(a);
  h+=`<g class="gp" data-pc="${pc}"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on?8:5}" class="${on?'gon':'goff'}"${on&&pc===root?' stroke="var(--acc)" stroke-width="3"':''}/><text x="${lx}" y="${ly+5}" text-anchor="middle" class="gl2${on?' on':''}">${NN[pc]}</text></g>`}
 h+=`<text x="${cx}" y="${cy+r*.45}" text-anchor="middle" class="garea">${Math.round(A*100)}%</text>`;
 gsv.innerHTML=h;geoStats(pcs,root,c,A)}
function geoStats(pcs,root,c,A){const lv=geoLv(A),gl=geoLevel(A),iv=uniq(pcs.map(p=>p-root)).sort((a,b)=>a-b),nm=pcs.length>=3?NN[root]+chordSuffix(iv):pcs.length?'(add notes)':'(empty)';
 $('#gname').textContent=c&&gm==='sel'?c.sym:nm;
 $('#gbar').style.width=Math.min(100,A/.85*100)+'%';$('#gbar').style.background=LV[lv].c;
 const icv=icVec(pcs);
 $('#gstats').innerHTML=`<dt>Area</dt><dd><strong>${Math.round(A*100)}%</strong> of the circle → tension <strong>${gl<0?'0':gl.toFixed(1)} · ${LV[lv].n}</strong>${c&&gm==='sel'?` <small>(the lane asked for ${c.t} · ${LV[c.t].n})</small>`:''}</dd>
 <dt>Notes</dt><dd>${pcs.length?pcs.slice().sort((a,b)=>F5(a)-F5(b)).map(p=>NN[p]).join(' · '):'—'} <small>in circle-of-fifths order</small></dd>
 <dt>Distances</dt><dd>${icv.map((n,i)=>n?`<span class="icc" style="--c:${IC_COL[i]}">${n}× ${IC_N[i]}</span>`:'').join(' ')||'—'}</dd>
 <dt>Pull to a centre</dt><dd>${(spread(pcs)*100).toFixed(0)}% <small>(the arrow; long = notes huddle round one key, short = spread out)</small></dd>
 <dt>Compare</dt><dd>On the chromatic circle the same notes cover ${Math.round(chromArea(pcs)*100)}%. That would rank a C–D♭–D cluster as calm, which is why tension is measured on the circle of fifths.</dd>`;
 $('#gmsg').textContent=gm==='sel'&&c?`Chord ${sel+1} of ${chords.length}${c.pin?' · pinned':''}`:'Click notes on the circle to build a chord';
 const rs=$('#groot');rs.innerHTML=pcs.map(p=>`<option value="${p}"${p===root?' selected':''}>Root ${NN[p]}</option>`).join('');rs.disabled=gm!=='build'||!pcs.length;
 $('#gpin').textContent=`Pin to chord ${sel+1}`;$('#gpin').disabled=gm!=='build'||pcs.length<3;$('#gunpin').hidden=!(chords[sel]&&chords[sel].pin);
 document.querySelectorAll('[data-gm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gm===gm));
 $('#gnotes').innerHTML=ORDER5.map(p=>`<button class="btn xs" data-np="${p}" aria-pressed="${pcs.includes(p)}">${NN[p]}</button>`).join('')}
new ResizeObserver(drawGeo).observe(gsv);
function toggleNote(pc){if(gm!=='build'){const g=geoCur();gset=g.pcs.slice();groot=g.root;gm='build'}const i=gset.indexOf(pc);if(i>=0)gset.splice(i,1);else{if(gset.length>=7)return;gset.push(pc);if(gset.length===1)groot=pc}drawGeo();playSet(0.6)}
function playSet(dur=1.3){const {pcs,root}=geoCur();if(!pcs.length||!initA())return;G.c.resume();if(!playing)applyMix(S.inst,0);const iv=uniq(pcs.map(p=>p-root)),c={root,q:nearestQ(iv),vi:voicingIv(iv)},t=G.c.currentTime+.03;
 voice(c,null).forEach(m=>piano(S.inst.p.snd,m,t,dur,.7));bass(S.inst.b.snd,36+root,t,dur,.8)}
gsv.addEventListener('click',e=>{const g=e.target.closest('.gp');if(g)toggleNote(+g.dataset.pc)});
$('#gnotes').addEventListener('click',e=>{const b=e.target.closest('[data-np]');if(b)toggleNote(+b.dataset.np)});
$('#gmodes').addEventListener('click',e=>{const b=e.target.closest('[data-gm]');if(!b)return;if(b.dataset.gm==='build'&&gm!=='build'){const g=geoCur();gset=g.pcs.slice();groot=g.root}gm=b.dataset.gm;drawGeo()});
$('#gview').addEventListener('click',e=>{const b=e.target.closest('[data-gv]');if(!b)return;gview=b.dataset.gv;document.querySelectorAll('[data-gv]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawGeo()});
$('#groot').onchange=e=>{groot=+e.target.value;drawGeo()};
$('#gplay').onclick=()=>playSet();$('#gclear').onclick=()=>{gm='build';gset=[];drawGeo()};
$('#gpin').onclick=()=>{const {pcs,root}=geoCur();if(pcs.length<3)return;S.pins[sel]={root,iv:uniq(pcs.map(p=>p-root)).sort((a,b)=>a-b)};gm='sel';gen()};
$('#gunpin').onclick=()=>{delete S.pins[sel];gen()};
$('#engine').onchange=e=>{S.engine=e.target.value;gen()};
/* views */
const VIEWS=['compose','band','mood','song','sheet','atlas'];
function route(){let h=location.hash.slice(1),target=null;if(h.startsWith('src-')){target=h;h='atlas'}if(!VIEWS.includes(h))h='compose';
 VIEWS.forEach(v=>{$('#v-'+v).hidden=v!==h});document.querySelectorAll('#tabs a').forEach(a=>{if(a.dataset.v===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(h==='sheet')renderSheet();if(target){const el=document.getElementById(target);if(el)el.scrollIntoView({block:'center'})}else window.scrollTo(0,0)}
addEventListener('hashchange',route);
$('#aplay').onclick=()=>$('#splay').click();
$('#qsave').onclick=()=>$('#bsave').click();
['shsrc','shparts','shtr','shlicks'].forEach(id=>$('#'+id).addEventListener('change',renderSheet));
$('#shpdf').onclick=()=>saveSheet('pdf');$('#shsvg').onclick=()=>saveSheet('svg');$('#shabc').onclick=()=>saveSheet('abc');
$('#shcopy').onclick=async()=>{try{await navigator.clipboard.writeText(sheetAbc);done('ABC copied')}catch(e){done('Copy was blocked')}};
/* start */
S.tens=Array.from({length:N()},(_,i)=>cl(SHAPES.Arch(i,N()),0,5));IK.forEach(k=>S.inst[k].tens=S.tens.slice());
atlas();renderInst();genCore();render();
try{const t=localStorage.getItem('jtm-lib');if(t)LIB=sanitizeLib(JSON.parse(t))}catch(e){}
route();renderLib();setStat(LIB.blocks.length?'Loaded from this browser':'Blocks are saved in this browser');
(async()=>{let ok=false;for(let k=0;k<15&&!ok;k++){if(window.claude&&window.claude.use)ok=true;else await new Promise(r=>setTimeout(r,100))}
 if(!ok){/* standalone (e.g. GitHub Pages): save files with a normal browser download */
  DL={save:async({filename,data})=>{const blob=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return{status:'saved'}}};
  $('#sexp').hidden=false;$('#srec').hidden=!window.MediaRecorder;return}
 try{DL=await window.claude.use('downloads')}catch(e){DL=null}$('#sexp').hidden=!DL;$('#srec').hidden=!DL||!window.MediaRecorder;
 try{const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);const uid=user?await user.id():null;
  if(!db||!uid){setStat('Saved in this browser only — sign in to keep blocks in your account');return}
  dref=db.collection('data/users/'+uid).doc('library');const timer=setTimeout(()=>setStat('Your account library is slow to load — using this browser’s copy for now'),10000);
  const sn=await dref.get();clearTimeout(timer);let push=false;
  if(sn.exists){const cloud=sanitizeLib(sn.data()),ids=new Set(cloud.blocks.map(b=>b.id));LIB.blocks.forEach(b=>{if(!ids.has(b.id)&&cloud.blocks.length<150){cloud.blocks.push(b);push=true}});
   if(!cloud.song.items.length&&LIB.song.items.length){cloud.song=sanitizeLib(LIB).song;push=true}LIB=cloud}else push=LIB.blocks.length>0;
  store='cloud';renderLib();setStat(LIB.blocks.length?'Library loaded from your account':'Saves go to your account');if(push)persist()}
 catch(e){store='local';setStat('Saved in this browser only')}})();
}
