// The school's 24 units. Units with words have a full lesson and exam; the rest show as coming.
// '@' stands for the player's name. All Tagalog here still needs a check by a fluent speaker.
import{W}from'./lang.js';
const U=(t,e,goal,more)=>({t,e,goal,...more});
export const ARALIN=[
 U('Tungkol sa Sarili','About yourself','Say your name, where you are from and your age.',{
  w:[['ako','Ako','I, me'],['pangalan','Pangalan','name'],['taga','Taga-','from (a place)'],['nakatira','Nakatira','living, lives'],['taon','Taon','year'],['magsasaka','Magsasaka','farmer']],
  gr:'Tagalog often says the "what" first: “Magsasaka ako” is “farmer I”. Put “si” before a person’s name.',
  s:[['Ako si @.','I am @.','Si @ ako.'],['Taga-Amerika ako.','I am from America.'],['Dito ako nakatira.','I live here.','Nakatira ako dito.','Nakatira dito ako.']],
  q:[['Ano ang pangalan mo?','What is your name?',['Ako po si @.','Taga-Amerika po ako.','Magsasaka po ako.'],['I am @.','I am from America.','I am a farmer.']],
   ['Taga-saan ka?','Where are you from?',['Taga-Amerika po ako.','Ako po si @.','Magsasaka po ako.'],['I am from America.','I am @.','I am a farmer.']],
   ['Ilang taon ka na?','How old are you?',['Dalawampung taon na po ako.','Dito po ako nakatira.','Magsasaka po ako.'],['I am twenty years old.','I live here.','I am a farmer.']]],
  gift:'Neighbors in town now greet you by name. ₱100 and +1 heart with Kapitan Rey.',pera:100,puso:['rey']}),
 U('Pagpapakilala','Introductions','Greet people politely and introduce someone.',{
  w:[['kumusta','Kumusta','how are you'],['umaga','Umaga','morning'],['hapon','Hapon','afternoon'],['gabi_oras','Gabi','evening, night'],['kaibigan','Kaibigan','friend'],['kapitbahay','Kapitbahay','neighbor']],
  gr:'“Po” and “opo” show respect to older people. “Kayo” is the polite “you”.',
  s:[['Magandang umaga po.','Good morning.'],['Ito si Lola.','This is Lola.','Si Lola ito.'],['Mabuti naman po.','I am fine, thank you.']],
  q:[['Kumusta po kayo?','How are you?',['Mabuti naman po.','Paalam po.','Ako po si @.'],['I am fine.','Goodbye.','I am @.']],
   ['Umaga na. Ano ang sasabihin mo?','It is morning. What will you say?',['Magandang umaga po.','Magandang gabi po.','Paalam po.'],['Good morning.','Good evening.','Goodbye.']],
   ['Ito si Mang Isko.','This is Mang Isko.',['Ikinagagalak ko po kayong makilala.','Mabuti naman po.','Magandang gabi po.'],['I am glad to meet you.','I am fine.','Good evening.']]],
  gift:'₱100 and +1 heart with Kapitan Rey and Mang Isko.',pera:100,puso:['rey','isko']}),
 U('Gusto at Ayaw','Likes and dislikes','Say what you like and do not like.',{
  w:[['gusto','Gusto','want, like'],['ayaw','Ayaw','do not like'],['paborito','Paborito','favorite'],['masarap','Masarap','delicious'],['matamis','Matamis','sweet'],['mapait','Mapait','bitter']],
  gr:'“Gusto ko ng…” is “I like…”, “Ayaw ko ng…” is “I do not like…”. “Ko” is I, “mo” is you.',
  s:[['Gusto ko ng mangga.','I like mango.'],['Ayaw ko ng ampalaya.','I do not like bitter gourd.'],['Masarap ang adobo.','The adobo is delicious.']],
  q:[['Ano ang gusto mo?','What do you like?',['Gusto ko po ng mangga.','Taga-Amerika po ako.','Magandang umaga po.'],['I like mango.','I am from America.','Good morning.']],
   ['Gusto mo ba ng ampalaya?','Do you like bitter gourd?',['Ayaw ko po. Mapait.','Si Lola po ito.','Paalam po.'],['No, it is bitter.','This is Lola.','Goodbye.']],
   ['Ano ang paborito mong ulam?','What is your favorite dish?',['Adobo po ang paborito ko.','Umaga po.','Mabuti naman po.'],['Adobo is my favorite.','It is morning.','I am fine.']]],
  gift:'Every neighbor’s favorite dish now shows when you bring food.'}),
 U('Pamilya','Family','Name your family and say who is who.',{
  w:[['pamilya','Pamilya','family'],['nanay','Nanay','mother'],['tatay','Tatay','father'],['lola_salita','Lola','grandmother'],['lolo','Lolo','grandfather'],['kapatid','Kapatid','brother or sister']],
  gr:'“Ko” comes after the word: “ang nanay ko” is “my mother”. “May … ako” is “I have …”.',
  s:[['Ito ang nanay ko.','This is my mother.','Ang nanay ko ito.'],['May kapatid ako.','I have a brother or sister.'],['Mabait ang lolo ko.','My grandfather is kind.']],
  q:[['May kapatid ka ba?','Do you have a brother or sister?',['Opo, may kapatid po ako.','Adobo po ang paborito ko.','Magandang hapon po.'],['Yes, I have.','Adobo is my favorite.','Good afternoon.']],
   ['Sino siya?','Who is that?',['Siya po ang nanay ko.','Mapait po.','Dito po ako nakatira.'],['That is my mother.','It is bitter.','I live here.']],
   ['Ilan kayo sa pamilya?','How many are you in the family?',['Apat po kami.','Opo, masarap.','Ako po si @.'],['There are four of us.','Yes, delicious.','I am @.']]],
  gift:'₱150 and a bag of seeds from Lola’s cupboard.',pera:150,binhi:{s_kamatis:6,s_kangkong:6}}),
 U('Paglalarawan sa Pamilya','Describing family','Say how someone looks and what they are like.',{
  w:[['matangkad','Matangkad','tall'],['maliit','Maliit','small, short'],['mabait','Mabait','kind'],['masipag','Masipag','hard-working'],['masayahin','Masayahin','cheerful'],['matalino','Matalino','smart']],
  gr:'Describing words often start with “ma-” and come first: “Mabait si Lola” is “kind is Lola”.',
  s:[['Mabait si Lola.','Lola is kind.'],['Matangkad ang tatay ko.','My father is tall.'],['Masipag ang nanay ko.','My mother is hard-working.']],
  q:[['Ano ang ugali ni Lola?','What is Lola like?',['Mabait po siya.','Nasa bahay po siya.','Gusto ko po ng mangga.'],['She is kind.','She is at home.','I like mango.']],
   ['Matangkad ba ang tatay mo?','Is your father tall?',['Opo, matangkad po siya.','Opo, may kapatid po ako.','Magandang gabi po.'],['Yes, he is tall.','Yes, I have a sibling.','Good evening.']],
   ['Sino ang masipag?','Who is hard-working?',['Si Lola po. Masipag siya.','Matamis po.','Paalam po.'],['Lola. She works hard.','It is sweet.','Goodbye.']]],
  gift:'₱150 and +1 heart with Ate Liza.',pera:150,puso:['liza']}),
 U('Pag-uusap Tungkol sa Pamilya','Talking about family','Say where your family is and what they do.',{
  w:[['nasa','Nasa','is in, is at'],['nagtatrabaho','Nagtatrabaho','working'],['nars','Nars','nurse'],['malayo','Malayo','far'],['tumatawag','Tumatawag','is calling, calls'],['balita','Balita','news']],
  gr:'“Nasa” + a place says where someone is. Something happening now repeats a sound: trabaho → nagtatrabaho.',
  s:[['Nasa Amerika ang nanay ko.','My mother is in America.'],['Nars ang nanay ko.','My mother is a nurse.'],['Tumatawag siya tuwing Linggo.','She calls every Sunday.','Tuwing Linggo siya tumatawag.']],
  q:[['Nasaan ang nanay mo?','Where is your mother?',['Nasa Amerika po siya.','Mabait po siya.','Apat po kami.'],['She is in America.','She is kind.','There are four of us.']],
   ['Ano ang trabaho niya?','What is her work?',['Nars po siya.','Nasa Amerika po.','Opo, malayo.'],['She is a nurse.','In America.','Yes, it is far.']],
   ['Kailan siya tumatawag?','When does she call?',['Tuwing Linggo po.','Nars po siya.','Adobo po.'],['Every Sunday.','She is a nurse.','Adobo.']]],
  gift:'Nanay sends a package from America: ₱500 and seeds.',pera:500,binhi:{s_kamatis:8,s_bawang:8}}),
 U('Pang-araw-araw na Gawain','Daily activities','Tell your day from morning to night.'),
 U('Libangan','Hobbies','Say what you like to do and invite someone.'),
 U('Pamimili','Shopping','Ask the price and pay.'),
 U('Ang Bahay Ko','My house','Name the rooms and say where things are.'),
 U('Paborito Kong Lugar','My favorite place','Say your favorite place and why.'),
 U('Ang Bayan Ko','My hometown','Describe the town and give directions.'),
 U('Mga Sakit','Illnesses','Say what hurts and how you feel.'),
 U('Sa Doktor','Going to the doctor','Tell a nurse or doctor what is wrong.',{soon:'Opens a health center in town.'}),
 U('Mga Lunas','Remedies','Give and follow simple home remedies.'),
 U('Sa Palengke','At the market','Buy by the kilo and bargain politely.'),
 U('Kumain sa Labas','Eating out','Order food and pay.'),
 U('Pagluluto','Cooking','Follow and give cooking steps.'),
 U('Bakasyon','Vacation','Say where you will go and when you will be back.'),
 U('Mga Pista','Festivals','Talk about the fiesta and the months.'),
 U('Mga Lugar sa Pilipinas','Places in the Philippines','Name big places and ask if someone has been there.'),
 U('Mga Alamat','Legends','Follow a short legend and retell it.'),
 U('Sine at Telebisyon','Cinema and television','Say what you like to watch.',{soon:'Opens a movie night at the plaza.'}),
 U('Musika at Sayaw','Music and dance','Talk about songs and dances.')];
export const HANDA_NA=ARALIN.filter(u=>u.w).length;
// the unit words join the Kwaderno. A word the farm already had keeps its first teacher
for(const u of ARALIN)for(const[id,tl,en]of u.w||[])W[id]||=[tl,en,'celia'];
