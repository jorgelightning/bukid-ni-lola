// The calendar: twelve real months, and each month is one week. Only words and numbers here; the rules are in state.js.
export const DAYS=7,TAON=84;
// name, English, season (0 Amihan, 1 Tag-init, 2 Tag-ulan)
export const BUWAN=[['Enero','January',0],['Pebrero','February',0],['Marso','March',1],['Abril','April',1],['Mayo','May',1],['Hunyo','June',2],['Hulyo','July',2],['Agosto','August',2],['Setyembre','September',2],['Oktubre','October',2],['Nobyembre','November',0],['Disyembre','December',0]];
export const LINGGO=[['Lunes','Monday'],['Martes','Tuesday'],['Miyerkules','Wednesday'],['Huwebes','Thursday'],['Biyernes','Friday'],['Sabado','Saturday'],['Linggo','Sunday']];
// one big day in each month. d = the day, p = its picture, mesa = the long table is out, and the judges taste your dish
export const TAMPOK=[
{k:'sinulog',d:7,n:'Sinulog',p:'flag',mesa:1,t:'Sinulog! Drums, dancing, and the long table.'},
{k:'puso',d:5,n:'Puso',p:'puso',t:'Araw ng mga Puso, hearts day. A dish you give away is worth 2 more hearts.'},
{k:'gradwasyon',d:6,n:'Graduation',p:'toga',mesa:1,t:'Graduation at the school. Bring a dish to the long table.'},
{k:'mangga',d:4,n:'Mangga',p:'mangga',t:'Mango harvest. The mangga tree gives twice as much.'},
{k:'pista',d:7,n:'Pista',p:'flag',mesa:1,t:'Pista ng bayan, the town fiesta! Every prize is doubled.'},
{k:'pasukan',d:2,n:'Pasukan',p:'ulan',t:'First day of school, and the first rain. It waters your field.'},
{k:'tanim',d:3,n:'Tanim',p:'palay',t:'Planting day. The neighbors help, so planting takes no lakas.'},
{k:'wika',d:5,n:'Wika',p:'aklat',mesa:1,t:'Language day. Each Tagalog word you practice grows twice, and the long table is out.'},
{k:'ber',d:1,n:'Ber na!',p:'parol',t:'The “ber” months begin, so Christmas is coming.'},
{k:'ani',d:6,n:'Ani',p:'palay',mesa:1,t:'Harvest day. Every palay you pick gives one more, and the long table is out.'},
{k:'undas',d:1,n:'Undas',p:'kandila',t:'Undas. We remember Lolo. Share a dish you cooked with Lola at home.'},
{k:'pasko',d:7,n:'Pasko',p:'parol',mesa:1,t:'Pasko! Noche Buena at the long table, with the whole town.'}];
// days of the week: the palengke pays more, and the teams play at the court
export const TIANGGE=[3,7],LIGA=[2,6];
// making something with the children: month, day, which one of LIKHA
export const GAWAAN=[[1,3,1],[6,6,2],[8,1,0]];
// everyone has one birthday a year: [month, day]
export const KAARAWAN={ben:[0,3],joy:[1,2],nena:[2,3],lola:[3,6],tonyo:[4,3],liza:[5,5],puring:[6,5],andres:[7,2],dong:[8,4],rey:[9,3],kai:[10,5]};
// the star crop of each month. It always grows in that month
export const BIDA=['labanos','kamatis','sibuyas','talong','kamatis','talong','sitaw','labanos','sitaw','talong','labanos','kamatis'];
// ikli 1 = short day, 2 = short day and month, for a narrow phone
export const arawNg=l=>l.map(d=>LINGGO[d-1][0]).join(' and ');
export const petsaText=(b,d,ikli)=>(ikli?LINGGO[d-1][0].slice(0,3):LINGGO[d-1][0])+', '+(ikli>1?BUWAN[b][0].slice(0,3):BUWAN[b][0])+' '+d;
// before version 18 a year was 3 seasons of 10 days. The same season, and never fewer days left in it: [month, day]
export const lumangPetsa=(s,d)=>{const i=[0,2,5][s]*7+d-1;return[Math.floor(i/7),i%7+1];};
