// Game content. Add crops, dishes and goods here.
export const SEASONS=['Amihan','Tag-init','Tag-ulan'];
export const SEASON_NOTE=['cool and dry','hot and dry','the rains'];
export const DAYS=10;
// days to ripen, seed price, seasons it grows in, regrow = days until it fruits again
export const CROPS={
kangkong:{d:2,seed:8,in:[0,1,2],re:2},kamatis:{d:4,seed:20,in:[0,1],re:2},talong:{d:5,seed:25,in:[1,2],re:2},sitaw:{d:4,seed:18,in:[0,2],re:2},
labanos:{d:3,seed:14,in:[0,2]},gabi:{d:5,seed:24,in:[0,2]},sibuyas:{d:4,seed:14,in:[0,1]},bawang:{d:4,seed:14,in:[0,1]},luya:{d:5,seed:20,in:[0,1,2]},palay:{d:4,seed:12,in:[0,2]}};
// name, sell price, lakas when eaten
export const ITEMS={
kangkong:['Kangkong',18,4],kamatis:['Kamatis',30,6],talong:['Talong',36,5],sitaw:['Sitaw',28,4],labanos:['Labanos',34,4],gabi:['Gabi',58,5],sibuyas:['Sibuyas',36,2],bawang:['Bawang',36,2],luya:['Luya',48,2],palay:['Palay',32,0],
niyog:['Niyog',28,8],mangga:['Mangga',40,12],sampalok:['Sampalok',22,3],papaya:['Papaya',26,8],malunggay:['Malunggay',16,3],
itlog:['Itlog',40,8],gatas:['Gatas',60,12],kahoy:['Kahoy',8,0],bato:['Bato',6,0],
manok:['Manok',50,0],baboy:['Baboy',65,0],toyo:['Toyo',10,0],suka:['Suka',10,0],buntot:['Buntot ng baka',90,0],mani:['Mani',24,4],yelo:['Yelo',8,0],tanglad:['Tanglad',8,0],litson:['Buong baboy',420,0],
darak:['Darak',5,0],patubig:['Patubig',80,0]};
export const ENG={kangkong:'water spinach',kamatis:'tomato',talong:'eggplant',sitaw:'long beans',labanos:'radish',gabi:'taro',sibuyas:'onion',bawang:'garlic',luya:'ginger',palay:'rice',niyog:'coconut',mangga:'mango',sampalok:'tamarind',papaya:'green papaya',malunggay:'moringa leaves',itlog:'egg',gatas:'carabao milk',kahoy:'wood',bato:'stone',manok:'chicken',baboy:'pork',toyo:'soy sauce',suka:'vinegar',buntot:'oxtail',mani:'peanuts',yelo:'ice',tanglad:'lemongrass',litson:'whole pig',darak:'hen feed',patubig:'waters the 8 tiles around it'};
// kitchen shelf at the store: [item, price, only in season]
export const SHELF=[['manok',75],['baboy',95],['toyo',18],['suka',18],['buntot',130],['mani',35],['tanglad',14],['yelo',14,1],['litson',650]];
// after = how many different dishes you must have cooked first
export const DISH={
sinangag:{n:'Sinangag',eng:'garlic fried rice',need:{palay:1,bawang:1},p:110,e:35,after:0,steps:['Crush','Fry','Toss'],art:{base:'#f7edcf',tall:1,bits:['#d69a3a','#b9772a','#d69a3a','#fff','#b9772a','#d69a3a','#fff']}},
adobo:{n:'Adobong manok',eng:'chicken in soy and vinegar',need:{manok:1,toyo:1,suka:1,bawang:1},p:270,e:55,after:0,steps:['Brown','Simmer','Reduce'],art:{base:'#6b3418',bits:['#a9602c','#8a4a20','#c07a3c','#a9602c','#3f6b2c','#8a4a20']}},
tinola:{n:'Tinolang manok',eng:'ginger chicken soup',need:{manok:1,luya:1,papaya:1,malunggay:1},p:310,e:65,after:1,steps:['Sauté','Boil','Add greens'],art:{pot:1,base:'#e6d796',bits:['#e8b98a','#2f8f3a','#cfe8a0','#e8b98a','#2f8f3a','#cfe8a0','#2f8f3a']}},
torta:{n:'Tortang talong',eng:'grilled eggplant omelette',need:{talong:1,itlog:1,sibuyas:1},p:230,e:50,after:1,steps:['Grill','Dip','Fry'],art:{base:'#e0a93a',bits:['#8a5a2c','#f2cf6a','#6a2c91','#8a5a2c','#f2cf6a']}},
sinigang:{n:'Sinigang na baboy',eng:'sour tamarind pork soup',need:{baboy:1,sampalok:1,kamatis:1,labanos:1,gabi:1,kangkong:1},p:560,e:90,after:2,steps:['Boil','Sour the broth','Add greens'],art:{pot:1,base:'#c98f4a',bits:['#d98a78','#e5402f','#2f8f3a','#fbfbf4','#d98a78','#2f8f3a','#5cb83f']}},
halohalo:{n:'Halo-halo',eng:'shaved ice with milk and fruit',need:{yelo:1,gatas:1,mangga:1,niyog:1},p:330,e:60,after:3,steps:['Shave','Layer','Pour'],art:{base:'#eef6fa',tall:1,bits:['#8a4fb5','#f2b93f','#c8313a','#5cb83f','#8a4fb5','#f2b93f','#c8313a']}},
karekare:{n:'Kare-kare',eng:'oxtail peanut stew',need:{buntot:1,mani:1,sitaw:1,talong:1},p:520,e:90,after:4,steps:['Soften','Thicken','Finish'],art:{pot:1,base:'#d08a3a',bits:['#7a3f22','#6a2c91','#2f8f3a','#7a3f22','#e9d8a6','#2f8f3a']}},
lechon:{n:'Lechon',eng:'whole roast pig',need:{litson:1,tanglad:1,bawang:1,sibuyas:1},p:1500,e:100,after:5,steps:['Stuff','Turn','Crisp the skin'],art:{leaf:1,base:'#b5521f',bits:['#e08a3f','#8f3a12','#e08a3f','#d06c2c','#8f3a12']}}};
export const STAR=[0,.8,1,1.25];
// Lola's list, in order: [text, stat, how many]
export const GOALS=[['Pick the 3 ripe kangkong','pick',3],['Tap dug soil to plant 3 seeds','plant',3],['Tap your plants to water them','water',3],['Hold the grass and drag to dig 3 tiles','dig',3],['Clear 5 weeds, rocks or stumps','clear',5],['Sleep in the bed at home','sleep',1],['Sell something at the crate','sold',1],['Pick up an egg by the coop','egg',1],['Cook a dish at the kalan','cook',1],['Shake a fruit tree','tree',1],['Cook 3 different dishes','dishes',3],['Bring a dish to the fiesta on day 10','fiesta',1],['Cook all 8 dishes','dishes',8]];
export const LOLA=['Good morning, anak! Water your plants every day and they will grow while you sleep.','One bag of darak feeds all the hens. Fed hens lay eggs by morning.','Pet the kalabaw and she gives milk the next day.','The sampalok tree behind the coop makes the best sinigang. Shake it once a day.','Your lolo cleared this whole field with one asarol and one stubborn kalabaw.','Crops that do not like the new season will wither. Harvest before day 10 ends.','At the fiesta, the judges care about two things: the dish, and how well you cooked it.','Rain waters everything. Use the free day to clear more land.'];
