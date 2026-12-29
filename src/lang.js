// All Tagalog that is taught, in one place so a fluent speaker can check and correct it.
// [square brackets] mark Tagalog: every word inside can be tapped for its meaning. word|meaning overrides the dictionary once.
import{ENG,ITEMS}from'./data.js';
export const D={tupa:'sheep',lana:'wool',gatasan:'to milk (an animal)',gupitan:'to cut, to shear',ginatasan:'milked',ginupitan:'cut, sheared',kumot:'blanket',panlamig:'something warm to wear',kesong:'cheese (joined to the next word)',siya:'she, he',sumasama:'is coming along',sama:'come along',nagpapahinga:'is resting',bago:'new',bagong:'new',damit:'clothes',batong:'made of stone',kaawaan:'have mercy on; “Kaawaan ka ng Diyos” is the blessing an elder gives',diyos:'God',matulog:'to sleep',ililipat:'will move',kubo:'nipa hut',puwede:'can, may',kami:'we (not you)',gulay:'vegetables',sira:'broken',bakod:'fence',barangay:'village',tutulong:'will help',pasensya:'sorry',walang:'no, none',problema:'problem',tulong:'help',bait:'kindness',hihintayin:'will wait for',pasalubong:'a gift brought home',anuman:'anything',uy:'oh, hey',mainit:'hot, warm','nag-abala':'took the trouble',naalala:'remembered',magtanim:'to plant',kaliwa:'left',gitna:'middle',kanan:'right',talon:'jump; also: waterfall',alon:'wave',dagat:'sea',kabibe:'seashell',sakyan:'let us ride',malaki:'big',maliit:'small',sakto:'just right',surf:'surf',makinig:'listen',kay:'to',kai:'Kai',sumagwan:'paddle','mag-surf':'surf',tumayo:'stand up',nahimatay:'fainted',marunong:'know how to',bang:'(makes it a question)',magbayo:'pound rice',magluto:'cook',mangisda:'fish',magsungka:'play sungka',alam:'know',tumbang:'knocked down',preso:'prisoner',apo:'grandchild',ikaw:'you',naman:'(your turn now)',susunod:'next time',bisita:'guest',kumain:'ate',ka:'you',na:'already, now',ba:'(makes it a question)',halika:'come here',kain:'eat',tayo:'all of us',oo:'yes',opo:'yes, with respect',hindi:'no, not',pa:'yet, still',po:'(shows respect)',salamat:'thank you',din:'too',rin:'too',
pakikuha:'please get',ng:'(points to the thing)',kailangan:'need',ko:'I, my',dalhan:'bring to',mo:'you',ako:'I, me',akong:'me',isang:'one',dalawang:'two',tatlong:'three',ang:'the',mga:'(more than one)',pakidiligan:'please water',halaman:'plants',bunutin:'pull out',damo:'grass, weeds',pakainin:'feed',himasin:'stroke gently',kalabaw:'water buffalo',magluto:'cook',tulungan:'help',magbayo:'pound rice',
iyan:'that is',kulang:'not enough',magandang:'good, beautiful',umaga:'morning',hapon:'afternoon',araw:'day',ano:'what',bibilhin:'will buy',mura:'cheap',lang:'only, just',may:'have',barya:'small change',mayroon:'have',wala:'none',suki:'favorite regular customer',magkano:'how much',ito:'this',tumitingin:'looking',para:'stop here',ingat:'take care',sa:'on, in, to',daan:'road',kayo:'you, with respect',malayo:'far',bayan:'town',sasama:'will come along',maraming:'many',isda:'fish',ngayon:'today, now',galing:'skill',gusto:'want, like',busog:'full, not hungry',maaga:'early',aalis:'will leave',bukas:'tomorrow',tulog:'asleep',bata:'child','dahan-dahan':'slowly, gently',pagod:'tired',mahal:'love; also: expensive',namin:'we, our',
bili:'buy',sariwa:'fresh',ilan:'how many',nga:'indeed',ilang:'how many',kilo:'kilo',malambot:'tender, soft',karne:'meat',bumalik:'come back',ha:'(okay?)','tulong-tulong':'helping each other',kumusta:'how is, how are',lola:'grandmother',malapit:'near',pista:'fiesta',upo:'sit',muna:'first, for now',matanda:'old',naaalala:'remember','mag-aral':'study',pangalan:'name',magaling:'very good',ulitin:'repeat',bayad:'payment',sukli:'change',kinse:'fifteen',nandito:'here',sige:'okay, go ahead',libre:'free',tawad:'discount',yan:'that',iyo:'you',aso:'dog',pusa:'cat',kambing:'goat',itik:'duck',biik:'piglet',tsinelas:'slipper',lata:'can',laro:'play, game',hila:'pull',iyon:'that',daw:'they say',sarado:'closed',sakay:'ride',natin:'us, our',tahimik:'quiet',ganda:'beauty',maganda:'beautiful',daming:'so many',dito:'here'};
// a neighbor asks for help (bayanihan), and pasalubong. [Tagalog, English]
export const PAKI={
kubo:['Tao po! Ililipat namin ang kubo ko. Puwede ka bang tumulong?','Anybody home? We are moving my nipa hut. Can you help?'],
ani:['Tao po! Aani kami ng gulay ngayon. Puwede ka bang tumulong?','Anybody home? We are harvesting vegetables today. Can you help?'],
bakod:['Tao po! Sira ang bakod ng barangay. Puwede ka bang tumulong?','Anybody home? The barangay fence is broken. Can you help?']};
export const SAGOT_TULONG={oo:['Opo, tutulong po ako.','yes, I will help'],mamaya:['Babalik po ako.','I will come back'],hindi:['Pasensya na po, hindi po ako puwede.','sorry, I cannot'],
ayos:['Walang problema. Sa susunod na lang.','No problem. Next time, then.'],salamat:['Salamat sa tulong! Ang bait mo.','Thank you for helping! You are so kind.'],hintay:['Sige, hihintayin ka namin.','Okay, we will wait for you.']};
export const PASA={alay:['Pasalubong po!','I brought you something!'],anuman:['Walang anuman po.','you are welcome'],
kabibe:['Ang ganda ng kabibe! Salamat.','What a pretty shell! Thank you.'],pandesal:['Uy, mainit pa ang pandesal! Salamat.','Oh, the pandesal is still warm! Thank you.'],
iba:['Nag-abala ka pa. Salamat!','You went to the trouble. Thank you!'],naalala:['Naalala mo ako. Ang bait mo.','You remembered me. You are so kind.']};
// cooking: Lola asks for one ingredient at a time, and corrects kindly (k = an ITEMS key). Voice files: audio/tl
export const ILAGAY=k=>'Ilagay ang '+ITEMS[k][0].toLowerCase()+'.';
export const HINDI=k=>'Hindi iyan. Ito ang '+ITEMS[k][0].toLowerCase()+'.';
// the kwaderno: id:[word, meaning, who teaches it]. Ingredients are added from data.js
export const W={dito:['Dito','here','andres'],sama:['Sama','come along, join','andres'],hangin:['Hangin','wind, breeze','lola'],ilaw:['Ilaw','light, lamp','lola'],hiling:['Hiling','wish','lola'],palamuti:['Palamuti','decoration','lola'],karpintero:['Karpintero','carpenter','lola'],tindahan:['Tindahan','store, shop','lola'],gawa:['Gawa','make, build','lola'],ganda:['Ganda','beauty, pretty','lola'],apo:['Apo','grandchild','lola'],kain:['Kain','eat','lola'],opo:['Opo','yes, with respect','lola'],halika:['Halika','come here','lola'],amihan:['Amihan','the cool, dry months, when the wind blows from the north-east','lola'],'tag-init':['Tag-init','the hot, dry months (init: heat)','lola'],'tag-ulan':['Tag-ulan','the rainy months (ulan: rain)','lola'],mano:['Mano','hand: “Mano po” asks an elder for a blessing','lola'],salamat:['Salamat','thank you','lola'],pakikuha:['Pakikuha','please get','lola'],kailangan:['Kailangan','need','lola'],dalhan:['Dalhan','bring to','lola'],isa:['Isa','one','lola'],dalawa:['Dalawa','two','lola'],tatlo:['Tatlo','three','lola'],halaman:['Halaman','plants','lola'],damo:['Damo','grass, weeds','lola'],kalabaw:['Kalabaw','water buffalo','lola'],sakay:['Sakay','ride','lola'],luto:['Luto','cook','lola'],tulong:['Tulong','help','lola'],
magkano:['Magkano','how much','nena'],mura:['Mura','cheap','nena'],barya:['Barya','small change','nena'],wala:['Wala','none','nena'],suki:['Suki','favorite regular customer','nena'],
para:['Para po','stop here, please','dong'],ingat:['Ingat','take care','dong'],daan:['Daan','road','dong'],malayo:['Malayo','far','dong'],bayan:['Bayan','town','dong'],
isda:['Isda','fish','ben'],marami:['Marami','many','ben'],gusto:['Gusto','want, like','ben'],busog:['Busog','full, not hungry','ben'],maaga:['Maaga','early','ben'],bukas:['Bukas','tomorrow','ben'],
tulog:['Tulog','asleep','liza'],bata:['Bata','child','liza'],pagod:['Pagod','tired','liza'],mahal:['Mahal','love; also: expensive','liza'],
aso:['Aso','dog','andres'],pusa:['Pusa','cat','joy'],itik:['Itik','duck','ben'],biik:['Biik','piglet','tonyo'],kambing:['Kambing','goat','puring'],tupa:['Tupa','sheep','puring'],gatasan:['Gatasan','to milk (an animal)','puring'],gupitan:['Gupitan','to cut, to shear','puring'],hila:['Hila','pull','ben'],laro:['Laro','play, game','andres'],tsinelas:['Tsinelas','slipper','joy'],lata:['Lata','can (tin)','joy'],
bayad:['Bayad','payment','dong'],sukli:['Sukli','your change','dong'],
bili:['Bili','buy','puring'],sariwa:['Sariwa','fresh','puring'],ilan:['Ilan','how many','puring'],tawad:['Tawad','discount','puring'],
kilo:['Kilo','kilo','tonyo'],kalahati:['Kalahati','half','tonyo'],karne:['Karne','meat','tonyo'],balik:['Balik','come back','tonyo'],
kumusta:['Kumusta','how are you','rey'],mabuti:['Mabuti','well, fine','rey'],malapit:['Malapit','near','rey'],pista:['Pista','fiesta','rey'],
upo:['Upo','sit','andres'],matanda:['Matanda','old','andres'],alala:['Alala','remember','andres'],kuwento:['Kuwento','story','andres'],
aral:['Aral','study','joy'],pangalan:['Pangalan','name','joy'],magaling:['Magaling','very good','joy'],ulit:['Ulit','again','joy'],
dagat:['Dagat','sea','kai'],alon:['Alon','wave','kai'],taas:['Taas','up','kai'],baba:['Baba','down','kai'],kaliwa:['Kaliwa','left','kai'],gitna:['Gitna','middle','kai'],kanan:['Kanan','right','kai'],talon:['Talon','jump; also: waterfall','kai'],dilaw:['Dilaw','yellow','kai'],asul:['Asul','blue','kai'],pula:['Pula','red','kai']};
// what Kai calls from the beach, the boards, and the sign about today's waves
export const TAWAG=[['Taas','up'],['Gitna','middle'],['Baba','down'],['Kaliwa','left'],['Kanan','right']],TABLA=[['Dilaw','yellow'],['Asul','blue'],['Pula','red']],ALON=[['Maliit','small','Maliit ang alon: small waves today. Slow and easy.'],['Sakto','good','Sakto ang alon: the waves are just right today.'],['Malaki','big','Malaki ang alon: big waves today! More kabibe for you.']];
for(const k in ENG)if(ITEMS[k]){D[k]=D[k]||ENG[k];W[k]=W[k]||[ITEMS[k][0],ENG[k],'lola'];}
// ---- the gubat: [name, meaning, a sentence, what it means]
export const LIGAW={unggoy:['Unggoy','monkey','Nasa puno ang unggoy.','The monkey is in the tree.'],usa:['Usa','deer','Mabilis ang usa.','The deer is fast.'],kalaw:['Kalaw','hornbill','Lumilipad ang kalaw.','The hornbill is flying.'],palaka:['Palaka','frog','Tumatalon ang palaka.','The frog is jumping.'],bayawak:['Bayawak','monitor lizard','Mahaba ang buntot|tail niya.','Its tail is long.'],tarsier:['Tarsier','tarsier','Malaki ang mga mata niya.','Its eyes are big.'],kuwago:['Kuwago','owl','Tahimik ang kuwago.','The owl is quiet.'],paniki:['Paniki','bat','Gising ang paniki sa gabi|night.','The bat is awake at night.']};
// who comes out at night: [name, what it is, what to do]
export const NILALANG={ramo:['Baboy-ramo','wild pig','It stops, then runs at you in a straight line. Step out of the red line. Then tap it to swing your walis (broom).'],duw:['Duwende','little forest spirit','It runs off with your kahoy. Say “Tabi-tabi po!” It means “excuse me, passing by”. Polite words make it give everything back.'],kapre:['Kapre','giant of the trees','Too big to chase away. It does not like light. Light an apoy (fire) and stay beside it.']};
// what you hear when you walk into the gubat at night, one for each level
export const GABI_HINT=[['Tahimik ang gubat ngayong gabi.','The forest is quiet tonight. Only the fireflies are out.'],['May gising sa gubat ngayong gabi.','Something is awake in the forest tonight. One or two at a time.'],['Maingay ang gubat ngayong gabi!','The forest is wild tonight: more of them, and faster. The road home is always safe.']];
// the parts of the forest, from the top
export const LUGAR_G={kweba:['Kweba','the cave. The most bato is here.'],loob:['Loob ng gubat','deep in the forest. Look for kawayan and pulot.'],gilid:['Gilid ng gubat','the edge of the forest. Easy kahoy.']};
Object.assign(D,{nasa:'is in, is on',puno:'tree',mabilis:'fast',lumilipad:'flying',tumatalon:'jumping',mahaba:'long',buntot:'tail, oxtail',niya:'its, his or her',malaki:'big',mata:'eye',gising:'awake','tabi-tabi':'excuse me, passing by',dahan:'slow',huwag:'do not',gumalaw:'move',takbo:'run',gubat:'forest'});
for(const k in LIGAW){D[k]=LIGAW[k][1];W[k]=[LIGAW[k][0],LIGAW[k][1],'gubat'];}
Object.assign(W,{gubat:['Gubat','forest','gubat'],tabi:['Tabi-tabi po','excuse me, passing by','gubat'],apoy:['Apoy','fire','gubat'],takbo:['Takbo','run','gubat']});
// the tool belt: [id, Tagalog, what it does, the jobs it does]
export const TOOLS=[['kamay','Kamay','hand',['pick','egg','lift']],['asarol','Asarol','dig',['dig']],['binhi','Binhi','plant',['plant']],['tubig','Tubig','water',['water']],['itak','Itak','clear',['cut','chop','break','pull']],['palamuti','Palamuti','decorate',[]]];
Object.assign(D,{'mag-basketbol':'to play basketball',marunong:'know how',nandiyan:'there',pala:'(surprise)','na-miss':'missed',tagal:'long time',tanghalian:'lunch',tanghali:'noon',merienda:'afternoon snack',hanggang:'until',pahinga:'rest',duyan:'hammock',init:'hot'});
// what is said when you rest in the duyan, and when you come back: [Tagalog, English]
export const DUYAN={ask:['[Ang init! Pahinga muna.]','So hot! Rest for now.'],cool:['[Pahinga muna.]','Rest for now.'],tanghali:['[Tanghalian na!]','Lunch is ready!','Lola brings rice and fried fish.'],merienda:['[Merienda na!]','Snack time!','Lola brings turon, still warm.'],gabi:['[Gabi|evening na, apo.]','It is evening, dear.','Lola is lighting the kalan for hapunan.']};
// version 147: kumusta ngayon. What a neighbor says when you ask how they are. It fits today: a birthday, the dish you brought, what was built,
// a big day, the rain, the season, the hour. situation: [[Tagalog, English, [[your reply, their answer], ...]], ...]
export const KUMUSTA={
kaarawan:[['[Kaarawan ko ngayon!]','It is my birthday today!',[['maligaya','salamat'],['talaga','oo']]]],
kanina:[['[Salamat sa ulam kanina!]','Thank you for the dish earlier!',[['walang','luto'],['mabuti','luto']]]],
kahapon:[['[Ang sarap ng ulam mo kahapon!]','Your dish yesterday was delicious!',[['salamat','luto'],['talaga','oo']]]],
gawa:[['[Ang ganda na ng bukid mo!]','Your farm is beautiful now!',[['salamat','sipag'],['talaga','oo']]]],
tampok:[['[Masaya ang araw na ito!]','This is a happy day!',[['oonga','kita'],['masaya','kita']]]],
handaan:[['[May handaan bukas!]','There is a feast tomorrow!',[['oonga','kita'],['talaga','oo']]]],
pista:[['[Malapit na ang pista!]','The fiesta is near!',[['oonga','kita'],['masaya','kita']]]],
pasko:[['[Malapit na ang Pasko!]','Christmas is near!',[['oonga','kita'],['masaya','kita']]]],
flores:[['[May bulaklak sa simbahan ngayon!]','There are flowers at the church today!',[['oonga','kita'],['masaya','kita']]]],
floresbukas:[['[May bulaklak sa simbahan bukas!]','There will be flowers at the church tomorrow!',[['oonga','kita'],['talaga','oo']]]],
bagongtaon:[['[Manigong Bagong Taon!]','Happy New Year!',[['manigo','salamat'],['masaya','salamat']]]],
ulan:[['[Umuulan na naman!]','It is raining again!',[['oonga','payong'],['ingat','ingat']]],['[Ang lakas ng ulan!]','The rain is so strong!',[['oonga','payong'],['ingat','ingat']]],['[Basa ang daan ngayon.]','The road is wet today.',[['oonga','ingat'],['ingat','ingat']]]],
init:[['[Ang init ngayon!]','It is so hot today!',[['oonga','tubig'],['pahinga','salamat']]],['[Mainit ang araw ngayon.]','The sun is hot today.',[['oonga','tubig'],['pahinga','salamat']]]],
lamig:[['[Malamig ang hangin ngayon.]','The wind is cool today.',[['oonga','oo'],['ingat','ingat']]]],
tagulan:[['[Baka umulan mamaya.]','It might rain later.',[['oonga','payong'],['ingat','ingat']]]],
umaga:[['[Maaga ka ngayon!]','You are early today!',[['opo','sipag'],['salamat','sipag']]]],
tanghali:[['[Kumain ka na ba?]','Have you eaten yet?',[['kumain','mabuti'],['hindipa','kain']]]],
gabi:[['[Gabi na. Umuwi ka na.]','It is late. Go home now.',[['opo','bukas'],['ingat','ingat']]]],
kahit:[['[Mabuti naman ako.]','I am fine.',[['mabuti','salamat'],['masaya','salamat']]],['[Medyo pagod ako ngayon.]','I am a little tired today.',[['pahinga','salamat'],['ingat','ingat']]],['[Masaya ako ngayon!]','I am happy today!',[['mabuti','salamat'],['talaga','oo']]]]};
// what you can answer, and what they say back: [Tagalog, English]
export const KUMUSTA_SAGOT={manigo:['Manigong Bagong Taon din po!','happy New Year to you too'],maligaya:['Maligayang kaarawan po!','happy birthday'],talaga:['Talaga po?','really?'],salamat:['Salamat po!','thank you'],walang:['Walang anuman po!','you are welcome'],oonga:['Oo nga po!','yes, it is true'],masaya:['Masaya po ako!','I am happy'],ingat:['Ingat po kayo!','take care'],pahinga:['Magpahinga po kayo.','please rest'],opo:['Opo!','yes'],kumain:['Opo, kumain na po.','yes, I have eaten'],hindipa:['Hindi pa po.','not yet'],mabuti:['Mabuti naman po!','that is good']};
export const KUMUSTA_TUGON={salamat:['[Salamat, ha!]','Thank you!'],oo:['[Oo, totoo!]','Yes, it is true!'],luto:['[Magluto ka ulit, ha!]','Cook again, okay!'],sipag:['[Ang sipag mo talaga!]','You really work hard!'],kita:['[Magkita tayo doon!]','Let us see each other there!'],payong:['[Magdala ka ng payong!]','Bring an umbrella!'],ingat:['[Ingat ka rin!]','You take care too!'],tubig:['[Uminom ka ng tubig!]','Drink some water!'],kain:['[Kumain ka muna!]','Eat first!'],mabuti:['[Mabuti kung ganoon!]','That is good, then!'],bukas:['[Sige, hanggang bukas!]','Okay, until tomorrow!']};
Object.assign(D,{bulaklak:'flowers',simbahan:'church',manigong:'prosperous and happy (a new year)',taon:'year',tumalon:'jump',tumangkad:'grow taller','mag-alay':'let us offer, to offer',reyna:'queen',elena:'Elena, a name',tatalon:'will jump',ganda:'beauty, beautiful'});
Object.assign(D,{kaarawan:'birthday',sarap:'delicious, so good',kahapon:'yesterday',handaan:'feast',pasko:'Christmas',ulan:'rain',basa:'wet',umulan:'to rain',mamaya:'later',medyo:'a little, somewhat',totoo:'true',sipag:'hard work',talaga:'really',magkita:'to see each other',doon:'there',magdala:'to bring',payong:'umbrella',uminom:'to drink',magpahinga:'to rest'});
// version 145: pabaon ni Lola. One small thing and one sentence each real day: [what, how many, Tagalog, English]. No day is counted, and a day away costs nothing
export const PABAON=[
['pandesal',2,'[Kumain ka muna, apo.]','Eat first, grandchild.'],
['s_kamatis',2,'[Magtanim tayo ngayon, apo.]','Let us plant today, grandchild.'],
['itlog',2,'[Sariwa ang itlog ngayon.]','The eggs are fresh today.'],
['piso',20,'[Pambili mo ng merienda.]','For you to buy a snack.'],
['kanin',1,'[Mainit pa ang kanin.]','The rice is still warm.'],
['s_kangkong',2,'[Diligan mo ang mga halaman.]','Water the plants.'],
['mangga',1,'[Matamis ang mangga ngayon.]','The mango is sweet today.'],
['s_bawang',2,'[Mahal kita, apo.]','I love you, grandchild.'],
['darak',2,'[Pakainin mo ang mga manok.]','Feed the chickens.'],
['niyog',1,'[Mag-ingat ka sa daan.]','Take care on the road.'],
['pandesal',2,'[Masaya ako at nandito ka.]','I am happy that you are here.'],
['kamatis',2,'[Salamat sa tulong mo, apo.]','Thank you for your help, grandchild.'],
['itlog',1,'[Dahan-dahan lang, apo.]','Take it slowly, grandchild.'],
['kanin',1,'[Magandang araw sa iyo, apo.]','A good day to you, grandchild.']];
Object.assign(D,{pabaon:'something packed for you to take along',diligan:'to water',pambili:'money to buy with',matamis:'sweet','mag-ingat':'take care'});
export const BALIK=[['[Nandiyan ka na pala!]','Oh, there you are!'],['[Na-miss ka namin!]','We missed you!'],['[Ang tagal mo, apo!]','You took so long, dear!']];
Object.assign(W,{kamay:['Kamay','hand','lola'],asarol:['Asarol','hoe','lola'],binhi:['Binhi','seeds','lola'],tubig:['Tubig','water','lola'],itak:['Itak','big farm knife','lola']});
export const TEACH={celia:'Ma’am Celia taught you at school',gubat:'You learned it in the gubat',lola:'Lola teaches food, work and respect',nena:'Aling Nena teaches buying and money',dong:'Kuya Dong teaches getting around',ben:'Mang Ben teaches fish and time',liza:'Ate Liza teaches family and feelings',puring:'Aling Puring teaches the market',tonyo:'Mang Tonyo teaches amounts',rey:'Kapitan Rey teaches how to greet',andres:'Lolo Andres teaches time and memory',joy:'Teacher Joy teaches school words',kai:'Kai teaches the sea, colors and left and right'};
export const NUM=['','isang','dalawang','tatlong'],NUMW=['','isa','dalawa','tatlo'],NUME=['','one','two','three'];
// ways to ask for things: [Tagalog, English, word]
export const ASK=[['Pakikuha ng','Please get','pakikuha'],['Kailangan ko ng','I need','kailangan'],['Dalhan mo ako ng','Bring me','dalhan']];
export const BRING=['kangkong','kamatis','talong','sitaw','labanos','gabi','sibuyas','bawang','luya','palay','itlog','malunggay','sampalok','niyog','papaya','mangga','kahoy','bato'];
// jobs: s = what the game counts, n = how many
export const JOB={
dilig:{t:'Pakidiligan mo ang mga halaman.',e:'Please water the plants.',s:'water',n:3,w:['halaman']},
damo:{t:'Bunutin mo ang mga damo.',e:'Pull out the weeds.',s:'weed',n:3,w:['damo']},
manok:{t:'Pakainin mo ang mga manok.',e:'Feed the chickens.',s:'feed',n:1,w:['manok']},
kalabaw:{t:'Himasin mo ang kalabaw.',e:'Pet the kalabaw.',s:'pet',n:1,w:['kalabaw']},
kanin:{t:'Magluto ka ng kanin.',e:'Cook some rice.',s:'rice',n:1,w:['luto','kanin']},
bayo:{t:'Tulungan mo akong magbayo.',e:'Help me pound rice.',s:'bayo',n:1,w:['tulong']}};
// what the neighbors teach, one each visit. r = replies [Tagalog, English, words used]; a = their answer
export const LESSON={
nena:[
{l:'Magandang araw! Ano ang bibilhin mo?',e:'Good day! What will you buy?',w:['magkano','mura'],r:[['Magkano po ito?','How much is this?',['magkano']],['Tumitingin lang po.','Just looking.',[]]],a:'Mura lang!',ae:'It is cheap!'},
{l:'May barya ka ba?',e:'Do you have small change?',w:['barya','wala'],r:[['Opo, mayroon po.','Yes, I have some.',['opo','barya']],['Wala po.','I have none.',['wala']]],a:'Salamat, apo.',ae:'Thank you, dear.'},
{l:'Salamat, suki!',e:'Thank you, my favorite customer!',w:['suki','salamat'],r:[['Salamat din po!','Thank you too!',['salamat','suki']]]}],
dong:[
{l:'Para po!',e:'Stop here, please! You call this out to get off the jeepney.',w:['para'],r:[['Para po!','Stop here, please!',['para']]],a:'Ang galing!',ae:'Very good!'},
{l:'Ingat ka sa daan.',e:'Take care on the road.',w:['ingat','daan'],r:[['Ingat din po kayo.','You take care too.',['ingat']]]},
{l:'Malayo ang bayan.',e:'The town is far.',w:['malayo','bayan'],r:[['Sasama po ako!','I will come along!',['bayan']]]}],
ben:[
{l:'Maraming isda ngayon!',e:'Many fish today!',w:['marami','isda'],r:[['Ang galing po!','Amazing!',['isda']]]},
{l:'Gusto mo ba ng isda?',e:'Do you want some fish?',w:['gusto','busog'],r:[['Opo, gusto ko po.','Yes, I would like some.',['opo','gusto']],['Busog pa po ako.','I am still full.',['busog']]]},
{l:'Maaga akong aalis bukas.',e:'I leave early tomorrow.',w:['maaga','bukas'],r:[['Ingat po kayo.','Take care.',['ingat']]]}],
liza:[
{l:'Tulog na ang bata.',e:'The child is asleep now.',w:['tulog','bata'],r:[['Dahan-dahan po.','Gently, quietly.',['bata']]]},
{l:'Pagod ka na ba?',e:'Are you tired now?',w:['pagod'],r:[['Opo, pagod na po.','Yes, I am tired.',['opo','pagod']],['Hindi pa po.','Not yet.',['pagod']]]},
{l:'Mahal ka namin.',e:'We love you.',w:['mahal'],r:[['Mahal ko rin po kayo.','I love you too.',['mahal']]]}],
puring:[
{l:'Bili na, sariwa ito!',e:'Buy now, this is fresh!',w:['bili','sariwa'],r:[['Sariwa nga po!','It really is fresh!',['sariwa']]]},
{l:'Ilan ang gusto mo?',e:'How many do you want?',w:['ilan'],r:[['Dalawa po.','Two, please.',['dalawa','ilan']],['Isa lang po.','Just one, please.',['isa','ilan']]]},
{l:'Mahal|expensive ang kamatis ngayon.',e:'Tomatoes are expensive today. Mahal means both love and expensive!',w:['kamatis','mahal'],r:[['Ang mahal nga po!','So expensive!',['mahal']]]}],
tonyo:[
{l:'Ilang kilo?',e:'How many kilos?',w:['kilo','kalahati'],r:[['Isang kilo po.','One kilo, please.',['isa','kilo']],['Kalahati lang po.','Just half, please.',['kalahati']]]},
{l:'Malambot ang karne ko.',e:'My meat is tender.',w:['karne'],r:[['Masarap po iyan!','That must be delicious!',['karne']]]},
{l:'Bumalik ka, ha?',e:'Come back, okay?',w:['balik'],r:[['Opo, babalik po ako.','Yes, I will come back.',['opo','balik']]]}],
rey:[
{l:'Tulong-tulong tayo.',e:'Let us all help each other.',w:['tulong'],r:[['Opo, tutulong po ako.','Yes, I will help.',['opo','tulong']]]},
{l:'Kumusta ang lola mo?',e:'How is your Lola?',w:['kumusta','mabuti'],r:[['Mabuti po siya.','She is well.',['mabuti','kumusta']]]},
{l:'Malapit na ang pista.',e:'The fiesta is near.',w:['malapit','pista'],r:[['Magluluto po ako!','I will cook!',['luto','pista']]]}],
andres:[
{l:'Upo ka muna, apo.',e:'Sit for a while, grandchild.',w:['upo'],r:[['Salamat po.','Thank you.',['salamat','upo']]]},
{l:'Matanda na ako.',e:'I am old now.',w:['matanda'],r:[['Bata pa po kayo!','You are still young!',['bata','matanda']]]},
{l:'Naaalala ko ang lola mo.',e:'I remember your Lola.',w:['alala','kuwento'],r:[['Kuwento po kayo!','Tell me a story!',['kuwento','alala']]]}],
joy:[
{l:'Mag-aral tayo!',e:'Let us study!',w:['aral'],r:[['Opo, Ma’am!','Yes, Ma’am!',['opo','aral']]]},
{l:'Ano ang pangalan mo?',e:'What is your name?',w:['pangalan'],r:[['Apo po ako ni Lola.','I am Lola’s grandchild.',['apo','pangalan']]]},
{l:'Magaling! Ulitin mo.',e:'Very good! Say it again.',w:['magaling','ulit'],r:[['Magaling!','Very good!',['magaling','ulit']]]}],
kai:[
{l:'Gusto mo ba ang dagat?',e:'Do you like the sea?',w:['dagat'],r:[['Oo, gusto ko!','Yes, I like it!',['dagat','gusto']]]},
{l:'Kaliwa, gitna, kanan!',e:'Left, middle, right!',w:['kaliwa','gitna','kanan'],r:[['Kaliwa, gitna, kanan!','Left, middle, right!',['kaliwa','gitna','kanan']]]},
{l:'Malaki ang alon. Talon!',e:'The wave is big. Jump!',w:['alon','talon'],r:[['Sige, talon!','Okay, jump!',['alon','talon']]]}]};
// said on the jeepney and around the bayan: [Tagalog, English]
export const RIDE={start:['Bayad muna, apo.','Pay first, dear.'],kinse:['Kinse lang.','Only fifteen.'],abot:['Bayad daw po!','Payment, they say!'],sukli:['Sukli mo, apo.','Your change, dear.'],libre:['Sige, libre ka ngayon.','Okay, you ride free today.'],tulay:['Ang ganda ng bayan natin.','Our town is beautiful.'],malayo:['Malayo pa, apo.','It is still far, dear.'],dito:['Nandito na tayo.','We are here now.'],ingat:['Ingat ka, apo!','Take care, dear!']};
export const AMPON=k=>['Sa iyo na ang '+k+'.','The '+{aso:'dog',pusa:'cat',itik:'duck',biik:'piglet',kambing:'goat',tupa:'sheep'}[k]+' is yours now.'];
export const SIGN={simbahan:['Tahimik dito.','It is quiet here.'],sarado:['Sarado po.','It is closed.'],damo:['Ang daming damo!','So many weeds!']};
// version 149: asking for a discount. Each time one polite way and two that are not, in any order: [Tagalog, English]
export const TAWAD={magalang:[['May tawad po ba?','is there a discount?'],['Puwede po bang tumawad?','may I ask for a lower price?'],['Wala na po bang bawas?','can it not be a little less?']],bastos:[['Ang mahal naman!','that is so expensive!'],['Sobrang mahal!','way too expensive!'],['Bawasan mo na!','just make it lower!'],['Mahal iyan!','that is expensive!']]};
Object.assign(D,{bawas:'less, taken off',sobrang:'too much, very',bawasan:'to make less'});
export const HAGGLE={nice:['Sige, para|for sa suki!','Okay, for my favorite customer!'],no:['Mura na iyan, apo.','That is already cheap, dear.']};
export const LEVEL=[['More English','English is always shown.'],['Halo-halo','Tagalog first. Tap a word, or Ano po?, for help.'],['Tagalog','No English unless you ask for it.']];
export const greet=m=>'[Magandang '+(m<720?'umaga':m<1080?'hapon':'gabi|evening')+', apo!]';
// ---- Usap: after their three lessons, each neighbor asks something and you build the answer, word by word.
// l = the question, e = its meaning, m = what you want to say, s = the words in order [Tagalog, meaning], w = words that grow in the kwaderno,
// o = other right orders, as places in s
const U=(l,e,m,s,w,o)=>({l,e,m,s:s.split(' / ').map(q=>q.split('=')),w:w.split(' ').filter(Boolean),...(o?{o}:{})});
export const USAP={
nena:[
U('Ano ang gusto mo?','What do you want?','I want tomatoes, please.','Gusto=want / ko=I / po=respect / ng=(links) / kamatis=tomato','gusto kamatis'),
U('Ilan ang kailangan mo?','How many do you need?','I need three, please.','Tatlo=three / po=respect / ang=the / kailangan=need / ko=I','tatlo kailangan ilan'),
U('Kumusta ang Lola mo?','How is your Lola?','My Lola is well.','Mabuti=well / po=respect / ang=the / Lola=Lola / ko=my','mabuti kumusta'),
U('Saan ka pupunta?','Where are you going?','I am going to the town.','Pupunta=will go / po=respect / ako=I / sa=to / bayan=town','bayan'),
U('May itlog ka ba?','Do you have eggs?','Yes, I have many eggs.','Opo,=yes / marami=many / po=respect / akong=I / itlog=egg','opo marami itlog')],
dong:[
U('Sasakay ka ba?','Will you ride?','Yes, I will ride.','Opo,=yes / sasakay=will ride / po=respect / ako=I','opo'),
U('Saan ka bababa?','Where will you get off?','I will get off at the market.','Bababa=will get off / po=respect / ako=I / sa=at / palengke=market',''),
U('Sino ang kasama mo?','Who is with you?','Lola is with me.','Kasama=with / ko=me / po=respect / si=(a name) / Lola=Lola',''),
U('Malayo ba ang bukid ninyo?','Is your farm far?','The farm is quite close.','Malapit=near / lang=just / po=respect / ang=the / bukid=farm','malapit malayo'),
U('Bakit ka nagmamadali?','Why are you in a hurry?','We have a guest later.','May=have / bisita=guest / po=respect / kami=we / mamaya=later','')],
ben:[
U('Nasaan ang Lola mo?','Where is your Lola?','Lola is in the kitchen.','Nasa=is in / kusina=kitchen / po=respect / si=(a name) / Lola=Lola',''),
U('Marunong ka bang mangisda?','Do you know how to fish?','Yes, I know how to fish.','Opo,=yes / marunong=know how / po=respect / akong=I / mangisda=to fish','opo isda'),
U('Ano ang nahuli mo?','What did you catch?','I caught a big fish.','Malaking=big / isda=fish / po=respect / ang=the / nahuli=caught / ko=I','isda'),
U('Umuulan ba sa bukid?','Is it raining at the farm?','Yes, the rain is strong there.','Opo,=yes / malakas=strong / ang=the / ulan=rain / doon=there','opo'),
U('Kailan ka babalik?','When will you come back?','I will come back in the morning.','Babalik=will come back / po=respect / ako=I / sa=in / umaga=morning','balik')],
liza:[
U('Kumain ka na ba?','Have you eaten yet?','I ate at home already.','Kumain=ate / na=already / po=respect / ako=I / sa=at / bahay=home','kain'),
U('Pagod ka ba?','Are you tired?','I am a little tired today.','Medyo=a little / pagod=tired / po=respect / ako=I / ngayon=today','pagod'),
U('Ano ang ginawa mo kanina?','What did you do earlier?','I watered plants.','Nagdilig=watered / po=respect / ako=I / ng=(links) / halaman=plants','halaman tubig'),
U('Sino ang nagturo sa iyo?','Who taught you?','Lola taught me.','Si=(a name) / Lola=Lola / po=respect / ang=the one who / nagturo=taught','aral'),
U('Masaya ka ba rito?','Are you happy here?','I am very happy here.','Masayang-masaya=very happy / po=respect / ako=I / rito=here','')],
puring:[
U('Ano ang dala mo?','What did you bring?','I brought vegetables.','May=have / dala=brought / po=respect / akong=I / gulay=vegetables',''),
U('Sariwa ba ang ani mo?','Is your harvest fresh?','My harvest is fresh.','Sariwa=fresh / po=respect / ang=the / ani=harvest / ko=my','sariwa'),
U('Ilang kilo ang bibilhin mo?','How many kilos will you buy?','I will buy two kilos.','Dalawang=two / kilo=kilo / po=respect / ang=the / bibilhin=will buy / ko=I','kilo dalawa bili'),
U('Mahal|expensive ba ang talong?','Is the eggplant expensive?','No, the eggplant is cheap.','Hindi=no / po,=respect / mura=cheap / ang=the / talong=eggplant','mura talong'),
U('Kailan ka aani?','When will you harvest?','I will harvest tomorrow morning.','Aani=will harvest / po=respect / ako=I / bukas=tomorrow / ng=of / umaga=morning','bukas')],
tonyo:[
U('Ano ang lulutuin mo?','What will you cook?','I will cook adobo.','Magluluto=will cook / po=respect / ako=I / ng=(links) / adobo=adobo','luto'),
U('Para|for kanino ang karne?','Who is the meat for?','This is for the guest.','Para=for / po=respect / ito=this / sa=(to) / bisita=guest','karne'),
U('Masarap ba ang niluto mo?','Was your cooking good?','All our food was eaten.','Naubos=all gone / po=respect / ang=the / pagkain=food / namin=our','luto'),
U('Kaya mo bang buhatin ito?','Can you carry this?','I can do that.','Kaya=can do / ko=I / po=respect / iyan=that',''),
U('Nagustuhan ba ng Lola mo?','Did your Lola like it?','She liked what I cooked.','Nagustuhan=liked / po=respect / niya=she / ang=the / luto=cooking / ko=my','luto gusto',[[0,2,1,3,4,5]])],
rey:[
U('Kumusta ang bukid?','How is the farm?','The harvest is good now.','Maganda=good / po=respect / ang=the / ani=harvest / ngayon=now','kumusta'),
U('Pupunta ba kayo sa pista?','Will you all go to the fiesta?','Yes, Lola and I will go.','Opo,=yes / pupunta=will go / po=respect / kami=we / ni=(with) / Lola=Lola','opo pista'),
U('Ano ang maitutulong mo?','What can you help with?','I will bring food.','Magdadala=will bring / po=respect / ako=I / ng=(links) / pagkain=food','tulong'),
U('Sino ang mga kaibigan mo rito?','Who are your friends here?','You are all my friends.','Kaibigan=friend / ko=my / po=respect / kayong=you / lahat=all',''),
U('Bakit ka umuwi?','Why did you come home?','I came home for Lola.','Umuwi=came home / po=respect / ako=I / para=for / kay=(to) / Lola=Lola','')],
andres:[
U('Babalik ka ba bukas?','Will you come back tomorrow?','Yes, I will come back tomorrow.','Opo,=yes / babalik=will come back / po=respect / ako=I / bukas=tomorrow','opo balik bukas',[[0,4,2,3,1]]),
U('Gusto mo ba ng kuwento?','Do you want a story?','I want to listen.','Gusto=want / ko=I / pong=respect / makinig=to listen','gusto kuwento'),
U('Sino ang nagturo sa iyo ng sungka?','Who taught you sungka?','You taught me.','Tinuruan=taught / po=respect / ninyo=you / ako=me','aral laro'),
U('Ano ang naaalala mo sa Amerika?','What do you remember about America?','I remember my friends.','Naaalala=remember / ko=I / po=respect / ang=the / mga=(more than one) / kaibigan=friend / ko=my','alala'),
U('Ano ang paborito mong ulam?','What is your favorite dish?','My favorite is paksiw.','Paborito=favorite / ko=my / po=respect / ang=the / paksiw=paksiw','')],
joy:[
U('Ano ang niluluto mo?','What are you cooking?','I am cooking sinigang.','Nagluluto=cooking / po=respect / ako=I / ng=(links) / sinigang=sinigang','luto'),
U('Marami ba kayong manok?','Do you have many chickens?','We have many chickens.','Marami=many / po=respect / kaming=we / manok=chicken','marami manok'),
U('Ano ang ginawa mo kagabi?','What did you do last night?','I studied Tagalog.','Nag-aral=studied / po=respect / ako=I / ng=(links) / Tagalog=Tagalog','aral'),
U('Ano ang ginagawa ng mga bata?','What are the children doing?','The children are playing.','Naglalaro=playing / po=respect / ang=the / mga=(more than one) / bata=child','laro bata'),
U('Sino ang magaling?','Who is good at this?','We are all very good.','Magaling=very good / po=respect / kaming=we / lahat=all','magaling')],
kai:[
U('Ano ang gusto mo?','What do you want?','I want to surf.','Gusto=want / kong=I / mag-surf=to surf','gusto dagat'),
U('Nasaan ang alon?','Where is the wave?','The wave is on the left.','Nasa=is at / kaliwa=left / ang=the / alon=wave','alon kaliwa'),
U('Ano ang kulay ng tabla mo?','What color is your board?','My board is yellow.','Dilaw=yellow / ang=the / tabla=board / ko=my','dilaw'),
U('Pagod ka na ba?','Are you tired now?','I am not tired yet.','Hindi=not / pa=yet / ako=I / pagod=tired','pagod'),
U('Kumusta ang dagat?','How is the sea?','The sea is beautiful.','Maganda=beautiful / ang=the / dagat=sea','dagat')]};
// what the two helpers say, and a few words around the new things: [Tagalog, English]
export const TULONG={alok:['[Gusto po naming tumulong!]','We want to help!'],ako:['[Ako na po!]','Let me do it!'],tapos:['Tapos na po!','all done'],bukas:['[Bukas po ulit!]','Tomorrow again!']};
export const LISTA={una:'Three things for you, apo. Start with the one you like.',palit:'Not today? It goes to the back of my notebook. Nothing is lost.',tama:'[Ang galing mo!]',tawag:['[Tawagin mo na sila, apo.]','Call them now, dear.'],ganda:'Ang ganda! So pretty!'};
Object.assign(D,{kulay:'color',tabla:'board',kuwento:'story',marami:'many',gusto:'want, like',tumulong:'to help',naming:'we',ulit:'again',saan:'where',pupunta:'will go',sasakay:'will ride',bababa:'will get off',sino:'who',kasama:'with, together',bukid:'farm',ninyo:'your',bakit:'why',nagmamadali:'in a hurry',nasaan:'where is',mangisda:'to fish',nahuli:'caught',umuulan:'raining',kailan:'when',babalik:'will come back',ginawa:'did',kanina:'earlier',nagturo:'taught',masaya:'happy',rito:'here',dala:'brought',ani:'harvest',aani:'will harvest',lulutuin:'will cook',kanino:'for whom',masarap:'delicious',niluto:'cooked',kaya:'can do',buhatin:'carry',nagustuhan:'liked',maitutulong:'can help with',kaibigan:'friend',umuwi:'came home',sungka:'a shell game',amerika:'America',naaalala:'remember',paborito:'favorite',mong:'your',ulam:'the dish you eat with rice',niluluto:'cooking',kayong:'you all',kagabi:'last night',ginagawa:'doing',tawagin:'call',sila:'them',bibilhin:'will buy',talong:'eggplant',bang:'(makes it a question)'});
// version 54: Mang Isko and the bigger tindahan
Object.assign(D,{dami:'a lot, so many',nang:'already, now',bumibili:'buying, are buying',palakihin:'to make bigger',nagluluto:'cooking, are cooking',luto:'cooking, what you cook',tao:'people, person',kahon:'box, crate',kainin:'eat it',ibigay:'give it',ilagay:'put it'});

// version 68: hiring Totoy and Nene by the month
Object.assign(D,{naghahanap:'looking for',kami:'we',trabaho:'work, a job',buwan:'month'});

// how to count what Lola asks for, in English: [one, more]
export const BILANG={kangkong:['bunch of water spinach','bunches of water spinach'],kamatis:['tomato','tomatoes'],talong:['eggplant','eggplants'],sitaw:['bunch of long beans','bunches of long beans'],labanos:['radish','radishes'],gabi:['taro root','taro roots'],sibuyas:['onion','onions'],bawang:['head of garlic','heads of garlic'],luya:['piece of ginger','pieces of ginger'],palay:['bundle of rice plants','bundles of rice plants'],itlog:['egg','eggs'],malunggay:['bunch of moringa leaves','bunches of moringa leaves'],sampalok:['tamarind','tamarinds'],niyog:['coconut','coconuts'],papaya:['green papaya','green papayas'],mangga:['mango','mangoes'],kahoy:['piece of wood','pieces of wood'],bato:['stone','stones']};

// version 122: more words for tap-a-word. Every Tagalog word in a conversation can be tapped; these fill what D did not have (D wins where both have a word)
export const D2={"si":"(marks a person's name)","ni":"of (a person)","ay":"is, are","at":"and","ngayong":"this (time now)","sinigang":"sour soup","adobo":"meat stewed in soy and vinegar","adobong":"adobo of","maanghang":"spicy","pagandahin":"make it prettier","ampalaya":"bitter gourd","linggo":"week; Sunday","nagdidilig":"is watering","gagawin":"will do; a thing to do","cebu":"Cebu, an island","pritong":"fried","buko":"young coconut","kapeng":"coffee","gata":"coconut milk","tinola":"chicken ginger soup","paksiw":"fish stewed in vinegar","halo-halo":"shaved ice with mixed sweets","ube":"purple yam","pan":"bread","de":"of","coco":"coconut","siopao":"steamed filled bun","ising":"Ising (a name)","biko":"sweet sticky rice cake","binakol":"chicken soup in coconut water","maam":"ma'am","tapos":"then; finished","taga-amerika":"from America","anong":"what","oras":"time, hour","mahilig":"fond of","bente":"twenty","nararamdaman":"is feeling","magpuyat":"to stay up late","maynila":"Manila","mataas":"high, tall","unang":"first","dalaga":"young woman","sumayaw":"to dance","kung":"if","palagi":"always","malamig":"cold","pero":"but","ensalada":"salad","bagoong":"salty shrimp paste","tuyo":"dried fish; dry","sili":"chili","torta":"omelet","keso":"cheese","kare-kare":"peanut stew","lechon":"roast pig","minsan":"sometimes; once","aralin":"lesson","maingay":"noisy","magluluto":"will cook","loob":"inside","gilid":"side, edge","baka":"maybe; cow","buong":"whole","taga-saan":"from where","dalawampung":"twenty","sasabihin":"will say","mang":"(respectful title for an older man)","isko":"Isko (a name)","ikinagagalak":"glad, pleased","makilala":"to meet, to get to know","apat":"four","ugali":"habit, character","gumigising":"wakes up","araw-araw":"every day","matutulog":"will sleep","alas-sais":"six o'clock","sumama":"to come along","mangingisda":"fisherman; will go fishing","asukal":"sugar","heto":"here it is","susi":"key","malinis":"clean","natutulog":"is sleeping","pakisara":"please close","isasara":"will close","roon":"there","napakaganda":"very beautiful","kumanan":"turn right","taga-saang":"from which","taga-rito":"from here","masama":"bad","lalamunan":"throat","kang":"you","kalahating":"half","kaninang":"earlier (today)","tumawad":"to ask for a lower price","sabaw":"soup, broth","una":"first","nating":"our, we","kumukulo":"is boiling","ilalagay":"will put in","mantika":"cooking oil","lunes":"Monday","probinsiya":"province, the countryside","maligayang":"happy","plaza":"town square","gumagawa":"is making","disyembre":"December","handa":"ready; food for a feast","pansit":"noodles","mayon":"Mayon, a volcano","luzon":"Luzon, the big northern island","noong":"when (in the past)","panahon":"time, season, weather","lumang":"old","nangyari":"happened","alas-singko":"five o'clock","panoorin":"to watch","komedya":"comedy","kaunti":"a little","tinutugtog":"is being played (music)","kakanta":"will sing","ganoon":"like that","kawali":"frying pan","pumunta":"went; to go","nagluto":"cooked","kuya":"older brother","dong":"Dong (a name)","inumin":"a drink; to drink","humiga":"to lie down","lalagyan":"container; will put on","kita":"I ... you; earnings","bimpo":"small towel","magtatanim":"will plant","maamoy":"smelly; to smell","hinanap":"looked for","kinuha":"took","labas":"outside","binuksan":"opened","ngumiti":"smiled","lumabas":"went out","tokwa":"tofu","binagoongang":"cooked with shrimp paste","lutong":"cooked","toyomansi":"soy sauce with calamansi","sarciadong":"in tomato and egg sauce","ensaladang":"salad of","pandan":"pandan, a fragrant leaf","bigas":"uncooked rice","matapang":"strong; brave","pipino":"cucumber","aligue":"crab fat","puti":"white","sayote":"chayote","giniling":"ground meat","tortang":"omelet of","ginataang":"cooked in coconut milk","ginisang":"sauteed","hipon":"shrimp","bayabas":"guava","miso":"miso","leche":"milk","flan":"custard","pinipig":"toasted young rice","sago":"tapioca pearls","kare-kareng":"peanut stew of","sarsa":"sauce","lechong":"roast","bola-bola":"meatballs","asado":"sweet braised meat","pinirito":"fried","mas":"more","maasim":"sour","dahon":"leaf","kabuteng":"mushroom","latik":"toasted coconut curds","langka":"jackfruit","andres":"Andres (a name)","balon":"well","punlaan":"seedbed","balik-sigla":"bringing life back","bahay":"house","salu-salo":"a meal together, a party","lakas":"strength, energy","umupo":"to sit","pag-imbita":"inviting","itinanim":"was planted","ring":"also","aanihin":"will be harvested","lumingon":"to look back","pinanggalingan":"where one came from","makararating":"will arrive","paroroonan":"where one is going","kapag":"when, if","tiyaga":"patience, hard work","nilaga":"boiled meat soup","pag":"when, if","isinuksok":"tucked away, saved","madudukot":"can be pulled out","awa":"mercy","pagsasabi":"telling","tapat":"honest","pagsasama":"being together","maluwat":"long-lasting","buhay":"life","parang":"like, as if","gulong":"wheel","ibabaw":"on top","celia":"Celia (a name)","husay":"skill; how good","natapos":"finished","tuloy":"go on; come in","kuwaderno":"notebook","lapis":"pencil","mag-aaral":"student; will study","natuto":"learned","binasa":"read","natuwa":"was glad","marka":"mark, grade","matematika":"mathematics","sabi":"said","nagtanim":"planted","paaralan":"school","pong":"(polite word)","maging":"to become","guro":"teacher","paglaki":"when grown up","tuturuan":"will teach","ibang":"other, different","akin":"mine, to me","nito":"of this","sana":"I hope","makita":"to see","plasa":"town square",
// version 125: the words of the school sentences and the lunch orders
"alas-dose":"twelve o'clock","ayos":"fine, all right","bansang":"country","ben":"Ben (a name)","binabati":"congratulating","bumili":"to buy, bought","center":"center","health":"health","hinog":"ripe","jeep":"jeepney, shared ride","juice":"juice","kong":"I, my","mango":"mango","niyang":"she, he","o":"or","pagsusulit":"exam","pesos":"pesos","sariwang":"fresh","shake":"shake, a cold fruit drink","sinangag":"garlic fried rice","subukan":"try it","sumakay":"to ride","tinolang":"ginger soup of","yata":"maybe, it seems"};
for(const k in D2)if(!D[k])D[k]=D2[k];
