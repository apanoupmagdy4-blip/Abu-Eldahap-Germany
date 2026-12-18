'use strict';
var AUD={"Hallo":[0.0,0.866],"Hallo, ich bin Anna.":[1.116,1.602],"Guten Morgen":[2.968,0.914],"Guten Morgen, Herr Weber!":[4.132,1.378],"Guten Tag":[5.76,0.818],"Guten Tag, Frau Schmidt.":[6.828,1.442],"Guten Abend":[8.52,0.882],"Guten Abend, Lukas!":[9.652,1.698],"Tschüss":[11.6,0.69],"Tschüss, bis morgen!":[12.54,1.33],"Danke":[14.12,0.594],"Danke für die Hilfe.":[14.964,1.122],"Bitte":[16.336,0.53],"Einen Kaffee, bitte.":[17.116,1.362],"eins":[18.728,0.706],"Eins plus eins ist zwei.":[19.684,1.73],"zwei":[21.664,0.69],"Ich habe zwei Brüder.":[22.604,1.186],"drei":[24.04,0.53],"Wir sind drei Personen.":[24.82,1.314],"vier":[26.384,0.562],"Ich habe vier Stühle.":[27.196,1.25],"fünf":[28.696,0.754],"Ich habe fünf Euro.":[29.7,1.474],"sechs":[31.424,0.594],"Es ist sechs Uhr.":[32.268,1.042],"sieben":[33.56,0.626],"Ich bin sieben Jahre alt.":[34.436,1.346],"acht":[36.032,0.498],"Ich arbeite acht Stunden.":[36.78,1.666],"neun":[38.696,0.738],"Ich habe neun Bücher.":[39.684,1.122],"zehn":[41.056,0.626],"Das kostet zehn Euro.":[41.932,1.378],"rot":[43.56,0.338],"Das Auto ist rot.":[44.148,1.442],"blau":[45.84,0.77],"Der Himmel ist blau.":[46.86,1.122],"grün":[48.232,0.658],"Das Gras ist grün.":[49.14,1.282],"gelb":[50.672,0.706],"Die Banane ist gelb.":[51.628,1.362],"schwarz":[53.24,0.706],"Meine Katze ist schwarz.":[54.196,1.33],"weiß":[55.776,0.882],"Der Schnee ist weiß.":[56.908,1.186],"braun":[58.344,0.738],"Der Tisch ist braun.":[59.332,1.25],"grau":[60.832,0.514],"Der Hund ist grau.":[61.596,1.074],"der Vater":[62.92,0.834],"Mein Vater arbeitet viel.":[64.004,1.554],"die Mutter":[65.808,0.786],"Meine Mutter kocht gern.":[66.844,1.266],"der Bruder":[68.36,0.706],"Ich habe einen Bruder.":[69.316,1.09],"die Schwester":[70.656,0.77],"Meine Schwester heißt Lisa.":[71.676,1.538],"der Sohn":[73.464,0.882],"Mein Sohn ist sechs Jahre alt.":[74.596,1.762],"die Tochter":[76.608,0.962],"Meine Tochter geht zur Schule.":[77.82,1.57],"das Kind":[79.64,0.738],"Das Kind spielt im Garten.":[80.628,1.426],"die Eltern":[82.304,0.898],"Meine Eltern wohnen in Kairo.":[83.452,1.794],"das Brot":[85.496,0.674],"Ich esse Brot zum Frühstück.":[86.42,1.378],"der Apfel":[88.048,1.106],"Ich esse einen Apfel.":[89.404,1.33],"das Wasser":[90.984,0.882],"Ich trinke Wasser.":[92.116,1.042],"der Kaffee":[93.408,0.994],"Ich trinke Kaffee.":[94.652,1.362],"der Tee":[96.264,0.898],"Möchtest du Tee?":[97.412,1.01],"die Milch":[98.672,0.658],"Die Milch ist kalt.":[99.58,1.234],"das Ei":[101.064,0.738],"Ich esse ein Ei.":[102.052,1.058],"der Käse":[103.36,0.898],"Ich mag Käse.":[104.508,0.914],"der Montag":[105.672,0.754],"Am Montag arbeite ich.":[106.676,1.394],"der Dienstag":[108.32,0.834],"Am Dienstag lerne ich Deutsch.":[109.404,1.57],"der Mittwoch":[111.224,0.738],"Am Mittwoch habe ich Zeit.":[112.212,1.378],"der Donnerstag":[113.84,0.994],"Am Donnerstag kommt mein Bruder.":[115.084,1.666],"der Freitag":[117.0,0.85],"Am Freitag bin ich zu Hause.":[118.1,1.81],"der Samstag":[120.16,0.802],"Am Samstag spiele ich Fußball.":[121.212,1.89],"der Sonntag":[123.352,0.818],"Am Sonntag schlafe ich lange.":[124.42,1.698],"das Wochenende":[126.368,0.962],"Das Wochenende ist schön.":[127.58,1.378],"Ägypten":[129.208,0.786],"Ich komme aus Ägypten.":[130.244,1.378],"Deutschland":[131.872,0.722],"Ich wohne in Deutschland.":[132.844,1.41],"Österreich":[134.504,0.946],"Wien liegt in Österreich.":[135.7,1.81],"die Schweiz":[137.76,0.946],"Die Schweiz ist klein.":[138.956,1.314],"Frankreich":[140.52,0.914],"Paris ist in Frankreich.":[141.684,1.538],"England":[143.472,0.93],"Ich möchte nach England reisen.":[144.652,1.714],"Italien":[146.616,0.898],"Ich liebe Italien.":[147.764,1.138],"die Türkei":[149.152,0.898],"Die Türkei ist schön.":[150.3,1.298],"der Lehrer":[151.848,0.882],"Mein Vater ist Lehrer.":[152.98,1.314],"der Arzt":[154.544,0.754],"Der Arzt hilft mir.":[155.548,1.186],"der Student":[156.984,1.122],"Ich bin Student.":[158.356,1.154],"der Koch":[159.76,0.866],"Der Koch kocht Suppe.":[160.876,1.346],"der Verkäufer":[162.472,0.962],"Der Verkäufer ist freundlich.":[163.684,1.682],"der Polizist":[165.616,0.93],"Der Polizist hilft uns.":[166.796,1.458],"der Ingenieur":[168.504,0.802],"Mein Bruder ist Ingenieur.":[169.556,1.442],"die Krankenschwester":[171.248,1.058],"Meine Schwester ist Krankenschwester.":[172.556,2.194],"der Hund":[175.0,0.594],"Mein Hund ist groß.":[175.844,1.154],"die Katze":[177.248,0.834],"Die Katze schläft.":[178.332,0.978],"der Vogel":[179.56,0.914],"Der Vogel singt.":[180.724,1.026],"das Pferd":[182.0,0.722],"Das Pferd ist schnell.":[182.972,1.282],"die Kuh":[184.504,0.594],"Die Kuh gibt Milch.":[185.348,1.154],"der Fisch":[186.752,0.754],"Ich esse gern Fisch.":[187.756,1.25],"das Schaf":[189.256,0.882],"Das Schaf ist weiß.":[190.388,1.266],"die Maus":[191.904,0.738],"Die Maus ist klein.":[192.892,1.17],"der Kopf":[194.312,0.818],"Mein Kopf tut weh.":[195.38,1.506],"die Hand":[197.136,0.722],"Die Hand ist kalt.":[198.108,1.298],"der Arm":[199.656,0.578],"Mein Arm ist stark.":[200.484,1.186],"das Bein":[201.92,0.866],"Mein Bein tut weh.":[203.036,1.234],"das Auge":[204.52,0.69],"Mein Auge ist rot.":[205.46,1.154],"das Ohr":[206.864,0.706],"Mein Ohr ist kalt.":[207.82,1.25],"die Nase":[209.32,0.77],"Meine Nase ist klein.":[210.34,1.25],"der Mund":[211.84,0.594],"Mach den Mund auf!":[212.684,1.122],"ich":[214.056,0.178],"du":[214.484,0.354],"er":[215.088,0.354],"sie":[215.692,0.338],"es":[216.28,0.322],"wir":[216.852,0.37],"ihr":[217.472,0.386],"Sie":[218.108,0.338],"ich bin":[218.696,0.482],"du bist":[219.428,0.562],"er, sie, es ist":[220.24,1.234],"wir sind":[221.724,0.706],"ihr seid":[222.68,0.802],"sie, Sie sind":[223.732,1.042],"Ich bin müde.":[225.024,0.85],"ich habe":[226.124,0.674],"du hast":[227.048,0.946],"er, sie, es hat":[228.244,1.266],"wir haben":[229.76,0.594],"ihr habt":[230.604,0.674],"sie, Sie haben":[231.528,1.106],"die Kinder":[232.884,0.706],"ein Bruder, eine Schwester":[233.84,1.586],"Das ist nicht gut.":[235.676,1.01],"Ich habe kein Auto.":[236.936,1.106]},ACX=null,ABUF=null,SRC=null;
function aload(){try{ACX=new(window.AudioContext||window.webkitAudioContext)();fetch('audio.mp3').then(function(r){return r.arrayBuffer()}).then(function(b){return ACX.decodeAudioData(b)}).then(function(d){ABUF=d}).catch(function(){})}catch(e){}}
function loc(s){var k=AUD[s];if(!k||!ABUF||!ACX)return 0;try{if(ACX.state==='suspended')ACX.resume();if(SRC)try{SRC.stop()}catch(e){}SRC=ACX.createBufferSource();SRC.buffer=ABUF;SRC.connect(ACX.destination);SRC.start(0,k[0],k[1]);return 1}catch(e){return 0}}
aload();
var U=[
{id:'greet',t:'Begrüßungen',ar:'التحيات والتعارف',w:[
['','Hallo','','أهلاً','HAH-lo','Hallo, ich bin Anna.','أهلاً، أنا آنا.'],
['','Guten Morgen','','صباح الخير','GOO-ten MOR-gen','Guten Morgen, Herr Weber!','صباح الخير يا سيد فيبر!'],
['','Guten Tag','','نهارك سعيد','GOO-ten TAHK','Guten Tag, Frau Schmidt.','نهارك سعيد يا سيدة شميت.'],
['','Guten Abend','','مساء الخير','GOO-ten AH-bent','Guten Abend, Lukas!','مساء الخير يا لوكاس!'],
['','Tschüss','','مع السلامة','tchüss','Tschüss, bis morgen!','مع السلامة، أراك غداً!'],
['','Danke','','شكراً','DAN-ke','Danke für die Hilfe.','شكراً على المساعدة.'],
['','Bitte','','من فضلك / عفواً','BIT-te','Einen Kaffee, bitte.','قهوة من فضلك.']]},
{id:'zahl',t:'Zahlen',ar:'الأرقام من 1 إلى 10',w:[
['','eins','','1 (واحد)','ayns','Eins plus eins ist zwei.','واحد زائد واحد يساوي اثنين.'],
['','zwei','','2 (اثنان)','tsvai','Ich habe zwei Brüder.','عندي أخوان.'],
['','drei','','3 (ثلاثة)','drai','Wir sind drei Personen.','نحن ثلاثة أشخاص.'],
['','vier','','4 (أربعة)','feer','Ich habe vier Stühle.','عندي أربعة كراسي.'],
['','fünf','','5 (خمسة)','fünf','Ich habe fünf Euro.','معي خمسة يورو.'],
['','sechs','','6 (ستة)','zeks','Es ist sechs Uhr.','الساعة السادسة.'],
['','sieben','','7 (سبعة)','ZEE-ben','Ich bin sieben Jahre alt.','عمري سبع سنوات.'],
['','acht','','8 (ثمانية)','ahkht','Ich arbeite acht Stunden.','أعمل ثماني ساعات.'],
['','neun','','9 (تسعة)','noyn','Ich habe neun Bücher.','عندي تسعة كتب.'],
['','zehn','','10 (عشرة)','tsayn','Das kostet zehn Euro.','هذا يكلّف عشرة يورو.']]},
{id:'farb',t:'Farben',ar:'الألوان',w:[
['','rot','','أحمر','roht','Das Auto ist rot.','السيارة حمراء.'],
['','blau','','أزرق','blau','Der Himmel ist blau.','السماء زرقاء.'],
['','grün','','أخضر','grühn','Das Gras ist grün.','العشب أخضر.'],
['','gelb','','أصفر','gelp','Die Banane ist gelb.','الموزة صفراء.'],
['','schwarz','','أسود','shvarts','Meine Katze ist schwarz.','قطتي سوداء.'],
['','weiß','','أبيض','vice-s','Der Schnee ist weiß.','الثلج أبيض.'],
['','braun','','بني','braun','Der Tisch ist braun.','الطاولة بنية.'],
['','grau','','رمادي','grau','Der Hund ist grau.','الكلب رمادي.']]},
{id:'fam',t:'Die Familie',ar:'العائلة',w:[
['der','Vater','Väter','الأب','FAH-ter','Mein Vater arbeitet viel.','أبي يعمل كثيراً.'],
['die','Mutter','Mütter','الأم','MUT-ter','Meine Mutter kocht gern.','أمي تحب الطبخ.'],
['der','Bruder','Brüder','الأخ','BROO-der','Ich habe einen Bruder.','عندي أخ.'],
['die','Schwester','Schwestern','الأخت','SHVES-ter','Meine Schwester heißt Lisa.','اسم أختي ليزا.'],
['der','Sohn','Söhne','الابن','zohn','Mein Sohn ist sechs Jahre alt.','ابني عمره ست سنوات.'],
['die','Tochter','Töchter','الابنة','TOKH-ter','Meine Tochter geht zur Schule.','ابنتي تذهب إلى المدرسة.'],
['das','Kind','Kinder','الطفل','kint','Das Kind spielt im Garten.','الطفل يلعب في الحديقة.'],
['die','Eltern','@','الوالدان','EL-tern','Meine Eltern wohnen in Kairo.','والداي يسكنان في القاهرة.']]},
{id:'essen',t:'Essen und Trinken',ar:'الطعام والشراب',w:[
['das','Brot','Brote','الخبز','broht','Ich esse Brot zum Frühstück.','آكل الخبز في الفطور.'],
['der','Apfel','Äpfel','التفاحة','AP-fel','Ich esse einen Apfel.','آكل تفاحة.'],
['das','Wasser','','الماء','VAS-ser','Ich trinke Wasser.','أشرب الماء.'],
['der','Kaffee','','القهوة','KAH-fay','Ich trinke Kaffee.','أشرب القهوة.'],
['der','Tee','','الشاي','tay','Möchtest du Tee?','هل تريد شاياً؟'],
['die','Milch','','الحليب','milkh','Die Milch ist kalt.','الحليب بارد.'],
['das','Ei','Eier','البيضة','ai','Ich esse ein Ei.','آكل بيضة.'],
['der','Käse','','الجبن','KAY-ze','Ich mag Käse.','أحب الجبن.']]},
{id:'woch',t:'Wochentage',ar:'أيام الأسبوع',w:[
['der','Montag','Montage','الاثنين','MOHN-tahk','Am Montag arbeite ich.','يوم الاثنين أعمل.'],
['der','Dienstag','Dienstage','الثلاثاء','DEENS-tahk','Am Dienstag lerne ich Deutsch.','يوم الثلاثاء أتعلم الألمانية.'],
['der','Mittwoch','Mittwoche','الأربعاء','MIT-vokh','Am Mittwoch habe ich Zeit.','يوم الأربعاء عندي وقت.'],
['der','Donnerstag','Donnerstage','الخميس','DON-ners-tahk','Am Donnerstag kommt mein Bruder.','يوم الخميس يأتي أخي.'],
['der','Freitag','Freitage','الجمعة','FRY-tahk','Am Freitag bin ich zu Hause.','يوم الجمعة أكون في البيت.'],
['der','Samstag','Samstage','السبت','ZAMS-tahk','Am Samstag spiele ich Fußball.','يوم السبت ألعب كرة القدم.'],
['der','Sonntag','Sonntage','الأحد','ZON-tahk','Am Sonntag schlafe ich lange.','يوم الأحد أنام طويلاً.'],
['das','Wochenende','Wochenenden','عطلة نهاية الأسبوع','VO-khen-en-de','Das Wochenende ist schön.','عطلة نهاية الأسبوع جميلة.']]},
{id:'land',t:'Länder',ar:'الدول',w:[
['','Ägypten','','مصر','eh-GIP-ten','Ich komme aus Ägypten.','أنا من مصر.'],
['','Deutschland','','ألمانيا','DOYCH-lant','Ich wohne in Deutschland.','أسكن في ألمانيا.'],
['','Österreich','','النمسا','ÖS-ter-raikh','Wien liegt in Österreich.','فيينا في النمسا.'],
['die','Schweiz','','سويسرا','shvaits','Die Schweiz ist klein.','سويسرا صغيرة.'],
['','Frankreich','','فرنسا','FRANK-raikh','Paris ist in Frankreich.','باريس في فرنسا.'],
['','England','','إنجلترا','ENG-lant','Ich möchte nach England reisen.','أريد السفر إلى إنجلترا.'],
['','Italien','','إيطاليا','i-TAH-lyen','Ich liebe Italien.','أحب إيطاليا.'],
['die','Türkei','','تركيا','tür-KAI','Die Türkei ist schön.','تركيا جميلة.']]},
{id:'beruf',t:'Berufe',ar:'المهن',w:[
['der','Lehrer','Lehrer','المعلم','LAY-rer','Mein Vater ist Lehrer.','أبي معلم.'],
['der','Arzt','Ärzte','الطبيب','artst','Der Arzt hilft mir.','الطبيب يساعدني.'],
['der','Student','Studenten','الطالب الجامعي','shtu-DENT','Ich bin Student.','أنا طالب جامعي.'],
['der','Koch','Köche','الطباخ','kokh','Der Koch kocht Suppe.','الطباخ يطبخ شوربة.'],
['der','Verkäufer','Verkäufer','البائع','fer-KOY-fer','Der Verkäufer ist freundlich.','البائع لطيف.'],
['der','Polizist','Polizisten','الشرطي','po-li-TSIST','Der Polizist hilft uns.','الشرطي يساعدنا.'],
['der','Ingenieur','Ingenieure','المهندس','in-zhen-YÖR','Mein Bruder ist Ingenieur.','أخي مهندس.'],
['die','Krankenschwester','Krankenschwestern','الممرضة','KRAN-ken-shves-ter','Meine Schwester ist Krankenschwester.','أختي ممرضة.']]},
{id:'tier',t:'Tiere',ar:'الحيوانات',w:[
['der','Hund','Hunde','الكلب','hunt','Mein Hund ist groß.','كلبي كبير.'],
['die','Katze','Katzen','القطة','KAT-se','Die Katze schläft.','القطة نائمة.'],
['der','Vogel','Vögel','العصفور','FOH-gel','Der Vogel singt.','العصفور يغني.'],
['das','Pferd','Pferde','الحصان','pfayrt','Das Pferd ist schnell.','الحصان سريع.'],
['die','Kuh','Kühe','البقرة','koo','Die Kuh gibt Milch.','البقرة تعطي الحليب.'],
['der','Fisch','Fische','السمكة','fish','Ich esse gern Fisch.','أحب أكل السمك.'],
['das','Schaf','Schafe','الخروف','shahf','Das Schaf ist weiß.','الخروف أبيض.'],
['die','Maus','Mäuse','الفأر','maus','Die Maus ist klein.','الفأر صغير.']]},
{id:'koerp',t:'Körper',ar:'أجزاء الجسم',w:[
['der','Kopf','Köpfe','الرأس','kopf','Mein Kopf tut weh.','رأسي يؤلمني.'],
['die','Hand','Hände','اليد','hant','Die Hand ist kalt.','اليد باردة.'],
['der','Arm','Arme','الذراع','arm','Mein Arm ist stark.','ذراعي قوية.'],
['das','Bein','Beine','الرجل','bain','Mein Bein tut weh.','رجلي تؤلمني.'],
['das','Auge','Augen','العين','OW-ge','Mein Auge ist rot.','عيني حمراء.'],
['das','Ohr','Ohren','الأذن','ohr','Mein Ohr ist kalt.','أذني باردة.'],
['die','Nase','Nasen','الأنف','NAH-ze','Meine Nase ist klein.','أنفي صغير.'],
['der','Mund','Münder','الفم','munt','Mach den Mund auf!','افتح فمك!']]}
];
var G=[
['الضمائر الشخصية',[['ich','أنا'],['du','أنت'],['er','هو'],['sie','هي'],['es','هو/هي لغير العاقل'],['wir','نحن'],['ihr','أنتم'],['sie','هم'],['Sie','حضرتك (رسمي)']]],
['sein — يكون',[['ich bin','أنا'],['du bist','أنت'],['er/sie/es ist','هو/هي'],['wir sind','نحن'],['ihr seid','أنتم'],['sie/Sie sind','هم/حضرتك'],['Ich bin müde.','أنا متعب.']]],
['haben — يملك',[['ich habe','أنا'],['du hast','أنت'],['er/sie/es hat','هو/هي'],['wir haben','نحن'],['ihr habt','أنتم'],['sie/Sie haben','هم/حضرتك'],['Ich habe einen Bruder.','عندي أخ.']]],
['أدوات التعريف والتنكير',[['der Vater','der للمذكر'],['die Mutter','die للمؤنث'],['das Kind','das للمحايد'],['die Kinder','die لكل الجمع'],['ein Bruder, eine Schwester','ein/eine للتنكير']]],
['النفي: nicht و kein',[['Das ist nicht gut.','هذا ليس جيداً — nicht ينفي الفعل أو الصفة'],['Ich habe kein Auto.','ليس عندي سيارة — kein ينفي الاسم']]]
];
var W=[];U.forEach(function(u){u.w=u.w.map(function(r,i){var o={id:u.id+i,u:u.id,art:r[0],de:r[1],pl:r[2],ar:r[3],pr:r[4],ex:r[5],exa:r[6]};o.full=(o.art?o.art+' ':'')+o.de;W.push(o);return o})});
var S;try{S=JSON.parse(localStorage.getItem('dma'))}catch(e){}
S=S||{};S.name=S.name||'';S.xp=S.xp||0;S.streak=S.streak||0;S.last=S.last||'';S.done=S.done||{};S.ws=S.ws||{};S.g=S.g||{};S.sc=S.sc||[];S.pf=S.pf||0;S.pl=S.pl||0;
function save(){try{localStorage.setItem('dma',JSON.stringify(S))}catch(e){}}
var app=document.getElementById('app'),Q,M,SP,TM;
function $(s){return document.querySelector(s)}
function rnd(n){return Math.floor(Math.random()*n)}
function sh(a){return a.slice().sort(function(){return Math.random()-.5})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function V(h){app.innerHTML=h}
function day(t){return new Date(t||Date.now()).toISOString().slice(0,10)}
function touch(){var t=day();if(S.last!==t){S.streak=S.last===day(Date.now()-864e5)?S.streak+1:1;S.last=t}}
function st(){return(S.last===day()||S.last===day(Date.now()-864e5))?S.streak:0}
function doneN(){return U.filter(function(u){return S.done[u.id]>=80}).length}
function learned(){return W.filter(function(w){return(S.ws[w.id]||{}).k}).length}
function uf(id){return U.filter(function(u){return u.id===id})[0]}
function sp(t){return'<button class="sp" data-s="'+esc(t)+'" aria-label="نطق">🔊</button>'}
var voices=[];function lv(){try{voices=speechSynthesis.getVoices()}catch(e){}}lv();try{speechSynthesis.onvoiceschanged=lv}catch(e){}
var tt;function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('show')},3500)}
function dev(t){try{var u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.8;var v=voices.filter(function(x){return x.lang.toLowerCase().indexOf('de')===0})[0];if(v)u.voice=v;u.onerror=function(){toast('تعذّر تشغيل الصوت — اعتمد على النطق المكتوب')};speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('الصوت مش متاح على الجهاز ده — اعتمد على النطق المكتوب')}}
var au;function say(t){var s=t.replace(/\//g,', ');if(loc(s))return;if(!navigator.onLine)return dev(s);try{if(au)au.pause();au=new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=de&q='+encodeURIComponent(s));au.onerror=function(){dev(s)};var p=au.play();if(p&&p.catch)p.catch(function(){dev(s)})}catch(e){dev(s)}}
function grade(w,ok){var s=S.ws[w.id]||(S.ws[w.id]={box:0,due:day(),star:0});if(ok){s.box=Math.min(5,s.box+1);s.k=1}else{s.box=0;s.w=(s.w||0)+1}s.due=day(Date.now()+[0,1,2,4,7,14][s.box]*864e5)}
function dueW(){return W.filter(function(w){var s=S.ws[w.id];return s&&(s.star||s.due<=day())})}
function wrow(w){var s=(S.ws[w.id]||{}).star,p=w.pl==='@'?'<small>يُستخدم بصيغة الجمع فقط</small>':w.pl?' — الجمع: <span class="ltr">die '+esc(w.pl)+'</span>':'';
return'<div class="card"><div class="wl"><span class="de">'+(w.art?'<span class="'+w.art+'">'+w.art+'</span> ':'')+esc(w.de)+'</span><span>'+sp(w.full)+'<button class="st" data-a="star" data-v="'+w.id+'" aria-label="مهمة">'+(s?'★':'☆')+'</button></span></div><div>'+esc(w.ar)+p+'</div><small>النطق: <span class="ltr">'+esc(w.pr)+'</span></small><div class="exs"><span class="ltr">'+esc(w.ex)+'</span> '+sp(w.ex)+'<br>'+esc(w.exa)+'</div></div>'}
function badges(){var l=learned();return[['🌱','أول درس',doneN()>=1],['🔥','3 أيام متتالية',st()>=3],['⭐','100 XP',S.xp>=100],['🎯','نتيجة 100%',S.pf],['📚','20 كلمة',l>=20],['🎮','10 جولات لعب',S.pl>=10]]}
function home(){
if(!S.name){V('<div class="card"><h2>Willkommen! 👋</h2><p>اكتب اسمك عشان نبدأ:</p><input id="nm" class="in" maxlength="20" placeholder="اسمك"><button class="pri" data-a="name">يلا نبدأ</button></div>');return}
var d=doneN(),pc=Math.round(d/U.length*100),n=U.filter(function(u){return!(S.done[u.id]>=80)})[0],avg=S.sc.length?Math.round(S.sc.reduce(function(a,b){return a+b},0)/S.sc.length):0;
V('<h2>أهلاً يا '+esc(S.name)+' 👋</h2><div class="card"><b>مستوى A1</b><div class="bar"><i style="width:'+pc+'%"></i></div><small>'+pc+'% — '+d+' من '+U.length+' وحدات متاحة</small>'+(n?'<button class="pri" data-a="open" data-v="'+n.id+'">متابعة: <span class="l">'+n.t+'</span></button>':'<p>خلّصت كل الوحدات المتاحة 🎉</p>')+'</div><div class="stats"><div><b>'+d+'</b><small>دروس مكتملة</small></div><div><b>'+learned()+'</b><small>كلمات تعلمتها</small></div><div><b>'+st()+'</b><small>أيام متتالية 🔥</small></div><div><b>'+S.xp+'</b><small>XP</small></div><div><b>'+avg+'%</b><small>متوسط الاختبارات</small></div><div><b>'+S.pl+'</b><small>جولات لعب</small></div></div><div class="sc"><button data-a="go" data-v="grammar">📝 Grammatik</button><button data-a="go" data-v="review">🔁 Wiederholung ('+dueW().length+')</button><button data-a="go" data-v="games">🎮 Sprachspiele</button><button data-a="go" data-v="dict">📖 القاموس</button></div><h3>الإنجازات</h3><div class="bd">'+badges().map(function(b){return'<span class="'+(b[2]?'':'lock')+'">'+b[0]+' '+b[1]+'</span>'}).join('')+'</div>')}
function lessons(){V('<h2>الدروس — A1</h2><p class="sub">'+U.length+' وحدات متاحة حالياً. لازم تجتاز اختبار كل درس بـ 80% على الأقل.</p>'+U.map(function(u){var b=S.done[u.id];return'<div class="card"><div class="wl"><div><b class="l">'+u.t+'</b><br><small>'+u.ar+' — '+u.w.length+' كلمة</small></div><span class="badge '+(b>=80?'ok':'')+'">'+(b>=80?'✅ '+b+'%':b!==undefined?b+'%':'جديد')+'</span></div><button class="pri" data-a="open" data-v="'+u.id+'">ابدأ الدرس</button></div>'}).join(''))}
function openU(id){clearInterval(TM);window.scrollTo(0,0);var u=uf(id);V('<div class="top"><button class="alt" data-a="go" data-v="lessons">رجوع</button><b class="l">'+u.t+'</b></div><p class="sub">'+u.ar+'</p>'+u.w.map(wrow).join('')+'<button class="pri" data-a="quiz" data-v="'+id+'">ابدأ اختبار الدرس</button>')}
function gram(){V('<h2>Grammatik — القواعد</h2>'+G.map(function(g){return'<div class="card"><b>'+g[0]+'</b>'+g[1].map(function(r){return'<div class="wl exs"><span class="ltr">'+esc(r[0])+'</span>'+sp(r[0])+'<span>'+esc(r[1])+'</span></div>'}).join('')+'</div>'}).join('')+'<p class="sub">باقي القواعد (تصريف الأفعال، Akkusativ، الأفعال المنفصلة، حروف الجر) هتتضاف في المرحلة الجاية.</p>')}
function opts(w,k){var s={},o=[w[k]];s[w[k]]=1;sh(W).forEach(function(x){if(o.length<4&&!s[x[k]]){s[x[k]]=1;o.push(x[k])}});return sh(o)}
function mkQ(w,ty){
ty=ty||['d2a','a2d','listen','fill','art'][rnd(5)];
if(ty==='art'&&!w.art)ty='d2a';
if(ty==='fill'&&w.ex.indexOf(w.de)<0)ty='a2d';
var q={w:w,ty:ty,pl:0,ol:0};
if(ty==='d2a'){q.p=esc(w.full);q.pl=1;q.o=opts(w,'ar');q.a=w.ar}
else if(ty==='a2d'){q.p=esc(w.ar);q.o=opts(w,'full');q.a=w.full;q.ol=1}
else if(ty==='listen'){q.p='🔊 اسمع واختر الكلمة الصحيحة';q.o=opts(w,'full');q.a=w.full;q.ol=1}
else if(ty==='fill'){q.p=esc(w.ex.replace(w.de,'_____'));q.pl=1;q.o=opts(w,'de');q.a=w.de;q.ol=1}
else{q.p='_____ '+esc(w.de);q.pl=1;q.o=['der','die','das'];q.a=w.art;q.ol=1}
return q}
function expl(q){var w=q.w;return q.ty==='art'?'الأداة الصحيحة: <b class="l">'+w.art+' '+esc(w.de)+'</b> — احفظ الأداة مع الاسم دائماً.':'<b class="l">'+esc(w.full)+'</b> = '+esc(w.ar)+' (<span class="ltr">'+esc(w.pr)+'</span>)'+(q.ty==='fill'?'<br><span class="ltr">'+esc(w.ex)+'</span><br>'+esc(w.exa):'')}
function startQ(o){Q={t:o.t,qs:o.ws.map(function(w){return mkQ(w,o.ty)}),i:0,ok:0,fin:o.fin,re:o.re,back:o.back,bt:o.bt};clearInterval(TM);window.scrollTo(0,0);qShow()}
function qShow(){var q=Q.qs[Q.i];
V('<div class="top"><b class="l">'+esc(Q.t)+'</b><span>'+(Q.i+1)+' / '+Q.qs.length+'</span></div><div class="bar"><i style="width:'+Q.i/Q.qs.length*100+'%"></i></div><div class="q'+(q.pl?' l':'')+'">'+q.p+'</div>'+((q.ty==='listen'||q.ty==='d2a')?'<div class="c">'+sp(q.w.full)+'</div>':'')+'<br>'+q.o.map(function(o,k){return'<button class="opt'+(q.ol?' l':'')+'" data-a="ans" data-v="'+k+'">'+esc(o)+'</button>'}).join('')+'<div id="fb"></div>');
if(q.ty==='listen')setTimeout(function(){say(q.w.full)},250)}
function ans(k){var q=Q.qs[Q.i];if(q.d)return;q.d=1;q.ok=q.o[k]===q.a;if(q.ok)Q.ok++;grade(q.w,q.ok);
document.querySelectorAll('.opt').forEach(function(b,j){if(q.o[j]===q.a)b.classList.add('ok');else if(j===k)b.classList.add('no')});
say(q.w.full);
$('#fb').innerHTML='<div class="ex '+(q.ok?'g':'b')+'">'+(q.ok?'صح ✅':'غلط ❌')+'<br>'+expl(q)+'</div><button class="pri" data-a="qn">'+(Q.i+1>=Q.qs.length?'شوف النتيجة':'التالي')+'</button>'}
function qEnd(){var n=Q.qs.length,pc=Math.round(Q.ok/n*100),msg=Q.fin(pc,Q.ok),bad=Q.qs.filter(function(q){return!q.ok});save();
V('<div class="top"><b class="l">'+esc(Q.t)+'</b></div><div class="big">'+pc+'%</div><p class="c">'+Q.ok+' من '+n+' إجابة صحيحة</p>'+msg+(bad.length?'<h3>الأخطاء</h3>'+bad.map(function(q){return'<div class="card">'+expl(q)+'</div>'}).join(''):'')+'<div class="br2"><button data-a="qr">إعادة</button><button class="pri" style="margin:0" data-a="'+Q.back[0]+'" data-v="'+Q.back[1]+'">'+Q.bt+'</button></div>')}
function lq(id){var u=uf(id);startQ({t:u.t,ws:sh(u.w).slice(0,8),re:function(){lq(id)},back:['go','lessons'],bt:'الدروس',fin:function(pc,ok){touch();S.sc.push(pc);var f=!(S.done[id]>=80);S.done[id]=Math.max(S.done[id]||0,pc);var x=ok*10;if(pc>=80&&f)x+=50;if(pc===100)S.pf=1;S.xp+=x;return pc>=80?'<div class="ex g">✅ اجتزت الدرس! +'+x+' XP</div>':'<div class="ex b">محتاج 80% على الأقل عشان الدرس يتسجل. +'+x+' XP — راجع الدرس وجرب تاني.</div>'}})}
function rev(){var d=dueW(),hard=W.filter(function(w){return(S.ws[w.id]||{}).w}).sort(function(a,b){return S.ws[b.id].w-S.ws[a.id].w}).slice(0,8),stars=W.filter(function(w){return(S.ws[w.id]||{}).star}).length;
V('<h2>Wiederholung — المراجعة</h2><div class="card"><p>كلمات جاهزة للمراجعة: <b>'+d.length+'</b> — مهمة ★: <b>'+stars+'</b></p>'+(d.length?'<button class="pri" data-a="rv">ابدأ المراجعة</button>':'<p>لا توجد كلمات للمراجعة الآن. اعمل اختبار درس أو ضع ★ على كلمات مهمة من القاموس.</p>')+'</div><p class="sub">الكلمة اللي تجاوب عليها صح بترجع بعد يوم ثم 2 ثم 4 ثم 7 ثم 14 يوم. الغلط بيرجّعها للمراجعة فوراً.</p>'+(hard.length?'<h3>كلمات صعبة</h3>'+hard.map(wrow).join(''):''))}
function rv(){startQ({t:'Wiederholung',ws:sh(dueW()).slice(0,10),re:rv,back:['go','review'],bt:'المراجعة',fin:function(pc,ok){touch();S.xp+=ok*5;return'<div class="ex g">+'+ok*5+' XP</div>'}})}
function games(){V('<h2>Sprachspiele</h2>'+[['memory','🃏 Memory Cards','طابق الكلمة الألمانية بمعناها'],['listen','🎧 Listen & Choose','اسمع الكلمة واختار الصحيحة'],['speed','⚡ Speed Challenge','أكبر عدد إجابات في 45 ثانية']].map(function(g){return'<div class="card"><b class="l">'+g[1]+'</b><br><small>'+g[2]+(S.g[g[0]]!==undefined?' — أفضل نتيجة: '+S.g[g[0]]:'')+'</small><button class="pri" data-a="g" data-v="'+g[0]+'">العب</button></div>'}).join('')+'<p class="sub">ألعاب Match و Word Builder و Sentence Builder هتتضاف في المرحلة الجاية.</p>')}
function gend(id,sc,txt,xp){touch();S.xp+=xp;S.pl++;S.g[id]=Math.max(S.g[id]||0,sc);save();V('<div class="big">'+sc+'</div><p class="c">'+txt+'</p><div class="ex g c">+'+xp+' XP</div><div class="br2"><button data-a="g" data-v="'+id+'">العب تاني</button><button class="pri" style="margin:0" data-a="go" data-v="games">الألعاب</button></div>')}
function game(v){clearInterval(TM);window.scrollTo(0,0);if(v==='memory')mem();else if(v==='listen')lis();else spd()}
function mem(){var c=[];sh(W).slice(0,6).forEach(function(w){c.push({k:w.id,t:w.full,l:1,w:w},{k:w.id,t:w.ar,l:0,w:w})});M={c:sh(c),o:[],m:0,mv:0,lock:0};mdraw()}
function mdraw(){V('<div class="top"><b>Memory Cards</b><span>حركات: '+M.mv+'</span></div><div class="grid">'+M.c.map(function(c,i){var up=c.d||M.o.indexOf(i)>=0;return'<button class="mc'+(c.d?' d':'')+(up?' up':'')+(c.l?' l':'')+'" data-a="mc" data-v="'+i+'">'+(up?esc(c.t):'?')+'</button>'}).join('')+'</div>')}
function mtap(i){var c=M.c[i];if(M.lock||c.d||M.o.indexOf(i)>=0)return;M.o.push(i);if(c.l)say(c.w.full);mdraw();
if(M.o.length===2){M.mv++;var a=M.c[M.o[0]],b=M.c[M.o[1]];if(a.k===b.k){a.d=b.d=1;M.o=[];M.m++;mdraw();if(M.m===6)setTimeout(function(){var p=Math.max(10,100-(M.mv-6)*8);gend('memory',p,'نقطة — '+M.mv+' حركة',Math.round(p/5))},600)}else{M.lock=1;setTimeout(function(){M.o=[];M.lock=0;mdraw()},800)}}}
function lis(){startQ({t:'Listen & Choose',ty:'listen',ws:sh(W).slice(0,8),re:lis,back:['go','games'],bt:'الألعاب',fin:function(pc,ok){touch();S.xp+=ok*5;S.pl++;S.g.listen=Math.max(S.g.listen||0,pc);return'<div class="ex g">+'+ok*5+' XP</div>'}})}
function spd(){SP={t:45,s:0};TM=setInterval(function(){SP.t--;var e=$('#tm');if(e)e.textContent=SP.t;if(SP.t<=0){clearInterval(TM);gend('speed',SP.s,'إجابة صحيحة في 45 ثانية',SP.s*3)}},1000);spq()}
function spq(){var q=SP.q=mkQ(W[rnd(W.length)],rnd(2)?'d2a':'a2d');V('<div class="top"><b>Speed Challenge</b><span>⏱ <b id="tm">'+SP.t+'</b> — ✔ '+SP.s+'</span></div><div class="q'+(q.pl?' l':'')+'">'+q.p+'</div>'+q.o.map(function(o,k){return'<button class="opt'+(q.ol?' l':'')+'" data-a="spa" data-v="'+k+'">'+esc(o)+'</button>'}).join(''))}
function dict(){V('<h2>القاموس</h2><input id="dq" class="in" placeholder="ابحث بالألماني أو العربي"><select id="du" class="in"><option value="">كل الوحدات</option>'+U.map(function(u){return'<option value="'+u.id+'">'+u.t+'</option>'}).join('')+'</select><div id="dl"></div>');dl()}
function dl(){var q=($('#dq').value||'').toLowerCase().trim(),u=$('#du').value;$('#dl').innerHTML=W.filter(function(w){return(!u||w.u===u)&&(!q||(w.full+' '+w.ar).toLowerCase().indexOf(q)>=0)}).map(wrow).join('')||'<p class="c">مفيش نتايج</p>'}
function go(v){clearInterval(TM);window.scrollTo(0,0);document.querySelectorAll('#tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v)});({home:home,lessons:lessons,review:rev,games:games,dict:dict,grammar:gram})[v]()}
document.addEventListener('input',function(e){if(e.target.id==='dq')dl()});
document.addEventListener('change',function(e){if(e.target.id==='du')dl()});
document.addEventListener('click',function(e){
var s=e.target.closest('[data-s]');if(s){say(s.dataset.s);return}
var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,v=b.dataset.v;
if(a==='go')go(v);else if(a==='open')openU(v);else if(a==='quiz')lq(v);else if(a==='ans')ans(+v);
else if(a==='qn'){Q.i++;if(Q.i>=Q.qs.length)qEnd();else qShow()}
else if(a==='qr')Q.re();else if(a==='rv')rv();else if(a==='g')game(v);else if(a==='mc')mtap(+v);
else if(a==='spa'){if(SP.q.o[+v]===SP.q.a)SP.s++;spq()}
else if(a==='star'){var x=S.ws[v]||(S.ws[v]={box:0,due:day(),star:0});x.star=x.star?0:1;b.textContent=x.star?'★':'☆';save()}
else if(a==='name'){S.name=($('#nm').value||'').trim()||'صديقي';save();go('home')}});
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
go('home');
