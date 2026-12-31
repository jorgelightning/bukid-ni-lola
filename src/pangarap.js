// Things to hope for: what you build, what the town rebuilds, birthdays, the scenes at 10 hearts, the jars and the fish.
// Only words and numbers here. The rules are in state.js and the screens in tahanan.js.
// ---- Pagandahin: built one after the other. p = price
export const PAGANDA=[
{id:'kusina',araw:1,w:'Tapos na ang kusina, apo!',n:'Dirty kitchen',e:'a kitchen outside',p:2000,b:'Cook 2 portions at once',how:'When you cook, you can make 2 portions of the same dish. Double the ingredients, the same time and lakas.',s:'Now the smoke stays outside, and you can cook 2 portions at once.'},
{id:'balon',araw:1,w:'Tapos na ang balon, apo! Malamig ang tubig.',n:'Balon',e:'a well',p:5000,b:'Watering takes no lakas',how:'Water every plant you have, and your lakas stays full.',s:'Your Lolo dug this one with his brothers. It only needed a roof and a bucket.'},
{id:'punlaan',araw:2,w:'Tapos na ang punlaan, apo! Magtanim na tayo.',n:'Punlaan',e:'a plant house',p:10000,b:'8 beds, grows any season',how:'It stands below the road, under the store. Every crop grows there, and the new season never withers it.',s:'Kamatis in the rains! The neighbors will talk.'},
{id:'bato',araw:2,w:'Tapos na ang bahay na bato, apo! Ang ganda!',n:'Bahay na bato',e:'a stone house',p:20000,b:'Dinner for up to 4 guests',how:'More guests come at once. One dish still feeds the whole table.',s:'This house was always too small for everyone I love. Not anymore.'}];
// Days Mang Isko's helpers need for the window store and for its longer shelf (the list above has its own, araw)
export const ARAW_TINDA={tinda:1,laki:1};
// ---- Balik-sigla: any 3 of the 5 gifts open it. piso = money, binhi = any seeds, a dish id = that dish, cooked
export const PROYEKTO={
pan:{n:'Panaderya',e:'bakery',who:'tonyo',w:'The oven is fine. It only needs people.',p:'2 hot pandesal at your door every morning, and harina (flour) to cook with.',ok:'The whole street smells like bread. People stop and talk again.',need:[['itlog',6],['gatas',3],['kahoy',10],['niyog',5],['piso',1500]]},
esk:{n:'School',e:'garden',who:'joy',w:'They want to learn to plant. Could they visit your farm?',p:'The children water 6 of your plants every morning.',ok:'Mine has a leaf! Mine has a leaf!',need:[['binhi',10],['kangkong',12],['talong',8],['bato',10],['piso',4000]]},
kort:{n:'Court',e:'liga nights',who:'rey',w:'No lights, no liga. No liga, no bayan.',p:'A basketball game every Martes and Sabado. Play, or sell food to the hungry teams.',ok:'The lights came on, and everyone cheered before the game even started.',need:[['kahoy',15],['bato',12],['sitaw',15],['adobo',4],['piso',8000]]},
salo:{n:'Salu-salo',e:'the feast',who:'lola',w:'One table. Everybody. I have wanted this since your Lolo was here.',p:'The story of coming home ends here, with one photo to keep. The farm goes on.',ok:'Lola looked at the long table and said nothing. She only held your hand.',need:[['kanin',20],['sinigang',3],['lechon',1],['mangga',10],['palay',30]]}};
// ---- Palamuti: pretty things for the farm. w, h = tiles it stands on, ok = you can walk through it
export const PALAMUTI={bakod:{d:"A fence keeps the hens in and the farm tidy.",n:'Bakod',e:'fence',p:0,mat:{kahoy:1},w:1,h:1},paso:{d:"Lola grows her flowers in pots like this one.",n:'Paso',e:'flower pot',p:60,w:1,h:1},sampay:{d:"Clothes dry fast in the sun and the wind.",n:'Sampayan',e:'clothes line',p:180,w:3,h:1,ok:1},bangko:{d:"A long bench. Neighbors sit here to talk in the afternoon.",n:'Bangko',e:'bench',p:250,w:2,h:1},banga:{d:"A clay jar keeps drinking water cool.",n:'Banga',e:'clay jar',p:300,w:1,h:1},parol:{d:"A star lantern for Pasko, Christmas. Every house hangs one.",n:'Parol',e:'star lantern',p:400,w:1,h:1},bander:{d:"Little flags, hung up for a fiesta.",n:'Banderitas',e:'party flags',p:800,w:4,h:1,ok:1},bukal:{d:"The sound of water makes a hot day feel cooler.",n:'Bukal',e:'fountain',p:5000,w:3,h:2},papag:{d:"A bamboo bed for a nap in the shade.",n:'Papag',e:'bamboo bed',p:0,mat:{kawayan:6},w:2,h:1},sulo:{d:"A bamboo torch to light the yard at night.",n:'Sulo',e:'torch',p:0,mat:{kawayan:2,kahoy:2},w:1,h:1},palawit:{d:"Shells on strings. They sing when the wind blows.",n:'Palawit',e:'shell chime',p:0,mat:{kabibe:20},w:1,h:1},payong:{d:"Shade from the sun. Payong is also the word for a rain umbrella.",n:'Payong',e:'umbrella',p:0,mat:{kabibe:45},w:2,h:1},pinto:{d:"Tarangkahan is the gate of a yard. Tuloy po kayo: come in!",n:'Tarangkahan',e:'gate',p:0,mat:{kahoy:2},w:1,h:1,ok:1},batong:{n:'Batong daan',e:'stepping stones',p:0,mat:{bato:1},w:1,h:1,ok:1},
 // version 100: a thank-you gift. Nobody sells or makes it (regalo), and it keeps its number (15th). New things go after it, so old friend links stay right
 ginto:{d:"The plate reads 100. A thank-you to the farms that were here before version 100.",n:'Gintong kalabaw',e:'golden carabao',p:0,w:3,h:1,regalo:1},
 kumot:{d:"A soft blanket of lana, wool from your own tupa. Spread it on the grass and sit.",n:'Kumot',e:'wool blanket',p:0,mat:{lana:4},w:2,h:1}};
// what a decoration does when you tap it with Kamay: sit, lie down, light, ring, wish
export const GAMIT_NG={bangko:'upo',payong:'upo',kumot:'upo',papag:'higa',parol:'ilaw',sulo:'ilaw',palawit:'huni',bukal:'hiling'};
// old Tagalog sayings. The bukal gives one for each wish
export const SALAWIKAIN=[
['Kung ano ang itinanim, siya ring aanihin.','What you plant is what you harvest.'],
['Ang hindi lumingon sa pinanggalingan ay hindi makararating sa paroroonan.','Whoever does not look back to where they came from will not reach where they are going.'],
['Kapag may tiyaga, may nilaga.','With patience, there is stew on the table.'],
['Pag may isinuksok, may madudukot.','If you put something away, you will have something to take out.'],
['Nasa Diyos ang awa, nasa tao ang gawa.','Mercy is from God, the work is ours.'],
['Ang pagsasabi ng tapat ay pagsasama nang maluwat.','Speaking honestly keeps friends together for a long time.'],
['Ang buhay ay parang gulong: minsan nasa ibabaw, minsan nasa ilalim.','Life is like a wheel: sometimes on top, sometimes below.']];
// who sits with you on the bench, and what they say
export const KATABI={lola:[['Ang ganda ng hapon, apo.','What a lovely afternoon, apo.'],['Dito kami umupo|sat ng Lolo mo noon|then.','Your Lolo and I used to sit here.'],['Pahinga muna tayo. Masarap ang hangin.','Let us rest a little. The breeze is lovely.'],['Masaya ako na nandito ka, apo.','I am happy you are here, apo.']],
 bisita:[['Ang ganda ng bukid mo!','Your farm is beautiful!'],['Upo tayo. Kumusta ka na?','Let us sit. How are you?'],['Salamat sa pag-imbita|inviting, ha.','Thank you for inviting me.']]};
export const saan=q=>q.mat?.kabibe?'dagat':'gubat';
// what one costs, in words. The last four are made from what you bring home from the gubat and the dagat
export const halaga=q=>q.mat?Object.keys(q.mat).map(k=>q.mat[k]+' '+k).join(', '):'₱'+q.p.toLocaleString('en');
// paths, version 64: dirt paths cost only lakas. Version 156: a farm holds as much path as you can pay for (lakas or bato). DAANMAX is only how many a friend's link may carry, more than a farm has room for
export const DAANMAX=2000;
export const PALMAX=80,BAKMAX=160,bakod=k=>k==='bakod'||k==='pinto';
// ---- Katulong: the two children who like to help. They work as long as you need them that day
export const KATULONG={totoy:{n:'Totoy',g:'waters',p:120},nene:{n:'Nene',g:'picks',p:150}};
export const HILIG={ben:'likes maasim (sour)',joy:'loves sinangag',nena:'wants something with gulay',lola:'wants you to sit down and eat with her',tonyo:'loves a good adobo',liza:'loves tinola',puring:'loves torta',andres:'loves paksiw',dong:'loves adobo',rey:'loves kare-kare',kai:'loves halo-halo after a swim'};
// three times a year: make something with the children. The days are in petsa.js
export const LIKHA=[
{k:'parol',n:'Parol',e:'star lantern',t:'Parol night: make a star lantern with the children',say:'Today we make parol! The children saved you a seat.',end:'It hangs by your door now.',parts:['The star','The middle','The tails']},
{k:'saranggola',n:'Saranggola',e:'kite',t:'Kite day: make a saranggola with the children',say:'The wind is good. Today we make saranggola!',end:'It flies over your farm now.',parts:['The kite','The cross','The tail']},
{k:'bangka',n:'Bangkang papel',e:'paper boat',t:'Boat day: make a paper boat with the children',say:'Too much rain for a lesson. So, paper boats!',end:'It floats by your farm now.',parts:['The boat','The stripe','The flag']}];
export const KULAY=[['#e5503f','red'],['#ffd257','yellow'],['#3f8fd0','blue'],['#5cb83f','green'],['#f08ab0','pink'],['#fffdf5','white']];
// ---- the jars. from = what goes in, n = nights, out = [item, how many], ok = the ulam it goes with best
export const BANGA={
atsara:{n:'Atsara',e:'pickled papaya',from:'papaya',nights:3,out:['atsara',1],ok:['pitlog','ptilapia','torta','siopao'],with:'anything fried'},
maalat:{n:'Itlog na maalat',e:'salted duck egg',from:'itlogitik',nights:3,out:['maalat',1],ok:['ensa','akang','gsitaw'],with:'kamatis and greens'},
daing:{n:'Daing',e:'dried fish',from:'tilapia',nights:2,out:['daing',1],ok:['gulay','akang','gsitaw'],with:'vegetables'},
sukaniyog:{n:'Sukang niyog',e:'coconut vinegar',from:'niyog',nights:4,out:['suka',3],ok:[],with:''}};
// ---- Baul ni Lola, page 1: fish. u = morning (before noon), g = night (from 6 pm). a = chance against the others, pull = how hard it pulls
// g = how it fights on the line: [way of swimming, speed, how fast the catch bar fills]. l = size of its shadow, 1 to 3
export const ISDA={
tilapia:{w:'Any time. The lake is kind.',a:50,l:2,g:['banayad',.2,.24],on:()=>true},
hito:{w:'It bites when it rains.',a:40,l:2,g:['lubog',.42,.22],on:(u,g,r)=>r},
gurami:{w:'It bites on a sunny day, before dark.',a:30,l:2,g:['sugod',.42,.22],on:(u,g,r)=>!g&&!r},
bangus:{w:'It bites on a clear night, after 6 pm.',a:40,l:3,g:['sugod',.7,.2],on:(u,g,r)=>g&&!r},
biya:{w:'Small, and only in the morning.',a:30,l:1,g:['banayad',.14,.3],on:u=>u},
dalag:{w:'It comes up in the rain, in the dark.',a:35,l:3,g:['lubog',.62,.19],on:(u,g,r)=>g&&r},
ulang:{w:'A river prawn. Rainy mornings.',a:30,l:1,g:['lutang',.45,.22],on:(u,g,r)=>u&&r},
igat:{w:'An eel. Rainy nights, and very rare.',a:12,l:3,g:['ahas',.6,.16],on:(u,g,r)=>g&&r}};
// ---- Kuwento: one scene each, at 10 hearts. w = who speaks, o = answers: [text, next step, picture of a dish].
// An answer that starts with ? only shows when you carry that dish
export const KUWENTO={
andres:{bg:'plaza',n:'The dish with no name',photo:'Lola at 17, after the carabao race',prize:'New in your cookbook: Paksiw ni Nanay Ising. New in the baul: a photo of Lola at 17, after the carabao race.',steps:[
{w:'andres',t:'I told you about a dish her nanay made. I can taste it, but I lost the name.',o:[['Tell me what you remember',1]]},
{w:'andres',t:'Maasim. Sour. There was luya, and a fish from the lake. And nobody was allowed to stir it.',o:[['Sinigang?',2,'sinigang'],['Paksiw?',3,'paksiw'],['Tinola?',2,'tinola']]},
{w:'andres',t:'Close, close. But no. This one, if you stirred, her nanay slapped your hand.',o:[['Think again',1]]},
{w:'andres',t:'Paksiw. Ay. Paksiw ni Nanay Ising. Sixty years I could not find that word.',o:[['?Give him your paksiw',4,'paksiw'],['Call Lola to the plaza',5]]},
{w:'andres',t:'He eats slowly. Then he puts the spoon down and looks at the sky for a while. “Call your Lola. She should be here.”',raw:1,o:[['Call Lola',5]]},
{w:'lola',t:'“You old fool. I have the recipe. You only had to ask.” She sits down beside him anyway.',raw:1,o:[['Sit with them',9]]}]},
dong:{bg:'daan',n:'A color of your own',photo:'The jeepney door, with your color on it',prize:'You ride free with Kuya Dong from now on.',steps:[
{w:'dong',t:'I said the first ride was yours. And you paid me anyway, every time. Kinse pesos, very polite.',o:[['That is your work, Kuya',1]]},
{w:'dong',t:'No more. Put your coins away. Come look at the door, I was up all night.',o:[['Look at the door',2]]},
{w:'dong',t:'My father painted one color for each of his children. I added one. That one is you.',o:[['Touch the paint',3],['Say nothing for a while',3]]},
{w:'dong',t:'Careful, it is still wet! Ay. Now your finger is on it too. Good. Leave it like that.',o:[['Get in the front seat',9]]}]},
ben:{bg:'lawa',n:'As small as my thumb',photo:'The first fish, as small as a thumb',prize:'Mang Ben showed you his quiet spot. You can cast 2 more times every day.',steps:[
{w:'ben',t:'My grandson caught his first fish today. Small, like my thumb.',o:[['What kind?',1]]},
{w:'ben',t:'A biya. He wanted to eat it and keep it, both. So we took a picture, and then we ate it.',o:[['How did it taste?',2]]},
{w:'ben',t:'Like nothing! Like water! He says it was the best fish in the world. So, it was.',o:[['Laugh with him',3]]},
{w:'ben',t:'He asked who will teach the next one, when I am old. I told him: ask at Lola’s house. Come, I will show you my spot.',o:[['Follow him',9]]}]},
liza:{bg:'bahay',n:'Hold the head',photo:'You and Luningning, at the binyag',prize:'Luningning is your inaanak, your godchild. Ate Liza sends itlog and malunggay at the start of every month.',steps:[
{w:'liza',t:'The binyag is on Sunday. We want you to stand for her. Which word do you like?',o:[['Ninang',1],['Ninong',1],['Just my name',1]]},
{w:'liza',t:'Then it is settled. Here, hold her. No, the head. Hold the head. There.',o:[['Hold very still',2]]},
{w:'liza',t:'Look at that. She cries with everyone. With her own father! Not with you.',o:[['Hum something',3]]},
{w:'lola',t:'That is the song I hummed to all my babies. Where did you learn that? Never mind. Keep going.',o:[['Keep humming',9]]}]},
nena:{bg:'tindahan',n:'One song',photo:'The videoke, 97 points',prize:'Family price: Aling Nena takes 20% off all seeds.',steps:[
{w:'nena',t:'The videoke is fixed. The store is closed. Nobody is here. You first.',o:[['Sing',1],['I will clap, you sing',2]]},
{w:'nena',t:'Sixty-one points! That machine is being kind to you. Give me that.',o:[['Give her the microphone',2]]},
{w:'nena',t:'She closes her eyes. She does not look at the words once. The dog from next door comes and sits down.',raw:1,o:[['Wait for the score',3]]},
{w:'nena',t:'Ninety-seven. I was going to be a singer, then there was the store. If you tell anyone, I will say it was you.',o:[['It was me',9]]}]},
puring:{bg:'palengke',n:'The corner',photo:'The old scale, the year it was new',prize:'Aling Puring sends her buyers to you. The palengke pays the good price for 20 of a kind, not 10.',steps:[
{w:'puring',t:'Sit. The corner is quiet today.',o:[['Sit beside her',1]]},
{w:'puring',t:'My mother sat here, then me. She left me no house and no land. She left me this scale.',o:[['Is it still true?',2]]},
{w:'puring',t:'To the gram. She said: people forgive a high price. They never forgive a heavy thumb.',o:[['I will remember that',3]]},
{w:'puring',t:'I am not leaving yet. But when I sit down, you stand up. That is all I am asking.',o:[['Opo, Aling Puring',9]]}]},
tonyo:{bg:'palengke',n:'Ten days',photo:'Mang Tonyo and his son, asleep on rice sacks',prize:'Mang Tonyo takes 20% off all meat for you, for good.',steps:[
{w:'tonyo',t:'Shh. He is home. My son. He is asleep in the back, on the rice sacks, like when he was six.',o:[['How long can he stay?',1]]},
{w:'tonyo',t:'Ten days. He said the stall smells the same. I had to go and chop something for a while.',o:[['Were you crying?',2],['Onions?',2]]},
{w:'tonyo',t:'Onions. Yes. At the meat stall. Very strong onions.',o:[['What did he bring you?',3]]},
{w:'tonyo',t:'A thermometer, for the meat. It beeps! And look, he ate the adobo you brought. All of it. He asked who made it.',o:[['Leave them some more',9]]}]},
rey:{bg:'plaza',n:'The list',photo:'The old stone, with the first list of names',prize:'The barangay gives you ₱1,000, and your name goes on the stone.',steps:[
{w:'rey',t:'The council had a meeting. I carried the chairs.',o:[['What was it about?',1]]},
{w:'rey',t:'There is a stone by the church, with the names of the people who built this town. Eleven names. My lolo is one.',o:[['I have seen it',2]]},
{w:'rey',t:'There is room for one more. Somebody said your name. Then everybody did. It was the shortest meeting in history.',o:[['I only came to help Lola',3]]},
{w:'rey',t:'That is what all eleven of them said.',o:[['Walk to the stone with him',9]]}]},
joy:{bg:'plaza',n:'Forty drawings',photo:'A drawing of you, flying, with a watering can',prize:'The children bring you 5 seeds at the start of every month.',steps:[
{w:'joy',t:'I told the class to draw their hero. I expected a lot of capes.',o:[['And?',1]]},
{w:'joy',t:'Forty drawings. Thirty-one are of you, with a watering can. In some of them you can fly.',o:[['Can I keep one?',2]]},
{w:'joy',t:'Take this one. It is from the boy who walks an hour. He does not talk much.',o:[['What did he say?',3]]},
{w:'joy',t:'He said: tell them I am planting now, too.',o:[['Keep it safe',9]]}]},
kai:{bg:'dagat',n:'The first student',photo:'The sign on the beach, with your name at the top',prize:'Kai gave you the traveler’s board, his first real one. Riding the waves no longer uses your lakas.',steps:[
 {w:'kai',t:'You stood up on every wave today. Come, sit. I want to show you something before the tide comes in.',o:[['Sit on the sand',1]]},
 {w:'kai',t:'I painted it last night. Paaralan ng Alon: the school of the waves. It is only a sign and one old board. But a school needs a first student.',o:[['Who is the first student?',2],['?Share your buko juice',3,'bukojuice']]},
 {w:'kai',t:'You. Who else paddled out every morning when the water was still cold? I wrote your name at the top.',o:[['Read the sign',4]]},
 {w:'kai',t:'He drinks half and hands it back. “See? The school has a canteen already.” He laughs, then points at the sign. “Read the top line.”',raw:1,o:[['Read the sign',4]]},
 {w:'kai',t:'When the kids here grow up, they will not have to leave to find work. They can teach. And they will ask me who was first.',o:[['I will tell them myself',5],['Say nothing for a while',5]]},
 {w:'kai',t:'Take this. The traveler’s board. It taught me to stand, and it brought me home from the city. Now it is yours.',o:[['Carry it to the water',9]]}]}};
