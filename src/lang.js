// All Tagalog that is taught, in one place so a fluent speaker can check and correct it.
// [square brackets] mark Tagalog: every word inside can be tapped for its meaning. word|meaning overrides the dictionary once.
import{ENG,ITEMS}from'./data.js';
export const D={apo:'grandchild',kumain:'ate',ka:'you',na:'already, now',ba:'(makes it a question)',halika:'come here',kain:'eat',tayo:'all of us',oo:'yes',opo:'yes, with respect',hindi:'no, not',pa:'yet, still',po:'(shows respect)',salamat:'thank you',din:'too',rin:'too',
pakikuha:'please get',ng:'(points to the thing)',kailangan:'need',ko:'I, my',dalhan:'bring to',mo:'you',ako:'I, me',akong:'me',isang:'one',dalawang:'two',tatlong:'three',ang:'the',mga:'(more than one)',pakidiligan:'please water',halaman:'plants',bunutin:'pull out',damo:'grass, weeds',pakainin:'feed',himasin:'stroke gently',kalabaw:'water buffalo',magluto:'cook',tulungan:'help',magbayo:'pound rice',
iyan:'that is',kulang:'not enough',magandang:'good, beautiful',umaga:'morning',hapon:'afternoon',araw:'day',ano:'what',bibilhin:'will buy',mura:'cheap',lang:'only, just',may:'have',barya:'small change',mayroon:'have',wala:'none',suki:'favorite regular customer',magkano:'how much',ito:'this',tumitingin:'looking',para:'stop here',ingat:'take care',sa:'on, in, to',daan:'road',kayo:'you, with respect',malayo:'far',bayan:'town',sasama:'will come along',maraming:'many',isda:'fish',ngayon:'today, now',galing:'skill',gusto:'want, like',busog:'full, not hungry',maaga:'early',aalis:'will leave',bukas:'tomorrow',tulog:'asleep',bata:'child','dahan-dahan':'slowly, gently',pagod:'tired',mahal:'love',namin:'we, our'};
// the kwaderno: id:[word, meaning, who teaches it]. Ingredients are added from data.js
export const W={apo:['Apo','grandchild','lola'],kain:['Kain','eat','lola'],opo:['Opo','yes, with respect','lola'],halika:['Halika','come here','lola'],salamat:['Salamat','thank you','lola'],pakikuha:['Pakikuha','please get','lola'],kailangan:['Kailangan','need','lola'],dalhan:['Dalhan','bring to','lola'],isa:['Isa','one','lola'],dalawa:['Dalawa','two','lola'],tatlo:['Tatlo','three','lola'],halaman:['Halaman','plants','lola'],damo:['Damo','grass, weeds','lola'],kalabaw:['Kalabaw','water buffalo','lola'],luto:['Luto','cook','lola'],tulong:['Tulong','help','lola'],
magkano:['Magkano','how much','nena'],mura:['Mura','cheap','nena'],barya:['Barya','small change','nena'],wala:['Wala','none','nena'],suki:['Suki','favorite regular customer','nena'],
para:['Para po','stop here, please','dong'],ingat:['Ingat','take care','dong'],daan:['Daan','road','dong'],malayo:['Malayo','far','dong'],bayan:['Bayan','town','dong'],
isda:['Isda','fish','ben'],marami:['Marami','many','ben'],gusto:['Gusto','want, like','ben'],busog:['Busog','full, not hungry','ben'],maaga:['Maaga','early','ben'],bukas:['Bukas','tomorrow','ben'],
tulog:['Tulog','asleep','liza'],bata:['Bata','child','liza'],pagod:['Pagod','tired','liza'],mahal:['Mahal','love','liza']};
for(const k in ENG)if(ITEMS[k]){D[k]=D[k]||ENG[k];W[k]=W[k]||[ITEMS[k][0],ENG[k],'lola'];}
// the tool belt: [id, Tagalog, what it does, the jobs it does]
export const TOOLS=[['kamay','Kamay','hand',['pick','egg','lift']],['asarol','Asarol','dig',['dig']],['binhi','Binhi','plant',['plant']],['tubig','Tubig','water',['water']],['itak','Itak','clear',['cut','chop','break']]];
Object.assign(W,{kamay:['Kamay','hand','lola'],asarol:['Asarol','hoe','lola'],binhi:['Binhi','seeds','lola'],tubig:['Tubig','water','lola'],itak:['Itak','big farm knife','lola']});
export const TEACH={lola:'Lola teaches food, work and respect',nena:'Aling Nena teaches buying and money',dong:'Kuya Dong teaches getting around',ben:'Mang Ben teaches fish and time',liza:'Ate Liza teaches family and feelings'};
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
{l:'Maaga ako aalis bukas.',e:'I leave early tomorrow.',w:['maaga','bukas'],r:[['Ingat po kayo.','Take care.',['ingat']]]}],
liza:[
{l:'Tulog na ang bata.',e:'The child is asleep now.',w:['tulog','bata'],r:[['Dahan-dahan po.','Gently, quietly.',['bata']]]},
{l:'Pagod ka na ba?',e:'Are you tired now?',w:['pagod'],r:[['Opo, pagod na po.','Yes, I am tired.',['opo','pagod']],['Hindi pa po.','Not yet.',['pagod']]]},
{l:'Mahal ka namin.',e:'We love you.',w:['mahal'],r:[['Mahal ko rin po kayo.','I love you too.',['mahal']]]}]};
export const LEVEL=[['More English','English is always shown.'],['Halo-halo','Tagalog first. Tap a word, or Ano po?, for help.'],['Tagalog','No English unless you ask for it.']];
export const greet=m=>'[Magandang '+(m<720?'umaga':m<1080?'hapon':'gabi|evening')+', apo!]';
