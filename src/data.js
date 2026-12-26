// Game content. Add crops, dishes and goods here.
export const SEASONS=['Amihan','Tag-init','Tag-ulan'];
export const SEASON_NOTE=['cool and dry','hot and dry','the rains'],
// version 84: said in full wherever a season is named
SEASON_SABI=['the cool, dry months','the hot, dry months','the rainy months'];
// days to ripen, seed price, seasons it grows in, regrow = days until it fruits again
export const CROPS={
kangkong:{d:2,seed:8,in:[0,1,2],re:2},kamatis:{d:4,seed:20,in:[0,1],re:2},talong:{d:5,seed:25,in:[1,2],re:2},sitaw:{d:4,seed:18,in:[0,2],re:2},
labanos:{d:3,seed:14,in:[0,2]},gabi:{d:5,seed:24,in:[0,2]},sibuyas:{d:4,seed:14,in:[0,1]},bawang:{d:4,seed:14,in:[0,1]},luya:{d:5,seed:20,in:[0,1,2]},palay:{d:4,seed:12,in:[0,2]}};
// name, sell price, lakas when eaten
export const ITEMS={
kabibe:['Kabibe',4,0],kangkong:['Kangkong',18,4],kamatis:['Kamatis',30,6],talong:['Talong',36,5],sitaw:['Sitaw',28,4],labanos:['Labanos',34,4],gabi:['Gabi',72,5],sibuyas:['Sibuyas',36,2],bawang:['Bawang',36,2],luya:['Luya',70,2],palay:['Palay',32,0],
niyog:['Niyog',28,8],mangga:['Mangga',40,12],sampalok:['Sampalok',22,3],papaya:['Papaya',26,8],malunggay:['Malunggay',16,3],kalamansi:['Kalamansi',14,2],
itlog:['Itlog',40,8],gatas:['Gatas',60,12],kahoy:['Kahoy',8,0],bato:['Bato',6,0],
kanin:['Kanin',10,8],bangus:['Bangus',70,0],
manok:['Manok',50,0],baboy:['Baboy',65,0],toyo:['Toyo',10,0],suka:['Suka',10,0],buntot:['Buntot ng baka',90,0],mani:['Mani',24,4],yelo:['Yelo',8,0],tanglad:['Tanglad',8,0],litson:['Buong baboy',420,0],
tilapia:['Tilapia',45,0],hito:['Hito',60,0],itlogitik:['Itlog ng itik',55,10],
pandesal:['Pandesal',12,10],harina:['Harina',8,0],atsara:['Atsara',95,8],maalat:['Itlog na maalat',135,14],daing:['Daing',105,12],
gurami:['Gurami',55,0],biya:['Biya',30,0],dalag:['Dalag',85,0],ulang:['Ulang',120,0],igat:['Igat',160,0],
lana:['Lana',110,0],kawayan:['Kawayan',12,0],kabute:['Kabute',22,5],pulot:['Pulot',45,12],
darak:['Darak',5,0],patubig:['Patubig',80,0]};
export const ENG={kangkong:'water spinach',kamatis:'tomato',talong:'eggplant',sitaw:'long beans',labanos:'radish',gabi:'taro',sibuyas:'onion',bawang:'garlic',luya:'ginger',palay:'rice plant, cook it at the kalan',niyog:'coconut',mangga:'mango',sampalok:'tamarind',papaya:'green papaya',malunggay:'moringa leaves',kalamansi:'small sour lime',itlog:'egg',gatas:'milk',lana:'wool',kahoy:'wood',bato:'stone',kanin:'cooked rice',bangus:'milkfish',manok:'chicken',baboy:'pork',toyo:'soy sauce',suka:'vinegar',buntot:'oxtail',mani:'peanuts',yelo:'ice',tanglad:'lemongrass',litson:'whole pig',darak:'hen feed',tilapia:'tilapia',hito:'catfish',itlogitik:'duck egg',pandesal:'warm bread roll',harina:'flour',atsara:'pickled papaya',maalat:'salted duck egg',daing:'dried fish',gurami:'gourami',biya:'goby',dalag:'mudfish',ulang:'river prawn',igat:'eel',patubig:'waters the 8 tiles around it',kawayan:'bamboo',kabute:'mushroom',pulot:'honey',kabibe:'seashell'};
// kitchen shelf at the store: [item, price, only in season]
export const SHELF=[['manok',75],['baboy',95],['toyo',18],['suka',18],['buntot',130],['mani',35],['tanglad',14],['yelo',14,1],['litson',650]];
// after = how many different dishes you must have cooked first
// ulam = eaten with rice, so it can be served at dinner
export const DISH={
pitlog:{ulam:1,easy:1,n:'Pritong itlog',eng:'fried egg',need:{itlog:1},p:62,e:24,after:0,art:{base:'#fffdf5',bits:['#f2b93f','#f2a33a','#f2b93f']},tw:[['Malasado','soft, with a runny yolk','#fff3d0'],['Pritong itlog na may kamatis','with tomato','#f6c9b0'],['Pritong itlog na may sibuyas','with onion','#f0dfe6']]},
akang:{ulam:1,easy:1,n:'Adobong kangkong',eng:'greens in soy and vinegar',need:{kangkong:1,toyo:1,suka:1,bawang:1},p:130,e:34,after:0,art:{base:'#5a3a1c',bits:['#2f8f3a','#5cb83f','#2f8f3a','#5cb83f','#e9e2ee','#2f8f3a','#5cb83f']},tw:[['Adobong kangkong na may tokwa','with fried tofu','#8a6238'],['Adobong kangkong na maanghang','spicy','#7a2a1c'],['Binagoongang kangkong','with shrimp paste','#8a4a4a']]},
ptilapia:{ulam:1,easy:1,n:'Pritong tilapia',eng:'fried fish',need:{tilapia:1},p:78,e:32,after:0,art:{leaf:1,base:'#b9772a',bits:['#8a5a2c','#d69a3a','#6b3418','#d69a3a','#8a5a2c']},tw:[['Pritong tilapia, extra lutong','extra crispy','#8a4f1c'],['Tilapia na may toyomansi','with soy and kalamansi','#9a6a2c'],['Sarciadong tilapia','with tomato and egg','#d9703a']]},
ensa:{ulam:1,easy:1,n:'Ensaladang kamatis',eng:'tomato and onion salad',need:{kamatis:1,sibuyas:1},p:98,e:26,after:0,art:{base:'#f1d9c8',bits:['#e5402f','#b65a8a','#e5402f','#e5402f','#b65a8a','#5cb83f','#e5402f']},tw:[['Ensalada na may bagoong','with shrimp paste','#d9a0a0'],['Ensaladang mangga','with green mango','#e6e08a'],['Ensalada na may maalat','with salted egg','#f6d9a0']]},
bukojuice:{inom:1,easy:1,n:'Buko juice',eng:'fresh coconut',need:{niyog:1},p:46,e:24,after:0,art:{cup:1,base:'#eef6fa'},tw:[['Buko juice na may gatas','with milk','#fffdf2'],['Buko pandan','with pandan leaf','#cfeab0'],['Buko juice na may kalamansi','a little sour','#eef0a8']]},
kape:{inom:1,easy:1,n:'Kapeng bigas',eng:'toasted rice coffee',need:{palay:1},p:52,e:28,after:0,art:{cup:3,base:'#4a2a18'},tw:[['Kapeng bigas na may gatas','with milk','#a9794a'],['Kapeng matapang','extra strong','#2a140a'],['Kapeng matamis','sweet','#6b3f1f']]},
salabat:{inom:1,easy:1,n:'Salabat',eng:'hot ginger tea',need:{luya:1},p:98,e:30,after:0,art:{cup:3,base:'#d9963a'},tw:[['Salabat na may pulot','sweet, with honey','#eab03a'],['Salabat na may tanglad','with lemongrass','#c9b85a'],['Salabat na may kalamansi','bright and sour','#e6cf5a']]},
kalamansijuice:{inom:1,easy:1,n:'Kalamansi juice',eng:'cold and sour',need:{kalamansi:1},p:40,e:22,after:0,art:{cup:2,base:'#dfe07a'},tw:[['Kalamansi na may pulot','with honey','#e6c95a'],['Kalamansi na may luya','with ginger','#d9c27a'],['Kalamansi na may pipino','with cucumber','#b9dc8a']]},
sinangag:{n:'Sinangag',eng:'garlic fried rice',need:{kanin:1,bawang:1},p:110,e:35,after:0,art:{base:'#f7edcf',tall:1,bits:['#d69a3a','#b9772a','#d69a3a','#fff','#b9772a','#d69a3a','#fff']},tw:[['Adobo rice','with adobo sauce','#b9772a'],['Bagoong rice','with shrimp paste','#c98a8a'],['Aligue rice','with crab fat','#e8923a']]},
adobo:{ulam:1,n:'Adobong manok',eng:'chicken in soy and vinegar',need:{manok:1,toyo:1,suka:1,bawang:1},p:270,e:55,after:4,art:{base:'#6b3418',bits:['#a9602c','#8a4a20','#c07a3c','#a9602c','#3f6b2c','#8a4a20']},tw:[['Adobo sa gata','creamy, with coconut milk','#e0b98a'],['Adobong puti','the old way, no soy sauce','#d9b27a'],['Adobong tuyo','dry and crispy','#4a2210']]},
tinola:{ulam:1,n:'Tinolang manok',eng:'ginger chicken soup',need:{manok:1,luya:1,papaya:1,malunggay:1},p:310,e:65,after:4,art:{pot:1,base:'#e6d796',bits:['#e8b98a','#2f8f3a','#cfe8a0','#e8b98a','#2f8f3a','#cfe8a0','#2f8f3a']},tw:[['Tinola na may sayote','with chayote','#dfe6a0'],['Tinola na may tanglad','with lemongrass','#d9dc8a'],['Tinola na may sili','with chili leaves','#cfd98a']]},
torta:{ulam:1,n:'Tortang talong',eng:'grilled eggplant omelette',need:{talong:1,itlog:1,sibuyas:1},p:230,e:50,after:4,art:{base:'#e0a93a',bits:['#8a5a2c','#f2cf6a','#6a2c91','#8a5a2c','#f2cf6a']},tw:[['Torta na may giniling','with ground pork','#c98a3a'],['Torta na may keso','with cheese','#f2c94a'],['Tortang maanghang','spicy','#e0803a']]},
gsitaw:{ulam:1,n:'Ginisang sitaw',eng:'sauteed long beans',need:{sitaw:1,bawang:1,sibuyas:1},p:155,e:42,after:4,art:{base:'#8a9a4a',bits:['#2f8f3a','#5cb83f','#e9e2ee','#2f8f3a','#5cb83f','#b65a8a','#2f8f3a']},tw:[['Sitaw at kalabasa','with squash','#e0a03a'],['Ginataang sitaw','in coconut milk','#e9e6c4'],['Ginisang sitaw na may hipon','with shrimp','#e0a08a']]},
sinigang:{ulam:1,n:'Sinigang na baboy',eng:'sour tamarind pork soup',need:{baboy:1,sampalok:1,kamatis:1,labanos:1,gabi:1,kangkong:1},p:560,e:90,after:8,art:{pot:1,base:'#c98f4a',bits:['#d98a78','#e5402f','#2f8f3a','#fbfbf4','#d98a78','#2f8f3a','#5cb83f']},tw:[['Sinigang sa bayabas','sweeter, with guava','#e6a08a'],['Sinigang sa miso','deeper, with miso','#c9a050'],['Sinigang sa mangga','sharp, with green mango','#d9c85a']]},
paksiw:{ulam:1,n:'Paksiw na bangus',eng:'milkfish stewed in vinegar',need:{bangus:1,suka:1,luya:1,bawang:1},p:330,e:60,after:8,art:{base:'#d8c79a',bits:['#9fb0ba','#6f828e','#c9d4da','#e0b23a','#9fb0ba','#3f8f3a','#6f828e']},tw:[['Paksiw sa gata','in coconut milk','#f1ead2'],['Paksiw na may talong','with eggplant','#c9b0c0'],['Paksiw na tuyo','with almost no sauce','#b99a6a']]},
halohalo:{n:'Halo-halo',eng:'shaved ice with milk and fruit',need:{yelo:1,gatas:1,mangga:1,niyog:1},p:330,e:60,after:8,art:{base:'#eef6fa',tall:1,bits:['#8a4fb5','#f2b93f','#c8313a','#5cb83f','#8a4fb5','#f2b93f','#c8313a']},tw:[['Halo-halo na may ube','with purple yam ice cream','#c9a0e0'],['Halo-halo na may leche flan','with custard on top','#f6dc8a'],['Halo-halo na may pinipig','with toasted rice','#efe3c4']]},
mshake:{inom:1,n:'Mango shake',eng:'cold, only in Tag-init',need:{mangga:1,gatas:1,yelo:1},p:175,e:46,after:8,art:{cup:2,base:'#f6b83a'},tw:[['Mango shake na may sago','with tapioca pearls','#e69a3a'],['Mango banana shake','with saging','#f6d98a'],['Green mango shake','very sour','#cfdc6a']]},
karekare:{ulam:1,n:'Kare-kare',eng:'oxtail peanut stew',need:{buntot:1,mani:1,sitaw:1,talong:1},p:520,e:90,after:12,art:{pot:1,base:'#d08a3a',bits:['#7a3f22','#6a2c91','#2f8f3a','#7a3f22','#e9d8a6','#2f8f3a']},tw:[['Kare-kare, extra mani','with more peanut','#b9742a'],['Kare-kareng gulay','all vegetables','#c9a04a'],['Seafood kare-kare','with shrimp and squid','#e09a5a']]},
lechon:{ulam:1,allDay:1,n:'Lechon',eng:'whole roast pig',need:{litson:1,tanglad:1,bawang:1,sibuyas:1},p:1500,e:100,after:12,art:{leaf:1,base:'#b5521f',bits:['#e08a3f','#8f3a12','#e08a3f','#d06c2c','#8f3a12']},tw:[['Lechon Cebu','with lemongrass, no sauce needed','#c9642a'],['Lechon na may sarsa','with thick liver sauce','#8f3a12'],['Lechong maanghang','spicy','#c93a1f']]}};
// lock = who or what opens it: a place in Balik-sigla, or a scene at 10 hearts
Object.assign(DISH,{
pandecoco:{lock:'pan',hint:'Open the panaderya',n:'Pan de coco',eng:'bread with sweet coconut',need:{harina:1,niyog:1},p:125,e:42,after:4,art:{base:'#e6b45a',tall:1,bits:['#c9823a','#f2cf8a','#fffdf5','#c9823a','#f2cf8a']},tw:[['Pan de coco na may pulot','with honey','#eab03a'],['Pan de coco na may ube','with purple yam','#c9a0e0'],['Pan de coco na may keso','with cheese','#f2c94a']]},
siopao:{ulam:1,lock:'pan',hint:'Open the panaderya',n:'Siopao',eng:'steamed pork bun',need:{harina:1,baboy:1,toyo:1,sibuyas:1},p:340,e:62,after:8,art:{base:'#fffaf0',tall:1,bits:['#f1e4d0','#e5503f','#f1e4d0','#fff']},tw:[['Siopao bola-bola','with meatball and egg','#fbeecb'],['Siopao asado','with sweet pork','#f3d0a8'],['Siopao na pinirito','fried golden','#e6b45a']]},
ising:{ulam:1,lock:'andres',hint:'Help Lolo Andres remember',n:'Paksiw ni Nanay Ising',eng:'the dish with no name, and never stir it',need:{bangus:1,suka:1,luya:2,sibuyas:1},p:520,e:85,after:8,art:{pot:1,base:'#e6d9a8',bits:['#9fb0ba','#e0b23a','#c9d4da','#b65a8a','#6f828e','#e0b23a']},tw:[['Nanay Ising, mas maasim','more sour','#e6e08a'],['Nanay Ising na may ampalaya','with bitter melon','#a9c08a'],['Nanay Ising sa dahon','wrapped in leaves','#8fb35a']]}});
// from the gubat
Object.assign(DISH,{
gkabute:{ulam:1,n:'Ginisang kabute',eng:'sauteed forest mushrooms',need:{kabute:2,bawang:1,sibuyas:1},p:190,e:46,after:4,art:{base:'#b98a5a',bits:['#e9d2ac','#c9743a','#f3e2c4','#e9d2ac','#5cb83f','#c9743a','#f3e2c4']},tw:[['Kabute na may itlog','with egg','#f2cf6a'],['Kabute sa gata','in coconut milk','#f1ead2'],['Kabuteng maanghang','spicy','#b5522f']]},
biko:{n:'Biko',eng:'sweet sticky rice',need:{kanin:2,niyog:1,pulot:1},p:205,e:48,after:4,art:{leaf:1,base:'#a8662c',bits:['#c98a3c','#8a4f1c','#e0b06a','#c98a3c','#8a4f1c']},tw:[['Biko na may latik','with toasted coconut','#7a4318'],['Biko na may ube','with purple yam','#9a6ac0'],['Biko na may langka','with jackfruit','#e0a93a']]},
binakol:{ulam:1,n:'Binakol na manok',eng:'chicken and coconut, cooked in bamboo',need:{manok:1,niyog:1,tanglad:1,luya:1,kawayan:1},p:380,e:72,after:8,art:{pot:1,base:'#eef0d2',bits:['#e8b98a','#fffdf5','#5cb83f','#e8b98a','#fffdf5','#cfe8a0','#5cb83f']},tw:[['Binakol na may papaya','with green papaya','#dfe6a0'],['Binakol na may malunggay','with moringa','#cfe0a0'],['Binakol na may sili','a little spicy','#e6c9a0']]}});
// version 125: with milk from the goat or the kalabaw. New dishes go at the end, so old friend links keep their numbers
Object.assign(DISH,{
mgatas:{inom:1,n:'Mainit na gatas',eng:'warm milk with honey',need:{gatas:1,pulot:1},p:160,e:40,after:4,art:{cup:3,base:'#fffaf0'},tw:[['Mainit na gatas na may luya','with ginger','#f6e6b8'],['Mainit na gatas na may ube','with purple yam','#d3b6ea'],['Mainit na gatas na may kape','with coffee','#c9a078']]},
kesoputi:{n:'Kesong puti',eng:'soft white cheese',need:{gatas:2,suka:1},p:215,e:45,after:4,art:{leaf:1,base:'#fffdf5',tall:1,bits:['#f1ead2','#fffaf0','#e6dcc0','#fffaf0','#f1ead2']},tw:[['Kesong puti na may pandesal','with warm bread','#ecc48a'],['Kesong puti na may kamatis','with tomato','#f0b8a0'],['Kesong puti na may pulot','with honey','#f2d583']]},
lecheflan:{n:'Leche flan',eng:'milk and egg custard',need:{itlog:2,gatas:1,pulot:1},p:310,e:58,after:8,art:{base:'#e9a93a',tall:1,bits:['#b5601c','#f6cf6a','#c97a22','#ffe39a','#b5601c','#f6cf6a']},tw:[['Leche flan na may ube','with purple yam','#b08ad0'],['Leche flan na may kalamansi','with a little kalamansi','#efd75a'],['Leche flan na may kape','with coffee','#a8703a']]}});
// the cookbook, in four steps. at = how many different dishes you must have cooked
export const TIER=[{at:0,n:'Unang luto',e:'first food'},{at:4,n:'Lutong bahay',e:'home cooking'},{at:8,n:'Espesyal',e:'weekend food'},{at:12,n:'Pista',e:'party food'}];
// ---- husay, getting better with practice. The same four levels for tools and for dishes
export const ANTAS=[['Baguhan','beginner'],['Marunong','knows how'],['Bihasa','skilled'],['Dalubhasa','expert']];
// s = the stat that counts as practice, at = how much for each level, p = what each level does
export const HUSAY={
asarol:{n:'Asarol',e:'dig',s:'dig',at:[0,30,90,180],p:['Digging takes time and lakas.','Digging takes half the lakas.','You dig almost twice as fast.','Fast digging, and sometimes you find old coins.']},
binhi:{n:'Binhi',e:'plant',s:'plant',at:[0,30,80,160],p:['Each seed grows one plant.','Sometimes a seed comes back to you.','You plant almost twice as fast.','Fast planting, and some harvests give 1 extra.']},
tubig:{n:'Tubig',e:'water',s:'water',at:[0,60,160,320],p:['Water every plant, every day.','Watering takes half the lakas.','You water almost twice as fast.','Fast watering, and the soil stays wet for 2 days.']},
itak:{n:'Itak',e:'clear',s:'clear',at:[0,25,60,120],p:['Rocks and stumps take 2 hits.','Clearing takes half the lakas.','Rocks and stumps break in 1 hit. With a top lakas of 150 you can cut down trees.','1 hit, and twice the kahoy and bato.']}};
export const LUTO={at:[0,3,6,10],p:['Follow the steps with Lola.','Easier steps, and half the lakas.','One pot makes 2 servings.','Your own timpla. It sells for more and gives +1 heart.']};
export const STAR=[0,.8,1,1.25];
// Lola's list, in order: [text, stat, how many]
export const GOALS=[['Kamay: tap the 3 ripe kangkong','pick',3],
['Binhi: choose a seed, then tap dug soil 3 times','plant',3],
['Tubig: tap 3 plants to water them','water',3],
['Asarol: tap the grass to dig 3 tiles','dig',3],
['Itak: clear 5 weeds, rocks or stumps','clear',5],
['When the day is done, sleep in the bed at home','sleep',1],
['Sell something at the crate','sold',1],
['Pick up an egg by the coop','egg',1],
['Cook rice: go in the house and tap the kalan (stove)','rice',1],
['Cook a dish at the kalan','cook',1],
['Serve dinner to a guest at home, 5 to 10 pm','dinner',1],
['Pound rice with Lola at the lusong','bayo',1],
['Kamay: shake a fruit tree','tree',1],
['Cook 3 different dishes','dishes',3],
['Ride the jeepney to the bayan','sakay',1],
['Sell 5 things at the palengke','palengke',5],
['Give 2 animals a home','alaga',2],
['Catch 5 fish at the pier','isda',5],
['Bring a dish to the long table on a fiesta day','fiesta',1],
['Feed the kalabaw some kangkong','kal',1],
['Plow a row with the kalabaw','araro',1],
['Hire Totoy or Nene for a day in the field','upa',1],
['Do 3 things Lola asks in Tagalog','utos',3],
['Grow 5 words until they are ripe','ripe',5],
['Meet 8 people in the bayan','kilala',8],
['Play sungka with Lolo Andres','laro',1],
['Make 3 Tagalog sentences with the neighbors','usap',3],
['Palamuti: put something pretty on the farm','palamuti',1],
['Gubat: pick up 10 things in the forest','tipon',10],
['Gubat: meet 3 wild animals','ligaw',3],
['Dagat: ride a wave with Kai','alon',1],
['Cook 9 different dishes','dishes',9],
['Look at the kalendaryo: tap the clock','kalendaryo',1],
['Serve dinner on 5 evenings','dinner',5],
['Fill a banga, the clay jars by the house','banga',1],
['Pagandahin: build the dirty kitchen','gawa',1],
['Balik-sigla: give something to the town','ambag',1],
['Open a banga and take out what is ready','bukas',1],
['Balik-sigla: open one place in town','proy',1],
['Set food aside for the big feast','tabi',1],
['Pagandahin: build the balon','gawa',2],
['Find 4 kinds of fish at the pier','uri',4],
['Cook 15 different dishes','dishes',15],
['Make something with the children in the bayan','likha',1],
['Reach 10 hearts with someone and hear the story','kwento',1],
['Pagandahin: build the punlaan','gawa',3],
['Balik-sigla: open all three places','proy',3],
['Make 20 Tagalog sentences','usap',20],
['Palamuti: have 12 pretty things on the farm','palamuti',12],
['Gubat: meet all 8 wild animals','ligaw',8],
['Dagat: follow all 12 of Kai’s calls in one ride','sunod',1],
['Find all 8 kinds of fish','uri',8],
['Pagandahin: build the bahay na bato','gawa',4],
['Salu-salo: one table, everybody','salo',1]];
// the list as it was before version 17, when it went in one line. A farm from then has done the first S.goal of these
export const DATING=['pick3','plant3','water3','dig3','clear5','sleep1','sold1','egg1','rice1','cook1','dinner1','bayo1','tree1','dishes3','sakay1','palengke5','alaga2','isda5','fiesta1','kal1','araro1','utos3','ripe5','kilala8','laro1','dishes9','kalendaryo1','banga1','gawa1','ambag1','bukas1','proy1','gawa2','uri4','likha1','kwento1','gawa3','proy3','uri8','gawa4','salo1'];
// after the first six, three cards are open at once: one for the farm, one for the kitchen, one for the town
export const GRUPO={bukid:['Bukid','farm',['sold','egg','bayo','tree','alaga','kal','araro','upa','utos','ripe','palamuti','kalendaryo','gawa','tipon','ligaw']],kusina:['Kusina','kitchen',['rice','cook','dinner','dishes','fiesta','banga','bukas','tabi']],bayan:['Bayan','town',['sakay','palengke','isda','kilala','laro','usap','ambag','proy','uri','likha','kwento','salo','alon','sunod']]};
// the same goals in as few words as possible, for Fewer words
export const MAIKLI={pick3:'Pick 3 kangkong',plant3:'Plant 3 seeds',water3:'Water 3 plants',dig3:'Dig 3 tiles',clear5:'Clear 5 weeds or rocks',sleep1:'Sleep at home',sold1:'Sell one thing',egg1:'Pick up an egg',rice1:'Cook rice',cook1:'Cook a dish',dinner1:'Serve dinner',bayo1:'Pound rice',tree1:'Shake a tree',dishes3:'Cook 3 dishes',sakay1:'Ride the jeepney',palengke5:'Sell 5 in the bayan',alaga2:'Get 2 animals',isda5:'Catch 5 fish',fiesta1:'Bring a dish to a fiesta',kal1:'Feed the kalabaw',araro1:'Plow a row',upa1:'Hire a helper',utos3:'Help Lola 3 times',ripe5:'Grow 5 words',kilala8:'Meet 8 people',laro1:'Play sungka',usap3:'Make 3 sentences',palamuti1:'Place a decoration',tipon10:'Gubat: pick up 10 things',ligaw3:'Meet 3 wild animals',alon1:'Surf with Kai',sunod1:'Follow all 12 calls',ligaw8:'Meet all 8 wild animals',dishes9:'Cook 9 dishes',kalendaryo1:'Tap the clock',dinner5:'Serve 5 dinners',banga1:'Fill a jar',gawa1:'Build the kitchen',ambag1:'Give to the town',bukas1:'Open a jar',proy1:'Open 1 place',tabi1:'Save food for the feast',gawa2:'Build the balon',uri4:'Find 4 kinds of fish',dishes15:'Cook 15 dishes',likha1:'Make a toy with the children',kwento1:'10 hearts with someone',gawa3:'Build the punlaan',proy3:'Open 3 places',usap20:'Make 20 sentences',palamuti12:'12 decorations',uri8:'Find all 8 fish',gawa4:'Build the stone house',salo1:'The big feast'};
// Lola gives this many of her list each day, after the first six
export const PARAMI=3;
export const LOLA=['Start with an egg, apo. Everyone who cooks well started with an egg.','Give a guest something to drink too. Salabat when it rains, buko when it is hot.','Do the same thing a hundred times and your hands will know it better than you do.','Water your plants every day and they will grow while you sleep.','One bag of darak feeds all the hens. Fed hens lay eggs by morning.','Pet the kalabaw every day and bring her kangkong. She gives milk the next day, and when she trusts you, you can ride her and plow.','The sampalok tree behind the coop makes the best sinigang. Shake it once a day.','Your lolo cleared this whole field with one asarol and one stubborn kalabaw.','Crops that do not like the new season will wither. Tap the date to see when it begins.','Each fiesta asks for something different. Read the barangay board, then cook it well.','Cook the rice before the guests come. Ulam without kanin is only half a meal.','Pound rice with me every day, apo. That is how I got these arms.','Rain waters everything. Use the free day to clear more land.','The palengke in the bayan pays more than our crate, most of all on Miyerkules and Linggo. Kuya Dong can take you.'];
// what each season's fiesta hopes for; a matching dish scores higher
export const WISH=[{t:'something hot with sabaw',d:['tinola','sinigang','karekare']},{t:'something cold or maasim',d:['halohalo','paksiw','sinigang']},{t:'something rich for a long rainy night',d:['karekare','adobo','lechon']}];
// animals you can earn. who = the person who has one for you, hearts = how close you must be, price = or what it costs
// eat = what they like, the first one you have is used. A pet is never sold, and never cooked.
export const ALAGA={
aso:{n:'Aso',e:'dog',who:'andres',rides:3,hint:'Ride the jeepney a few times, then talk to Lolo Andres.',say:'She waits for your jeepney every day. I think she chose you.',eat:['kanin','tilapia','hito'],does:'She comes along for a while, then goes off to rest. Tap her to tell her to stay or to come. When she is fed, she brings you something she found each morning.',names:['Bantay','Brownie','Tagpi','Choco','Pepper']},
pusa:{n:'Pusa',e:'cat',who:'joy',hearts:3,hint:'Become friends with Teacher Joy (3 hearts).',say:'This kitten keeps coming to class. She needs a home more than homework.',eat:['tilapia','hito','bangus','kanin'],does:'A warm lap to come home to. Petting her once a day gives you lakas.',names:['Muning','Mingming','Kuting','Puti','Tiger']},
itik:{n:'Itik',e:'duck',who:'ben',hearts:3,hint:'Become friends with Mang Ben (3 hearts).',say:'This one follows my boat and scares the fish. She will like your side of the lake.',eat:['darak','kangkong'],does:'When she is fed, she lays a duck egg by morning.',names:['Kwakwak','Donya','Pilak','Bibe','Tisay']},
biik:{n:'Biik',e:'piglet',who:'tonyo',hearts:3,hint:'Become friends with Mang Tonyo (3 hearts).',say:'The smallest of the litter. I am a butcher, and I could not do it. Take her, and do not tell anyone.',eat:['darak','gabi','papaya'],does:'When she is fed, she digs up a gabi or luya by morning.',names:['Taba','Pinky','Bola','Chicha','Reyna']},
kambing:{n:'Kambing',e:'goat',who:'puring',price:800,hint:'Aling Puring in the palengke has one for ₱800.',say:'She eats everything. Lucky for you, you have a field full of weeds.',eat:['kangkong','malunggay','talong'],does:'When she is fed, she eats weeds in your field overnight and has milk in the morning. Tap her with Kamay to milk her.',sub:'A goat for your farm. When she is fed, she gives milk every morning and eats weeds overnight.',ani:'gatas',names:['Bituin','Pilya','Balbas','Sungay','Gigi']},
// version 125: her wool takes LANA nights to grow back (state.js)
tupa:{n:'Tupa',e:'sheep',who:'puring',price:1200,hint:'Aling Puring in the palengke has one for ₱1,200.',say:'I just cut her wool. Feed her well, and it grows back thick in two nights.',eat:['kangkong','sitaw','labanos'],does:'When she is fed, her wool grows back in 2 nights. Tap her with Kamay to cut it.',sub:'A sheep for your farm. When she is fed, she gives wool every 2 days.',ani:'lana',names:['Ulap','Bulak','Kulot','Mutya','Luna']}};
// the six hens, in the order they join the farm. eat = her favorite snack, one extra heart a day
export const HENS=[
{n:'White hen',eat:['kangkong'],say:'She is the bossy one. She walks in front, and everyone follows.'},
{n:'Red hen',eat:['kamatis'],say:'She is brave. She chased a dog once, and she still talks about it.'},
{n:'Black hen',eat:['malunggay'],say:'She is shy. Sit still, and she comes to you.'},
{n:'Golden hen',eat:['papaya'],say:'She loves attention. She stands where the sun hits her feathers.'},
{n:'Speckled hen',eat:['kanin'],say:'She is always hungry. She knows the sound of the rice pot.'},
{n:'Fluffy hen',eat:['talong'],say:'She cannot see past her own hair. She bumps into things.'}];
export const KAL_NAMES=['Luningning','Inday','Bituin','Maganda','Dalisay'],HEN_NAMES=['Tala','Perla','Pula','Ginger','Corazon','Dilag'];
// people of the bayan. love = food they hope for, talk = when they have nothing new to teach, story as below
export const TAO={
puring:{n:'Aling Puring',job:'vegetable seller',love:['torta','tinola'],yes:'My own talong, and look what you made of it!',ok:'I sell gulay all day and never have time to cook it. Salamat!',gift:['sibuyas','bawang'],talk:'What is wanted changes every morning. Bring me that first.',
 story:['I carried my first basket here when I was nine. Same corner.','I know who is in trouble by what they stop buying.','This corner is yours someday, if you want it. I mean it.']},
tonyo:{n:'Mang Tonyo',job:'butcher',love:['adobo','lechon'],yes:'Now that is how you treat a good piece of pork.',ok:'Hot food at my stall? You will spoil me.',gift:['baboy'],talk:'My meat is cheaper than in the barrio. No jeepney fare to pay for it.',
 story:['I faint when I see a needle. A butcher! Do not tell anyone.','My son is a nurse in Dubai. He calls every Sunday at six.','He is coming home for the fiesta. I have cleaned the house four times.']},
rey:{n:'Kapitan Rey',job:'barangay captain',love:['karekare','sinigang','salabat'],yes:'You could run for kapitan with this dish.',ok:'Salamat. A full kapitan is a kind kapitan.',gift:['kahoy','bato'],talk:'The bakery closed when the bridge broke. We are saving to bring it back.',
 story:['People think I give orders. Mostly I carry chairs.','The bridge took us two years and every family gave something.','I was scared the town would empty. Then you got off the jeep.']},
andres:{n:'Lolo Andres',job:'your Lola\u2019s old friend',love:['paksiw','halohalo','kape'],yes:'Ay. This tastes like 1965.',ok:'Slow food for a slow old man. Salamat, apo.',gift:['niyog'],talk:'I sit here every day. The plaza tells you everything if you wait.',
 story:['Your Lola was the fastest runner in our school. Ask her about the carabao race.','I asked her to the dance in 1961. Your Lolo asked first, by ten minutes.','There was a dish her nanay made. I can taste it, but I lost the name.']},
joy:{n:'Teacher Joy',job:'teacher',love:['sinangag','torta','bukojuice'],yes:'The whole faculty room will be jealous.',ok:'I forgot to eat lunch again. Salamat!',gift:['seeds'],talk:'Come to the school door and we can review your words.',
 story:['I have forty students and thirty chairs. We take turns standing. I stand too.','One boy walks an hour to school. He has never been late.','They want to learn to plant. Could they visit your farm one day?']},
kai:{n:'Kai',job:'surf teacher',love:['halohalo','bukojuice','ptilapia'],yes:'After a swim? This is the best thing in the whole world.',ok:'Food on the beach! Salamat, I forgot lunch again.',gift:['kabibe'],talk:'The sea is never the same two days in a row. Read the sign before you paddle.',
 story:['I learned on a banana trunk. My first real board came from a traveler who left it behind.','I went to the city once, for a job. I could not sleep there. No waves.','Someday I want a surf school here, so the kids never have to leave to find work. You are my first student.']}};
// people who come to dinner. story = what they tell you as you grow closer (at 3, 6 and 9 hearts)
export const FOLK={
dong:{n:'Kuya Dong',job:'jeepney driver',love:['adobo','akang','karekare'],wish:'He wants ulam that keeps on a long drive.',yes:'Even better tomorrow. Save me some for the road?',ok:'Salamat! Anything hot is good after six hours of driving.',gift:['toyo','suka'],
 story:['I drive to the city and back every day. Yours is the only house where someone asks if I have eaten.','My father painted that jeep. Every color is one of his children. I am the yellow one.','When the bridge is fixed, the first ride to the bayan is yours. Free. Front seat.']},
ben:{n:'Mang Ben',job:'fisherman',love:['ptilapia','sinigang','paksiw'],wish:'He likes it maasim, sour enough to close one eye.',yes:'Ay, ang asim! My eye closed by itself. Perfect.',ok:'Masarap. My nanay always made it more sour, but masarap.',gift:['bangus'],
 story:['The lake was low today. I kept the best bangus for this house.','My nanay squeezed the sampalok with her own hands. I have not tasted it like hers until this table.','I am teaching my grandson to fish. Come with us when the rains end. Bring kanin.']},
liza:{n:'Ate Liza',job:'new mother',love:['tinola','torta','gsitaw'],wish:'She has a new baby and needs malunggay.',yes:'This is good for me and the baby. Salamat talaga.',ok:'I sat down to eat while it was hot! Do you know how rare that is?',gift:['itlog','malunggay'],
 story:['The baby slept three hours. Three! I almost cried.','We named her Luningning. Your Lola held her first.','We need a ninang or ninong for the binyag. We talked about it. We want you.']},
nena:{n:'Aling Nena',job:'sari-sari store',love:['karekare','torta','tinola','ensa'],wish:'She is tired of standing and wants something with gulay.',yes:'I should sell this in my store. No, I should eat it all myself.',ok:'You cooked, I sat. That is already the best part.',gift:['seeds'],
 story:['People think I am strict about the listahan. I have never once collected from Ate Liza.','I wanted to be a singer, you know. The videoke at the fiesta? That is my machine.','You are not my customer anymore. You are family. But you still pay for the litson.']}};
