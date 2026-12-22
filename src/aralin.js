// The school's 24 units. Each has 6 words, a grammar note, 3 sentences, 3 questions and a reward.
// '@' stands for the player's name. All Tagalog here still needs a check by a fluent speaker.
import{W}from'./lang.js';
const U=(t,e,goal,more)=>({t,e,goal,...more});
export const ARALIN=[
 U('Tungkol sa Sarili','About yourself','Say your name, where you are from and your age.',{
  w:[['ako','Ako','I, me'],['pangalan','Pangalan','name'],['taga','Taga-','from (a place)'],['nakatira','Nakatira','living, lives'],['taon','Taon','year'],['magsasaka','Magsasaka','farmer']],
  gr:'Tagalog often says the "what" first: “Magsasaka ako” is “farmer I”. Put “si” before a person’s name.',
  s:[['Ako si @.','I am @.','Si @ ako.'],['Taga-Amerika ako.','I am from America.'],['Dito ako nakatira.','I live here.','Nakatira ako dito.']],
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
  gr:'“Gusto ko ng…” is “I like…”, “Ayaw ko ng…” is “I do not like…”. “Ko” is my or by me, “mo” is your or by you.',
  s:[['Gusto ko ng mangga.','I like mango.'],['Ayaw ko ng ampalaya.','I do not like bitter gourd.'],['Masarap ang adobo.','The adobo is delicious.']],
  q:[['Ano ang gusto mo?','What do you like?',['Gusto ko po ng mangga.','Taga-Amerika po ako.','Magandang umaga po.'],['I like mango.','I am from America.','Good morning.']],
   ['Gusto mo ba ng ampalaya?','Do you like bitter gourd?',['Ayaw ko po. Mapait.','Si Lola po ito.','Paalam po.'],['No, it is bitter.','This is Lola.','Goodbye.']],
   ['Ano ang paborito mong ulam?','What is your favorite dish?',['Adobo po ang paborito ko.','Umaga po.','Mabuti naman po.'],['Adobo is my favorite.','It is morning.','I am fine.']]],
  gift:'Every neighbor’s favorite dish now shows when you bring food.'}),
 U('Pamilya','Family','Name your family and say who is who.',{
  w:[['pamilya','Pamilya','family'],['nanay','Nanay','mother'],['tatay','Tatay','father'],['lola_salita','Lola','grandmother'],['lolo','Lolo','grandfather'],['kapatid','Kapatid','brother or sister']],
  gr:'“Ko” comes after the word: “ang nanay ko” is “my mother”. “May … ako” is “I have …”.',
  s:[['Ito ang nanay ko.','This is my mother.'],['May kapatid ako.','I have a brother or sister.'],['Mabait ang lolo ko.','My grandfather is kind.']],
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
 U('Pang-araw-araw na Gawain','Daily activities','Tell your day from morning to night.',{
  w:[['gumising','Gumising','to wake up'],['maligo','Maligo','to take a bath'],['magdilig','Magdilig','to water plants'],['matulog','Matulog','to sleep'],['tanghali','Tanghali','noon'],['arawaraw','Araw-araw','every day']],
  gr:'Done, doing, will do: kumain (ate), kumakain (is eating), kakain (will eat). Clock hours borrow Spanish numbers: alas-sais is six o’clock.',
  s:[['Gumigising ako nang maaga.','I wake up early.'],['Nagdidilig ako araw-araw.','I water the plants every day.','Araw-araw ako nagdidilig.'],['Matutulog na ako.','I am going to sleep now.']],
  q:[['Anong oras ka gumising?','What time did you wake up?',['Alas-sais po ako gumising.','Sa bahay po.','Opo, masarap.'],['I woke up at six.','At home.','Yes, delicious.']],
   ['Ano ang ginagawa mo sa umaga?','What do you do in the morning?',['Nagdidilig po ako ng halaman.','Alas-dose po.','Si Lola po ito.'],['I water the plants.','At twelve o’clock.','This is Lola.']],
   ['Kumain ka na ba?','Have you eaten?',['Opo, kumain na po ako.','Opo, natutulog po siya.','Ayaw ko po ng ampalaya.'],['Yes, I have eaten.','Yes, he is sleeping.','I do not like bitter gourd.']]],
  gift:'₱200 from Lola for keeping good hours.',pera:200}),
 U('Libangan','Hobbies','Say what you like to do and invite someone.',{
  w:[['libangan','Libangan','hobby'],['magbasa','Magbasa','to read'],['kumanta','Kumanta','to sing'],['maglaro','Maglaro','to play'],['mangisda','Mangisda','to fish'],['tara','Tara','come on, let us go']],
  gr:'“Mahilig akong …” means “I love to …”. “Gusto mo bang sumama?” asks someone to come along.',
  s:[['Mahilig akong mangisda.','I love to fish.'],['Tara maglaro tayo.','Come on, let us play.'],['Gusto mo bang sumama?','Do you want to come along?']],
  q:[['Ano ang libangan mo?','What is your hobby?',['Mahilig po akong magbasa.','Nars po ang nanay ko.','Alas-sais po.'],['I love to read.','My mother is a nurse.','At six.']],
   ['Gusto mo bang sumama?','Do you want to come along?',['Opo, sasama po ako.','Matangkad po siya.','Sa Linggo po tumatawag.'],['Yes, I will come.','He is tall.','She calls on Sunday.']],
   ['Saan tayo mangingisda?','Where will we fish?',['Sa dagat po.','Bukas po ng umaga.','Si Mang Ben po.'],['At the sea.','Tomorrow morning.','Mang Ben.']]],
  gift:'₱100 and +1 heart with Lolo Andres and Mang Ben.',pera:100,puso:['andres','ben']}),
 U('Pamimili','Shopping','Ask the price and pay.',{
  w:[['pabili','Pabili','may I buy'],['magkano','Magkano','how much'],['mahal','Mahal','expensive'],['mura','Mura','cheap'],['bayad','Bayad','payment'],['sukli','Sukli','change (money back)']],
  gr:'“Pabili po ng …” is how you ask to buy. Prices are often said with Spanish numbers: bente is 20, singkuwenta is 50.',
  s:[['Pabili po ng itlog.','May I buy eggs, please.'],['Magkano po ito?','How much is this?'],['Ito po ang bayad.','Here is the payment.','Ang bayad po ito.']],
  q:[['Ano ang bibilhin mo?','What will you buy?',['Pabili po ng asukal.','Opo, mura po.','Sa umaga po.'],['May I buy sugar.','Yes, it is cheap.','In the morning.']],
   ['Bente pesos ang isa. Mahal ba?','Twenty pesos each. Is it expensive?',['Hindi po, mura lang.','Opo, mabait siya.','Wala po akong kapatid.'],['No, it is cheap.','Yes, he is kind.','I have no sibling.']],
   ['Heto ang sukli mo.','Here is your change.',['Salamat po.','Pabili po.','Magkano po?'],['Thank you.','May I buy.','How much?']]],
  gift:'₱300 and +1 heart with Aling Nena.',pera:300,puso:['nena']}),
 U('Ang Bahay Ko','My house','Name the rooms and say where things are.',{
  w:[['sala','Sala','living room'],['kuwarto','Kuwarto','bedroom'],['bintana','Bintana','window'],['pinto','Pinto','door'],['mesa','Mesa','table'],['ilalim','Ilalim','underneath']],
  gr:'“Nasaan ang …?” asks where something is. Answer with “nasa”: nasa ibabaw (on top), nasa ilalim (under), nasa tabi (beside).',
  s:[['Nasa mesa ang susi.','The key is on the table.'],['Bukas ang bintana.','The window is open.'],['Malinis ang kuwarto ko.','My bedroom is clean.']],
  q:[['Nasaan ang pusa?','Where is the cat?',['Nasa ilalim po ng mesa.','Mura lang po.','Opo, may pusa.'],['Under the table.','It is cheap.','Yes, there is a cat.']],
   ['Saan ka natutulog?','Where do you sleep?',['Sa kuwarto po.','Sa umaga po.','Bente pesos po.'],['In the bedroom.','In the morning.','Twenty pesos.']],
   ['Pakisara ang pinto.','Please close the door.',['Opo, isasara ko po.','Nasa sala po si Lola.','Malaki po ang bahay.'],['Yes, I will close it.','Lola is in the living room.','The house is big.']]],
  gift:'₱200 and +1 heart with Mang Isko.',pera:200,puso:['isko']}),
 U('Paborito Kong Lugar','My favorite place','Say your favorite place and why.',{
  w:[['lugar','Lugar','place'],['maganda','Maganda','beautiful'],['tahimik','Tahimik','quiet'],['presko','Presko','fresh and cool'],['dagat','Dagat','sea'],['kasi','Kasi','because']],
  gr:'Give a reason with “kasi” (everyday) or “dahil” (a little formal): “Gusto ko sa dagat kasi presko.”',
  s:[['Maganda ang dagat.','The sea is beautiful.'],['Tahimik sa gubat.','It is quiet in the forest.','Sa gubat tahimik.'],['Gusto ko rito kasi presko.','I like it here because it is cool.']],
  q:[['Ano ang paborito mong lugar?','What is your favorite place?',['Ang dagat po.','Ang adobo po.','Si Kai po.'],['The sea.','Adobo.','Kai.']],
   ['Bakit mo gusto roon?','Why do you like it there?',['Kasi po tahimik at presko.','Sa hapon po.','Opo, pupunta ako.'],['Because it is quiet and cool.','In the afternoon.','Yes, I will go.']],
   ['Maganda ba ang gubat?','Is the forest beautiful?',['Opo, napakaganda po.','Bente pesos po.','Nasa mesa po.'],['Yes, very beautiful.','Twenty pesos.','On the table.']]],
  gift:'₱200 and +1 heart with Kai.',pera:200,puso:['kai']}),
 U('Ang Bayan Ko','My hometown','Describe the town and give directions.',{
  w:[['bayan','Bayan','town'],['simbahan','Simbahan','church'],['palengke','Palengke','market'],['malapit','Malapit','near'],['diretso','Diretso','straight ahead'],['kanan','Kanan','right']],
  gr:'Directions use command words: kumanan (turn right), kumaliwa (turn left). “Malapit sa …” means near.',
  s:[['Malapit ang palengke.','The market is near.'],['Diretso lang po kayo.','Just go straight.'],['Kumanan ka sa simbahan.','Turn right at the church.','Sa simbahan ka kumanan.']],
  q:[['Saan po ang palengke?','Where is the market?',['Diretso po tapos kanan.','Mura po ang isda.','Bukas po ng umaga.'],['Straight, then right.','The fish is cheap.','Tomorrow morning.']],
   ['Malayo ba ang simbahan?','Is the church far?',['Hindi po, malapit lang.','Opo, maganda ito.','Sa Linggo po.'],['No, it is near.','Yes, it is beautiful.','On Sunday.']],
   ['Taga-saang bayan ang lolo mo?','Which town is your grandfather from?',['Taga-rito po siya.','Nasa kuwarto po.','Kumanan po kayo.'],['He is from here.','In the bedroom.','Turn right.']]],
  gift:'₱250 and +1 heart with Kuya Dong.',pera:250,puso:['dong']}),
 U('Mga Sakit','Illnesses','Say what hurts and how you feel.',{
  w:[['masakit','Masakit','hurting, painful'],['ulo','Ulo','head'],['tiyan','Tiyan','stomach'],['lagnat','Lagnat','fever'],['ubo','Ubo','cough'],['sipon','Sipon','a cold, runny nose']],
  gr:'“Masakit ang … ko” means “my … hurts”. “May lagnat ako” means “I have a fever”.',
  s:[['Masakit ang ulo ko.','My head hurts.'],['May lagnat ako.','I have a fever.'],['May ubo at sipon siya.','She has a cough and a cold.']],
  q:[['Ano ang masakit sa iyo?','What hurts?',['Masakit po ang tiyan ko.','Mura po ito.','Taga-rito po ako.'],['My stomach hurts.','This is cheap.','I am from here.']],
   ['May lagnat ka ba?','Do you have a fever?',['Opo, mainit po ako.','Opo, malapit po.','Sa palengke po.'],['Yes, I am hot.','Yes, it is near.','At the market.']],
   ['Kumusta ang pakiramdam mo?','How do you feel?',['Masama po, may sipon ako.','Diretso lang po.','Maganda po ang dagat.'],['Not well, I have a cold.','Just go straight.','The sea is beautiful.']]],
  gift:'+1 heart with Teacher Joy and a handful of ginger to plant.',puso:['joy'],binhi:{s_luya:6}}),
 U('Sa Doktor','Going to the doctor','Tell a nurse or doctor what is wrong.',{
  w:[['doktor','Doktor','doctor'],['gamot','Gamot','medicine'],['uminom','Uminom','to drink, to take'],['kahapon','Kahapon','yesterday'],['kanina','Kanina','earlier today'],['pakiramdam','Pakiramdam','how you feel']],
  gr:'“Kailan pa?” asks since when. Answer with a time word: “kahapon pa” (since yesterday), “kanina pa” (since earlier).',
  s:[['Uminom ka ng gamot.','Take the medicine.'],['Kahapon pa masakit.','It has hurt since yesterday.'],['Pupunta ako sa doktor.','I will go to the doctor.','Sa doktor ako pupunta.']],
  q:[['Ano po ang nararamdaman ninyo?','What are you feeling?',['Masakit po ang lalamunan ko.','Alas-sais po.','Pabili po ng itlog.'],['My throat hurts.','At six.','May I buy eggs.']],
   ['Kailan pa?','Since when?',['Kahapon pa po.','Sa health center po.','Opo, gamot.'],['Since yesterday.','At the health center.','Yes, medicine.']],
   ['Uminom ka na ba ng gamot?','Have you taken medicine?',['Opo, uminom po ako kanina.','Opo, nars po siya.','Malapit lang po.'],['Yes, I took it earlier.','Yes, she is a nurse.','It is near.']]],
  gift:'₱200. A health center opens in town, with a free check once a week.',pera:200}),
 U('Mga Lunas','Remedies','Give and follow simple home remedies.',{
  w:[['lunas','Lunas','remedy'],['salabat','Salabat','ginger tea'],['luya','Luya','ginger'],['pulot','Pulot','honey'],['maligamgam','Maligamgam','warm (water)'],['magpahinga','Magpahinga','to rest']],
  gr:'Advice uses command words: “Magpahinga ka.” For “do not”, say “Huwag”: “Huwag kang magpuyat” (do not stay up late).',
  s:[['Uminom ka ng salabat.','Drink ginger tea.'],['Magpahinga ka muna.','Rest for a while.'],['Huwag kang magpuyat.','Do not stay up late.']],
  q:[['May ubo ako. Ano ang gagawin ko?','I have a cough. What should I do?',['Uminom po kayo ng salabat.','Kumanan po kayo.','Bumili po kayo ng parol.'],['Please drink ginger tea.','Please turn right.','Please buy a star lantern.']],
   ['Ano ang nasa salabat?','What is in salabat?',['Luya po at pulot.','Suka po at toyo.','Kanin po.'],['Ginger and honey.','Vinegar and soy sauce.','Rice.']],
   ['Masakit ang ulo ko.','My head hurts.',['Magpahinga po muna kayo.','Maligayang Pasko po.','Magkano po ito?'],['Please rest for a while.','Merry Christmas.','How much is this?']]],
  gift:'₱150 and ginger from Lola’s garden to plant.',pera:150,binhi:{s_luya:8}}),
 U('Sa Palengke','At the market','Buy by the kilo and bargain politely.',{
  w:[['gulay','Gulay','vegetables'],['isda','Isda','fish'],['kilo','Kilo','kilo'],['kalahati','Kalahati','half'],['sariwa','Sariwa','fresh'],['tawad','Tawad','a discount']],
  gr:'“Isang kilo ng kamatis” is a kilo of tomatoes, “kalahating kilo” is half a kilo. “-ng” joins the number to the word.',
  s:[['Sariwa ang isda.','The fish is fresh.'],['Kalahating kilo lang po.','Only half a kilo, please.'],['May tawad po ba?','Is there a discount?']],
  q:[['Ilang kilo po?','How many kilos?',['Isang kilo po.','Alas-dose po.','Dalawampung taon po.'],['One kilo.','Twelve o’clock.','Twenty years.']],
   ['Sariwa ba ang gulay?','Are the vegetables fresh?',['Opo, kaninang umaga lang.','Opo, nars po siya.','Sa kuwarto po.'],['Yes, picked this morning.','Yes, she is a nurse.','In the bedroom.']],
   ['Bente ang kilo, suki.','Twenty a kilo, my friend.',['Puwede po bang tumawad?','Masakit po ang ulo ko.','Tara, maglaro tayo.'],['May I ask for a discount?','My head hurts.','Come, let us play.']]],
  gift:'₱200 and +1 heart with Aling Puring and Mang Tonyo.',pera:200,puso:['puring','tonyo']}),
 U('Kumain sa Labas','Eating out','Order food and pay.',{
  w:[['ulam','Ulam','a dish eaten with rice'],['kanin','Kanin','cooked rice'],['tubig','Tubig','water'],['pahingi','Pahingi','may I have some'],['busog','Busog','full (after eating)'],['lahat','Lahat','all, everything']],
  gr:'“Pahingi po ng …” asks for something free, like water. Adding “nga po” makes an order polite.',
  s:[['Pahingi po ng tubig.','May I have some water.'],['Isang adobo nga po.','One adobo, please.'],['Busog na busog ako.','I am very full.']],
  q:[['Ano po ang ulam ninyo?','What dishes do you have?',['May sinigang at adobo.','May lagnat at ubo.','May sala at kuwarto.'],['There is sinigang and adobo.','There is fever and cough.','There is a living room and a bedroom.']],
   ['Kumain ka pa.','Eat some more.',['Busog na po ako, salamat.','Magkano po ang isang kilo?','Kahapon pa po.'],['I am full, thank you.','How much is a kilo?','Since yesterday.']],
   ['Magkano po lahat?','How much is everything?',['Isang daan po lahat.','Sariwa po lahat.','Malapit po lahat.'],['One hundred in all.','Everything is fresh.','Everything is near.']]],
  gift:'₱300 to treat yourself.',pera:300}),
 U('Pagluluto','Cooking','Follow and give cooking steps.',{
  w:[['hiwain','Hiwain','slice it'],['igisa','Igisa','sauté it'],['pakuluan','Pakuluan','boil it'],['haluin','Haluin','stir it'],['sibuyas','Sibuyas','onion'],['pagkatapos','Pagkatapos','after that']],
  gr:'Cooking orders put the action first and “ang” before the thing: “Hiwain ang sibuyas.” Steps go “Una …, tapos …”.',
  s:[['Hiwain mo ang sibuyas.','Slice the onion.'],['Igisa mo ang bawang.','Sauté the garlic.'],['Haluin mo ang sabaw.','Stir the soup.']],
  q:[['Ano ang una nating gagawin?','What do we do first?',['Hiwain po ang sibuyas.','Kumain po tayo ng kanin.','Kumanan po tayo.'],['Slice the onion.','Let us eat rice.','Let us turn right.']],
   ['Kumukulo na ang tubig.','The water is boiling.',['Ilalagay ko na po ang gulay.','Matutulog na po ako.','Pabili po ng tubig.'],['I will put in the vegetables now.','I am going to sleep.','May I buy water.']],
   ['Ano ang gagawin sa bawang?','What do we do with the garlic?',['Igisa po sa mantika.','Uminom po ng gamot.','Sumakay po sa jeep.'],['Sauté it in oil.','Take medicine.','Ride the jeep.']]],
  gift:'Garlic and onions to plant for Lola’s kitchen.',binhi:{s_bawang:8,s_sibuyas:8}}),
 U('Bakasyon','Vacation','Say where you will go and when you will be back.',{
  w:[['bakasyon','Bakasyon','vacation'],['pupunta','Pupunta','will go'],['sasakay','Sasakay','will ride'],['babalik','Babalik','will come back'],['barko','Barko','ship'],['maleta','Maleta','suitcase']],
  gr:'“Will do” words repeat the first sound: punta → pupunta, balik → babalik, sakay → sasakay.',
  s:[['Pupunta ako sa Cebu.','I will go to Cebu.','Sa Cebu ako pupunta.'],['Sasakay kami ng barko.','We will ride a ship.'],['Babalik ako sa Lunes.','I will come back on Monday.','Sa Lunes ako babalik.']],
  q:[['Saan ka pupunta?','Where are you going?',['Sa probinsiya po.','Sa Lunes po.','Barko po.'],['To the province.','On Monday.','A ship.']],
   ['Kailan ka babalik?','When will you come back?',['Sa susunod na linggo po.','Sa dagat po.','Kalahating kilo po.'],['Next week.','At the sea.','Half a kilo.']],
   ['Ano ang dala mo?','What are you bringing?',['Isang maleta po.','Kahapon po.','Busog po ako.'],['One suitcase.','Yesterday.','I am full.']]],
  gift:'₱300 and +1 heart with Mang Ben.',pera:300,puso:['ben']}),
 U('Mga Pista','Festivals','Talk about the fiesta and the months.',{
  w:[['pista','Pista','fiesta'],['handaan','Handaan','feast, party'],['parol','Parol','star lantern'],['kakanin','Kakanin','rice cakes'],['pasko','Pasko','Christmas'],['tuwing','Tuwing','every time, every']],
  gr:'“Tuwing Disyembre …” means every December. Month names come from Spanish: Enero, Mayo, Disyembre.',
  s:[['Maligayang Pasko po.','Merry Christmas.'],['May handaan sa plaza.','There is a feast at the plaza.','Sa plaza may handaan.'],['Gumagawa kami ng parol.','We are making a star lantern.']],
  q:[['Kailan ang Pasko?','When is Christmas?',['Sa Disyembre po.','Sa plaza po.','Kakanin po.'],['In December.','At the plaza.','Rice cakes.']],
   ['Ano ang handa ninyo?','What food did you prepare?',['Pansit at kakanin po.','Parol at kandila po.','Maleta at barko po.'],['Noodles and rice cakes.','Lantern and candle.','Suitcase and ship.']],
   ['Pupunta ka ba sa pista?','Will you go to the fiesta?',['Opo, pupunta po ako.','Opo, hinog na po.','Masakit po ang tiyan.'],['Yes, I will go.','Yes, it is ripe.','The stomach hurts.']]],
  gift:'₱300 and +1 heart with Kapitan Rey.',pera:300,puso:['rey']}),
 U('Mga Lugar sa Pilipinas','Places in the Philippines','Name big places and ask if someone has been there.',{
  w:[['pilipinas','Pilipinas','the Philippines'],['isla','Isla','island'],['bulkan','Bulkan','volcano'],['talon','Talon','waterfall'],['bundok','Bundok','mountain'],['nakapunta','Nakapunta','has been to']],
  gr:'“Naka-” says you have done it before: “Nakapunta na ako sa Cebu.” “Hindi pa” means not yet.',
  s:[['Nakapunta na ako sa Maynila.','I have been to Manila.'],['Maraming isla sa Pilipinas.','There are many islands in the Philippines.','Sa Pilipinas maraming isla.'],['Mataas ang bundok.','The mountain is high.']],
  q:[['Nakapunta ka na ba sa Cebu?','Have you been to Cebu?',['Hindi pa po.','Opo, parol po.','Sa Disyembre po.'],['Not yet.','Yes, a lantern.','In December.']],
   ['Ano ang Mayon?','What is Mayon?',['Bulkan po.','Talon po.','Palengke po.'],['A volcano.','A waterfall.','A market.']],
   ['Saan ang Maynila?','Where is Manila?',['Nasa Luzon po.','Nasa mesa po.','Nasa ilalim po.'],['In Luzon.','On the table.','Underneath.']]],
  gift:'₱400 for your trip.',pera:400}),
 U('Mga Alamat','Legends','Follow a short legend and retell it.',{
  w:[['alamat','Alamat','legend'],['noon','Noon','long ago, back then'],['diwata','Diwata','a spirit, fairy'],['nagalit','Nagalit','got angry'],['naging','Naging','became'],['bulaklak','Bulaklak','flower']],
  gr:'Stories use done words: nagalit, naging, tumubo. “Noong unang panahon” means once upon a time.',
  s:[['Noong unang panahon may diwata.','Once upon a time there was a spirit.'],['Nagalit ang diwata.','The spirit got angry.'],['Naging bulaklak ang dalaga.','The young woman became a flower.']],
  q:[['Ano ang alamat?','What is a legend?',['Lumang kuwento po.','Bagong gamot po.','Sariwang gulay po.'],['An old story.','A new medicine.','A fresh vegetable.']],
   ['Kanino galing ang kuwento?','Who did the story come from?',['Sa lola ko po.','Sa Lunes po.','Sa bintana po.'],['From my grandmother.','On Monday.','From the window.']],
   ['Ano ang nangyari sa dalaga?','What happened to the young woman?',['Naging bulaklak po siya.','Bumili po siya ng isda.','Uminom po siya ng tubig.'],['She became a flower.','She bought fish.','She drank water.']]],
  gift:'₱200 and seeds Lola saved for a storyteller.',pera:200,binhi:{s_kamatis:8,s_talong:8}}),
 U('Sine at Telebisyon','Cinema and television','Say what you like to watch.',{
  w:[['pelikula','Pelikula','movie'],['palabas','Palabas','a show'],['manood','Manood','to watch'],['nakakatawa','Nakakatawa','funny'],['nakakatakot','Nakakatakot','scary'],['artista','Artista','actor']],
  gr:'“Nakaka-” + a feeling is something that makes you feel it: nakakatawa (funny), nakakaiyak (makes you cry).',
  s:[['Manood tayo ng pelikula.','Let us watch a movie.'],['Nakakatawa ang palabas.','The show is funny.'],['Magaling ang artista.','The actor is very good.']],
  q:[['Anong oras ang palabas?','What time is the show?',['Alas-singko po.','Sa plaza po.','Nakakatawa po.'],['At five o’clock.','At the plaza.','It is funny.']],
   ['Kumusta ang pelikula?','How was the movie?',['Maganda po at nakakatawa.','Isang kilo po.','Nasa Luzon po.'],['Nice and funny.','One kilo.','In Luzon.']],
   ['Ano ang gusto mong panoorin?','What do you like to watch?',['Komedya po.','Salabat po.','Barko po.'],['Comedy.','Ginger tea.','A ship.']]],
  gift:'₱200. A movie night opens at the plaza, from 5 pm.',pera:200}),
 U('Musika at Sayaw','Music and dance','Talk about songs and dances.',{
  w:[['musika','Musika','music'],['kanta','Kanta','song'],['sayaw','Sayaw','dance'],['gitara','Gitara','guitar'],['tambol','Tambol','drum'],['marunong','Marunong','knows how to']],
  gr:'“Marunong” is “know how to”. Link it to the action with “-ng”: “Marunong akong kumanta.” Answer “kaunti lang” (just a little).',
  s:[['Marunong akong kumanta.','I know how to sing.'],['Sumayaw tayo sa pista.','Let us dance at the fiesta.','Sa pista sumayaw tayo.'],['Maganda ang kanta mo.','Your song is beautiful.']],
  q:[['Marunong ka bang sumayaw?','Do you know how to dance?',['Kaunti lang po.','Alas-singko po.','Bulkan po.'],['Just a little.','At five.','A volcano.']],
   ['Ano ang tinutugtog ni Kai?','What is Kai playing?',['Gitara po.','Pelikula po.','Kakanin po.'],['A guitar.','A movie.','Rice cakes.']],
   ['Kumanta ka naman.','Sing for us.',['Sige po, kakanta ako.','Hindi pa po ako nakapunta.','Pahingi po ng kanin.'],['All right, I will sing.','I have not been there yet.','May I have rice.']]],
  gift:'₱500 and +1 heart with Kapitan Rey, Ate Liza and Kai. You finished all 24 units.',pera:500,puso:['rey','liza','kai']})];
export const HANDA_NA=ARALIN.filter(u=>u.w).length;
// ---- Lola's home remedies, the nurse and the movie night. Lines are [Tagalog, English]
export const SAKIT={sipon:{n:'sipon (a cold)',a:['May sipon po ako.','I have a cold.'],lola:['Halika, apo. Uminom ka ng mainit na salabat.','Come, child. Drink hot ginger tea.'],nars:['Uminom po kayo ng maraming tubig at magpahinga.','Drink plenty of water and rest.']},
 ubo:{n:'ubo (a cough)',a:['May ubo po ako.','I have a cough.'],lola:['Kalamansi at pulot sa maligamgam na tubig. Inumin mo, apo.','Calamansi and honey in warm water. Drink it, child.'],nars:['Uminom po kayo ng maligamgam na tubig at huwag magpuyat.','Drink warm water and do not stay up late.']},
 ulo:{n:'sakit ng ulo (a headache)',a:['Masakit po ang ulo ko.','My head hurts.'],lola:['Humiga ka muna. Lalagyan kita ng malamig na bimpo.','Lie down for a while. I will put a cool cloth on you.'],nars:['Magpahinga po muna kayo sa malamig na lugar.','Rest for a while in a cool place.']}};
export const NARS={bati:['Magandang araw po. Ano po ang nararamdaman ninyo?','Good day. What are you feeling?'],mabuti:['Mabuti naman po.','I am fine.'],ayos:['Mabuti kung ganoon. Ingat po palagi.','That is good. Always take care.'],sara:['Sarado pa po ang health center.','The health center is still closed.']};
export const SINE=[
 {t:'Ang Kalabaw na Ayaw Gumising',e:'The carabao that would not wake up',l:[['Umaga na pero tulog pa ang kalabaw.','It is morning, but the carabao is still asleep.'],['Gising na! Magtatanim pa tayo!','Wake up! We still have planting to do!'],['Gumising siya nang maamoy ang pandesal.','It woke up when it smelled the pandesal.']]},
 {t:'Ang Nawawalang Tsinelas',e:'The missing slipper',l:[['Nasaan ang tsinelas ko?','Where is my slipper?'],['Hinanap niya sa ilalim ng mesa.','She looked for it under the table.'],['Kinuha pala ng aso!','The dog had taken it!']]},
 {t:'Harana sa Bintana',e:'A serenade at the window',l:[['Isang gabi may kumanta sa labas.','One night, someone sang outside.'],['Binuksan niya ang bintana at ngumiti.','She opened the window and smiled.'],['Pero ang tatay niya ang unang lumabas.','But her father came out first.']]}];
export const SINE_TANONG=['Kumusta ang pelikula?','How was the movie?',[['Nakakatawa po!','It was funny!'],['Maganda po!','It was lovely!']]];
// the unit words join the Kwaderno. A word the farm already had keeps its first teacher
for(const u of ARALIN)for(const[id,tl,en]of u.w||[])W[id]||=[tl,en,'celia'];

// ---- version 82: the little marker words, taught through cooking. A card to open any time, never a test.
// m = the three markers of one card: [word, what it does, a sentence, its English]. q = practice: [sentence with ___, answer, choices, why]
export const PANANDA={
 a:{t:'Ang, ng, sa',e:'the three little words',m:[
  ['ang','the star of the sentence: the one we are talking about','Masarap ang adobo.','The adobo is delicious.'],
  ['ng','“of”, or the thing you do something to when YOU are the star. Say it “nang”.','Kumain ako ng adobo.','I ate adobo.'],
  ['sa','where: in, on, at, to','Ilagay ang isda sa kawali.','Put the fish in the pan.']],
  n:'Compare: “Kumain ako ng isda” is about me: I ate fish. “Kinain ko ang isda” is about the fish: I ate THE fish. When ang moves to the food, ako becomes ko.'},
 b:{t:'Si, ni, kay',e:'the same three, for a person’s name',m:[
  ['si','like ang, before a name','Nagluto si Lola.','Lola cooked.'],
  ['ni','like ng, before a name: “of” that person','Masarap ang luto ni Lola.','Lola’s cooking is delicious.'],
  ['kay','like sa, before a name: to or for that person','Ibigay mo ang ulam kay Kuya Dong.','Give the dish to Kuya Dong.']],
  n:'The small words for people change the same way. Like ang: ako, ka, siya. Like ng: ko, mo, niya. Like sa: sa akin, sa iyo, sa kaniya.'},
 q:[['Hiwain mo ___ sibuyas.','ang',['ang','ng','sa'],'The onion is the star: it is the thing being cut.','Cut the onion.'],
  ['Kumain ako ___ kanin.','ng',['ang','ng','sa'],'I am the star (ako), so the rice takes ng.','I ate rice.'],
  ['Ilagay ang isda ___ kawali.','sa',['ang','ng','sa'],'The pan is where it goes.','Put the fish in the pan.'],
  ['Isang kilo ___ kamatis.','ng',['ang','ng','sa'],'Ng is “of”: a kilo of tomatoes.','One kilo of tomatoes.'],
  ['Pumunta ako ___ palengke.','sa',['ang','ng','sa'],'The market is where I went.','I went to the market.'],
  ['Nagluto ___ Lola ng adobo.','si',['si','ni','kay'],'Lola is the star, and Lola is a name.','Lola cooked adobo.'],
  ['Masarap ang luto ___ Lola.','ni',['si','ni','kay'],'The cooking of Lola: “of” before a name is ni.','Lola’s cooking is delicious.'],
  ['Ibigay mo ang ulam ___ Kuya Dong.','kay',['si','ni','kay'],'To a person: kay.','Give the dish to Kuya Dong.']]};
