/* Bible Timeline data. Edit freely, then run: node tools/check-data.js
   Years: negative = BC, positive = AD. A range is written -1406..-1400.
   Decimals order things inside a year (30.26 = spring of AD 30; -585.6 = during 586 BC). */
window.TIMELINE = {

/* id|Name|Section|Chapters */
books: `
gen|Genesis|law|50
exo|Exodus|law|40
lev|Leviticus|law|27
num|Numbers|law|36
deu|Deuteronomy|law|34
jos|Joshua|history|24
jdg|Judges|history|21
rut|Ruth|history|4
1sa|1 Samuel|history|31
2sa|2 Samuel|history|24
1ki|1 Kings|history|22
2ki|2 Kings|history|25
1ch|1 Chronicles|history|29
2ch|2 Chronicles|history|36
ezr|Ezra|history|10
neh|Nehemiah|history|13
est|Esther|history|10
job|Job|wisdom|42
psa|Psalms|wisdom|150
pro|Proverbs|wisdom|31
ecc|Ecclesiastes|wisdom|12
sng|Song of Songs|wisdom|8
isa|Isaiah|prophets|66
jer|Jeremiah|prophets|52
lam|Lamentations|prophets|5
ezk|Ezekiel|prophets|48
dan|Daniel|prophets|12
hos|Hosea|prophets|14
jol|Joel|prophets|3
amo|Amos|prophets|9
oba|Obadiah|prophets|1
jon|Jonah|prophets|4
mic|Micah|prophets|7
nam|Nahum|prophets|3
hab|Habakkuk|prophets|3
zep|Zephaniah|prophets|3
hag|Haggai|prophets|2
zec|Zechariah|prophets|14
mal|Malachi|prophets|4
mat|Matthew|gospels|28
mrk|Mark|gospels|16
luk|Luke|gospels|24
jhn|John|gospels|21
act|Acts|acts|28
rom|Romans|letters|16
1co|1 Corinthians|letters|16
2co|2 Corinthians|letters|13
gal|Galatians|letters|6
eph|Ephesians|letters|6
php|Philippians|letters|4
col|Colossians|letters|4
1th|1 Thessalonians|letters|5
2th|2 Thessalonians|letters|3
1ti|1 Timothy|letters|6
2ti|2 Timothy|letters|4
tit|Titus|letters|3
phm|Philemon|letters|1
heb|Hebrews|letters|13
jas|James|letters|5
1pe|1 Peter|letters|5
2pe|2 Peter|letters|3
1jn|1 John|letters|5
2jn|2 John|letters|1
3jn|3 John|letters|1
jud|Jude|letters|1
rev|Revelation|letters|22
`,

/* id|Name|Start|End|Summary */
eras: `
beginnings|Beginnings|-4174|-2167|Creation, the fall, the flood and the scattering of the nations.
patriarchs|The Patriarchs|-2166|-1527|Abraham, Isaac, Jacob and Joseph: the family of promise.
exodus|Exodus and Wilderness|-1526|-1407|Out of Egypt, covenant at Sinai, forty years in the desert.
conquest|Conquest and Judges|-1406|-1051|Israel enters the land and is ruled by judges.
united|The United Kingdom|-1050|-931|Saul, David and Solomon.
divided|The Divided Kingdom|-930|-723|Israel in the north, Judah in the south, until Samaria falls.
judah|Judah Alone|-722|-587|From Hezekiah to the last kings of Jerusalem.
exile|The Exile|-586|-539|Jerusalem in ruins, its people in Babylon.
return|Return and Rebuilding|-538|-400|Temple, law and walls restored under Persia.
between|Between the Testaments|-399|-7|No book of the Protestant canon is set here; empires change around Judea.
christ|The Life of Christ|-6|30.27|Birth, ministry, death and resurrection of Jesus.
church|The Early Church|30.28|100|From Pentecost to the vision on Patmos.
`,

/* reference|Title|Date|Basis|Why it sits here
   Basis: D = the text gives a date or datable ruler   C = counted from ages and year-totals in the text
          S = placed by the order of the story         T = traditional or scholarly estimate
          U = undated; placed by theme or setting */
passages: `
gen 1-2|Creation and Eden|-4174|C|Adding up the Hebrew genealogies back from Abraham gives about this year. Many readers hold that the lists skip generations or were never meant to be totalled.
gen 3|The fall|-4173|S|Follows Eden directly; the text gives no year.
gen 4|Cain and Abel|-4100|S|Before the birth of Seth, when Adam was 130 (Gen 5:3).
gen 5|From Adam to Noah|-4044..-2618|C|The ages at fatherhood in this chapter run from Seth's birth to Noah's sons.
gen 6-8|The flood|-2518|C|1,656 years after Adam by the Hebrew text, in Noah's 600th year (Gen 7:6). The Greek and Samaritan texts give other totals.
gen 9|Covenant with Noah|-2517|S|Straight after Noah leaves the ark.
gen 10|The table of nations|-2450|S|The generations after Noah's sons, before and after Babel.
gen 11:1-9|The tower of Babel|-2417|S|Often tied to Peleg, in whose days 'the earth was divided' (Gen 10:25).
gen 11:10-32|From Shem to Abram|-2516..-2091|C|Counted by the ages at fatherhood after the flood.
job 1-3|Job's losses and lament|-2000|T|Undated. Job's wealth in herds, long life and priest-like role in his family suit the patriarchs' world. The writing may be much later.
job 4-31|Job and his three friends|-2000|T|Same setting as the opening chapters.
job 32-37|Elihu speaks|-2000|T|Same setting as the opening chapters.
job 38-42|The LORD answers Job|-2000|T|Same setting as the opening chapters.
gen 12|The call of Abram|-2091|C|Abram was 75 (Gen 12:4). Counted back from the exodus through the 430 years of Exod 12:40.
gen 13-14|Lot, and Melchizedek|-2085|S|Between Abram's arrival and the birth of Ishmael.
gen 15|The covenant of the pieces|-2082|S|Before Ishmael is conceived.
gen 16|Hagar and Ishmael|-2080|C|Abram was 86 (Gen 16:16).
gen 17|The covenant of circumcision|-2067|C|Abraham was 99 (Gen 17:1).
gen 18-19|Three visitors; Sodom destroyed|-2067|S|Within the year before Isaac's birth (Gen 18:10).
gen 20-21|Isaac is born|-2066|C|Abraham was 100 (Gen 21:5).
gen 22|The binding of Isaac|-2050|S|Isaac is old enough to carry the wood; his age is not given.
gen 23|The burial of Sarah|-2029|C|Sarah died at 127 (Gen 23:1), when Isaac was 37.
gen 24|A wife for Isaac|-2026|C|Isaac was 40 (Gen 25:20).
gen 25|Jacob and Esau; Abraham dies|-2006..-1991|C|Isaac was 60 at the twins' birth (25:26); Abraham died at 175 (25:7).
gen 26|Isaac among the Philistines|-1980|S|Placed loosely; the chapter gives Esau's marriage at 40 (26:34), about 1966 BC.
gen 27-28|The stolen blessing; Bethel|-1929|C|Worked back from Jacob's age of 130 before Pharaoh (47:9) and Joseph's age.
gen 29-30|Jacob with Laban|-1929..-1909|C|Twenty years in Laban's house (Gen 31:38).
gen 31-33|Jacob wrestles and returns|-1909|C|At the end of the twenty years.
gen 34-36|Shechem, Bethel, Esau's line|-1900|S|After the return; Isaac's death at 180 (35:28) falls later, about 1886 BC.
gen 37|Joseph is sold|-1898|C|Joseph was 17 (Gen 37:2).
gen 38|Judah and Tamar|-1895|S|'At that time', beside Joseph's sale (Gen 38:1).
gen 39-40|Joseph in prison|-1897..-1887|S|Between his sale at 17 and his rise at 30.
gen 41|Joseph rises to power|-1885|C|Joseph was 30 (Gen 41:46).
gen 42-45|The brothers in Egypt|-1877|C|After two years of famine (Gen 45:6).
gen 46-47|Jacob moves to Egypt|-1876|C|Jacob was 130 (Gen 47:9). 430 years before the exodus (Exod 12:40).
gen 48-50|Blessings; Jacob and Joseph die|-1859..-1805|C|Jacob died at 147 (47:28), Joseph at 110 (50:26).
exo 1|Slavery in Egypt|-1700..-1526|S|The new king 'who did not know Joseph' cannot be named with certainty.
exo 2|Moses is born and flees|-1526..-1486|C|Moses was 80 at the exodus (Exod 7:7); Acts 7:23 puts his flight at about 40.
exo 3-4|The burning bush|-1447|S|Shortly before Moses returned to Egypt.
exo 5-11|The plagues|-1446.3|S|The months leading to the first Passover.
exo 12-13|Passover and exodus|-1446|D|480 years before Solomon's fourth year (1 Kgs 6:1). Many scholars prefer about 1260 BC, on archaeological grounds.
exo 14-15|Through the sea|-1446|S|Days after the Passover.
exo 16-18|Manna, water and Jethro|-1445.8|D|The second and third months after leaving Egypt (16:1; 19:1).
exo 19-24|The covenant at Sinai|-1445.7|D|Israel reached Sinai in the third month (Exod 19:1).
exo 25-31|Instructions for the tabernacle|-1445.6|S|During Moses' forty days on the mountain (24:18).
exo 32-34|The golden calf|-1445.5|S|At the end of the forty days.
exo 35-40|The tabernacle is built|-1445|D|Set up on the first day of the second year (Exod 40:17).
lev 1-7|Laws of sacrifice|-1444.95|S|Spoken from the newly raised tent (Lev 1:1).
lev 8-10|Priests ordained; Nadab and Abihu|-1444.94|S|The first days of tabernacle worship.
lev 11-15|Clean and unclean|-1444.93|S|Given at Sinai before Israel set out.
lev 16|The Day of Atonement|-1444.92|S|After the death of Aaron's sons (Lev 16:1).
lev 17-27|A holy people|-1444.91|S|Given at Mount Sinai (Lev 27:34).
num 1-4|The first census|-1444.88|D|First day of the second month, second year (Num 1:1).
num 5-9|Preparing to leave|-1444.87|D|Includes the second Passover (Num 9:1).
num 10-12|From Sinai towards Canaan|-1444.8|D|They set out on the 20th of the second month (Num 10:11).
num 13-14|The spies and the refusal|-1444.7|S|The turning point that led to forty years in the desert.
num 15-19|Korah and the wilderness years|-1444..-1407|S|The text says little about these decades.
psa 90|A prayer of Moses|-1410|T|The heading names Moses; its theme of a dying generation suits the wilderness.
num 20-21|Miriam and Aaron die; the bronze snake|-1407|D|Aaron died in the fortieth year (Num 33:38).
num 22-25|Balaam|-1406.8|S|Israel is camped in Moab, near the end of the forty years.
num 26-36|A new generation counted|-1406.7|S|On the plains of Moab before the crossing.
deu 1-4|Moses looks back|-1406.5|D|First day of the eleventh month, fortieth year (Deut 1:3). Many scholars date the finished book later.
deu 5-11|Hear, O Israel|-1406.5|S|Part of the same address in Moab.
deu 12-26|The law restated|-1406.5|S|Part of the same address in Moab.
deu 27-30|Blessing, curse and choice|-1406.4|S|The covenant renewed in Moab (Deut 29:1).
deu 31-34|The song and death of Moses|-1406.3|C|Moses died at 120 (Deut 34:7).
jos 1-5|Crossing the Jordan|-1406|D|Tenth day of the first month (Josh 4:19), forty years after the exodus.
jos 6-8|Jericho and Ai|-1406|S|The first campaign after the crossing.
jos 9-12|Southern and northern campaigns|-1405..-1400|C|Caleb's ages (Josh 14:7-10) point to about seven years of war.
jos 13-22|The land is divided|-1399|C|After the main wars; Caleb was 85.
jos 23-24|Joshua's farewell|-1380|T|Joshua died at 110 (24:29), but his birth year is not given.
jdg 1-2|An unfinished conquest|-1380..-1370|S|After Joshua's death.
jdg 17-18|Micah's idol and the Danites|-1370|T|Told last but set early: Moses' grandson is priest (18:30).
jdg 19-21|War with Benjamin|-1365|T|Told last but set early: Aaron's grandson Phinehas serves (20:28).
jdg 3|Othniel, Ehud and Shamgar|-1367..-1229|C|Adding up the years of oppression and rest. Judges may overlap, so dates are approximate.
jdg 4-5|Deborah and Barak|-1209|C|After Ehud's eighty years of rest and twenty of oppression (4:3).
jdg 6-8|Gideon|-1162|C|After forty years' rest and seven of oppression.
jdg 9|Abimelech|-1122|C|Three years, after Gideon's forty.
rut 1-4|Ruth and Boaz|-1120|T|'When the judges ruled' (1:1), three generations before David (4:21-22).
jdg 10-12|Jephthah and the minor judges|-1106|D|Jephthah says Israel has held the land 300 years (11:26).
1sa 1-3|Hannah and young Samuel|-1105..-1090|T|Counted loosely back from Saul's reign, when Samuel is old.
jdg 13-16|Samson|-1085..-1065|T|Within the forty years of Philistine rule (13:1).
1sa 4-6|The ark is captured|-1080|T|At Eli's death; more than twenty years before Mizpah (7:2).
1sa 7|Victory at Mizpah|-1060|S|After the ark had been twenty years at Kiriath-jearim (7:2).
1sa 8-12|Saul becomes king|-1050|C|Forty years before David (Acts 13:21).
1sa 13-15|Saul is rejected|-1040|S|Earlier in his reign, before David appears.
1sa 16|David is anointed|-1025|S|While David is still a youth; he was 30 at his accession.
1sa 17-18|David and Goliath|-1022|S|Before David's years at court.
1sa 19-20|David flees Saul|-1015|S|After his marriage to Michal.
psa 59|When Saul's men watched the house|-1015|S|The heading ties it to 1 Samuel 19:11.
1sa 21-22|Nob and the cave of Adullam|-1014|S|The start of David's years on the run.
psa 34,56|David among the Philistines|-1014|S|The headings tie these to Gath (1 Sam 21:10-15).
psa 52|Against Doeg|-1014|S|The heading ties it to the betrayal at Nob (1 Sam 22:9).
psa 57,142|Prayers from the cave|-1014|S|The headings place David in a cave.
1sa 23-24|David spares Saul|-1013|S|In the wilderness of Judah and En Gedi.
psa 54,63|Hunted in the wilderness|-1013|S|Psalm 54 names the Ziphites (1 Sam 23:19); 63 names the Judean desert.
psa 7|Concerning Cush the Benjaminite|-1013|T|Cush is unknown, but a hostile Benjaminite suits Saul's time.
1sa 25-27|Abigail; David at Ziklag|-1012|C|David spent sixteen months with the Philistines (27:7).
1sa 28-31|The death of Saul|-1010|C|The end of Saul's reign, when David was 30.
1ch 1-9|Genealogies from Adam|-1010|U|These lists span Adam to the return from exile. They are placed where they lead, at the start of David's story; the book was written after 538 BC.
1ch 10|Saul's death retold|-1010|S|Parallel to 1 Samuel 31.
2sa 1-4|David king in Hebron|-1010..-1003|C|Seven years and six months (2 Sam 5:5).
2sa 5|Jerusalem captured|-1003|C|David then reigned 33 years in Jerusalem (5:5).
1ch 11-12|David's mighty men|-1003|S|Parallel to 2 Samuel 5 and 23.
2sa 6|The ark comes to Jerusalem|-1000|S|After Jerusalem became David's city.
1ch 13-16|The ark, with songs|-1000|S|Parallel to 2 Samuel 5-6.
psa 24,105|Songs for the ark|-1000|T|1 Chronicles 16 quotes Psalm 105 at the ark's arrival; Psalm 24 suits the same procession.
psa 96,106|More songs heard at the ark|-1000|T|Both are quoted in 1 Chronicles 16:23-36, though the finished psalms may be later.
2sa 7|God's covenant with David|-995|S|After David had rest in his house (7:1).
1ch 17|The covenant retold|-995|S|Parallel to 2 Samuel 7.
psa 2,110|The Lord's anointed king|-995|T|Royal psalms close to the promise of 2 Samuel 7. Acts 4:25 credits David with Psalm 2.
2sa 8-10|David's wars|-994..-990|S|After the covenant and before Bathsheba.
1ch 18-20|David's wars retold|-994..-990|S|Parallel to 2 Samuel 8-12 and 21.
psa 60|After defeat, a plea|-993|S|The heading names the wars of 2 Samuel 8.
2sa 11-12|David and Bathsheba|-990|S|During the war with Ammon, before Solomon's birth.
psa 32,51|Confession and forgiveness|-990|S|The heading of 51 names Nathan's visit; 32 matches it in theme.
2sa 13-14|Amnon, Tamar and Absalom|-986..-980|C|Two years, three years, then two more (13:23, 38; 14:28).
2sa 15-18|Absalom's revolt|-976|S|After Absalom's years of winning support (15:7).
psa 3|Fleeing from Absalom|-976|S|The heading says so.
2sa 19-20|David returns; Sheba's revolt|-975|S|Straight after Absalom's death.
2sa 21|Famine and the Gibeonites|-974|T|An appendix; its events may belong earlier in the reign.
psa 18|David's song of deliverance|-973|T|The same song as 2 Samuel 22.
2sa 22-23|David's last songs|-972|S|Presented as looking back over his life.
2sa 24|The census and the threshing floor|-973|S|Late in the reign; the site becomes the temple.
1ch 21-22|A site for the temple|-973|S|Parallel to 2 Samuel 24.
psa 30|For the dedication of the house|-973|T|The heading links it to a dedication, perhaps of the temple site.
psa 4-6,8-9,11-17,19-23,25-29,31|Psalms of David, book one|-1010..-970|T|The headings name David but no event, so they span his reign.
psa 35-41|Psalms of David, book one, the last part|-1010..-970|T|The headings name David but no event.
psa 53,55,58,61-62,64-65,68-70|Psalms of David, book two|-1010..-970|T|The headings name David but no event.
psa 86,101,103,108-109,138-141,143-145|Later psalms of David|-1010..-970|T|The headings name David; they were gathered into the later books of the Psalter.
psa 122,124,131,133|David's songs of ascents|-1010..-970|T|The headings name David; pilgrims sang them later.
psa 50,73,75-78,80-82|Psalms of Asaph|-1000..-722|T|Asaph led worship under David (1 Chr 16:5); some may come from his later guild.
psa 42-49,84-85,87-88|Psalms of the sons of Korah|-1000..-600|T|Temple singers' psalms, hard to date. Psalm 43 completes 42.
1ch 23-27|Priests, singers and officers|-971|S|When David was old (23:1).
1ch 28-29|David hands on the plans|-970|S|David's last assembly.
1ki 1-2|Solomon takes the throne|-970|C|After David's forty years (2:11).
psa 72|A prayer for the king|-970|T|The heading names Solomon.
1ki 3-4|Solomon's wisdom|-968|S|Early in the reign.
2ch 1|Solomon asks for wisdom|-968|S|Parallel to 1 Kings 3.
sng 1-8|Song of Songs|-965|T|Linked with Solomon by its heading; some date the language later.
1ki 5-7|The temple is built|-966..-959|D|Begun in Solomon's fourth year (6:1), finished in the eleventh (6:38).
2ch 2-4|The temple is built, retold|-966..-959|D|Parallel to 1 Kings 5-7; 3:2 gives the date.
psa 127|Unless the LORD builds the house|-960|T|The heading names Solomon.
1ki 8|The temple is dedicated|-959|D|In the seventh month (8:2), at or just after completion.
2ch 5-7|Glory fills the temple|-959|D|Parallel to 1 Kings 8.
psa 132,135-136|Songs for the temple|-959|T|Solomon's prayer echoes Psalm 132 (2 Chr 6:41); the refrain of 136 was sung that day (2 Chr 7:3).
pro 1-9|A father's wisdom|-950|T|The heading names Solomon; the final collection is later.
pro 10-24|Proverbs of Solomon and the wise|-950|T|The heading in 10:1 names Solomon.
1ki 9-10|Solomon's splendour|-946|C|After twenty years of building (9:10).
2ch 8-9|The queen of Sheba|-946|C|Parallel to 1 Kings 9-10.
ecc 1-12|Ecclesiastes|-935|T|By tradition Solomon in old age; many scholars place the book after the exile.
1ki 11|Solomon turns away|-935|S|When Solomon was old (11:4).
pro 30-31|Sayings of Agur and Lemuel|-900|U|Neither man is known elsewhere; placed among the kings.
1ki 12-13|The kingdom divides|-930|D|Fixed by working back from Assyrian records through the reigns in Kings.
2ch 10-11|Rehoboam's folly|-930|D|Parallel to 1 Kings 12.
1ki 14|Judgment on Jeroboam; Shishak invades|-925|D|The fifth year of Rehoboam (14:25).
2ch 12|Shishak plunders Jerusalem|-925|D|The fifth year of Rehoboam (12:2).
2ch 13|Abijah's war|-913|D|The eighteenth year of Jeroboam (13:1).
1ki 15|Asa and Baasha|-913..-886|D|Dated by the years of the rival kings.
2ch 14-16|Asa's reform and lapse|-910..-869|D|Dated by the years of Asa's reign.
1ki 16|Omri and Ahab|-886..-874|D|Dated by the years of Asa (16:8, 23, 29).
1ki 17|Elijah and the widow|-863|S|Early in Ahab's reign, before the drought ends.
1ki 18|Fire on Mount Carmel|-860|S|In the third year of drought (18:1).
1ki 19|The still small voice|-860|S|Straight after Carmel.
1ki 20-21|Ben-hadad; Naboth's vineyard|-857|S|In Ahab's last years.
1ki 22|Ahab dies at Ramoth-gilead|-853|D|The year of the battle of Qarqar, where Assyria lists Ahab as an opponent.
2ch 17-18|Jehoshaphat and Ahab|-870..-853|D|Reform in his third year (17:7); alliance at Ahab's end.
2ch 19-20|Jehoshaphat's victory in song|-850|S|After Ahab's death.
psa 83|Against a league of nations|-850|T|Its list of enemies is often compared with 2 Chronicles 20.
2ki 1-2|Elijah taken up|-852|S|At the start of Joram's reign.
2ki 3-4|Elisha's miracles|-850|S|In the reign of Joram of Israel.
2ki 5-7|Naaman; Samaria besieged|-848|S|Elisha's ministry under Joram.
2ki 8|Hazael; Jehoram of Judah|-848..-841|D|Dated by the kings' years (8:16, 25).
2ch 21|Jehoram's bad reign|-848..-841|D|Parallel to 2 Kings 8.
oba 1|Obadiah against Edom|-585|T|Jerusalem's fall fits verses 11-14; some prefer the 840s BC.
2ki 9-10|Jehu's revolt|-841|D|Assyria records Jehu's tribute in this year.
2ki 11|Athaliah and young Joash|-841..-835|D|Six years in hiding (11:3).
2ch 22-23|Athaliah overthrown|-841..-835|D|Parallel to 2 Kings 11.
jol 1-3|Joel|-830|U|Joel names no king. Dates from about 830 to 400 BC are proposed; this is the older traditional place.
2ki 12|Joash repairs the temple|-812|D|His twenty-third year (12:6).
2ch 24|Joash's rise and fall|-812..-796|D|Parallel to 2 Kings 12.
2ki 13|The death of Elisha|-798|D|Under Jehoash of Israel.
2ki 14|Amaziah and Jeroboam II|-796..-767|D|Dated by both kings' years.
2ch 25|Amaziah's pride|-796..-767|D|Parallel to 2 Kings 14.
jon 1-4|Jonah and Nineveh|-770|D|Jonah served in the time of Jeroboam II (2 Kgs 14:25).
amo 1-6|Amos: let justice roll|-760|D|Under Uzziah and Jeroboam II, two years before the earthquake (1:1).
amo 7-9|Amos: five visions|-760|D|The same short ministry.
hos 1-3|Hosea's marriage|-755|D|Begins under Jeroboam II (1:1).
hos 4-14|Hosea: come, return|-750..-725|T|The unrest and Assyrian treaties fit Israel's last decades.
2ki 15|Uzziah, and five kings of Israel|-767..-735|D|Assyrian records mention Menahem and Pekah.
2ch 26-27|Uzziah and Jotham|-767..-735|D|Parallel to 2 Kings 15.
isa 1-5|Isaiah's opening charge|-740|T|A preface to the book; probably early in his ministry.
isa 6|Isaiah's vision|-740|D|'In the year that King Uzziah died' (6:1).
mic 1-3|Micah: judgment on both capitals|-735..-722|D|Under Jotham, Ahaz and Hezekiah (1:1); Samaria still stands.
isa 7-9|Immanuel and the great light|-734|D|The attack on Ahaz by Syria and Israel (7:1).
isa 10-12|Assyria, and the shoot of Jesse|-730|T|Assyria is the present threat.
2ch 28|Ahaz shuts the temple|-735..-715|D|The reign of Ahaz.
2ki 16|Ahaz and the Assyrian altar|-732|D|Assyria took Damascus in 732 BC.
2ki 17|The fall of Samaria|-722|D|The ninth year of Hoshea (17:6); also in Assyrian records.
isa 13-14|Oracle against Babylon|-715|D|The section closes 'in the year King Ahaz died' (14:28).
isa 15-19|Oracles against Moab, Damascus, Egypt|-715|T|Grouped with the oracle dated to Ahaz's death.
2ch 29-31|Hezekiah's reform and Passover|-715|D|In his first year (29:3).
psa 120-121,123,125,128-130,134|Songs of ascents|-715|U|Undated pilgrim songs. Placed beside Hezekiah's great Passover as a fitting setting.
pro 25-29|Proverbs copied by Hezekiah's men|-710|D|The heading says so (25:1).
isa 20|Isaiah's sign against Egypt|-711|D|The year Assyria took Ashdod (20:1).
isa 21-23|Oracles on Babylon, Jerusalem, Tyre|-710|T|Placed with the surrounding oracles.
mic 4-7|Micah: Bethlehem, and what is good|-710|T|Probably in Hezekiah's reign; compare Jeremiah 26:18.
isa 24-27|The world judged, death swallowed up|-708|U|No date is given; placed by its position in the book.
isa 28-35|Woes, and a highway home|-705..-701|T|The Egyptian alliance fits the years before Sennacherib came.
isa 38-39|Hezekiah's illness; envoys from Babylon|-702|D|Fifteen years were added to his life (38:5), before the siege was over (38:6).
2ki 20|Hezekiah's fifteen years|-702|D|Parallel to Isaiah 38-39.
isa 36-37|Sennacherib at the gates|-701|D|Hezekiah's fourteenth year (36:1); Sennacherib's own annals describe it.
2ki 18-19|Jerusalem delivered|-701|D|Parallel to Isaiah 36-37. Chapter 18 opens earlier, with Hezekiah's reform.
2ch 32|Sennacherib retold|-701|D|Parallel to 2 Kings 18-20.
isa 40-48|Comfort my people|-690|T|By tradition Isaiah's later years, looking ahead to exile and Cyrus. Many scholars date these chapters to about 540 BC.
isa 49-55|The suffering servant|-690|T|As for chapters 40-48.
isa 56-66|New heavens and a new earth|-685|T|By tradition late Isaiah; many scholars place them after the return.
2ki 21|Manasseh and Amon|-697..-640|D|Fifty-five years and two years (21:1, 19).
2ch 33|Manasseh repents|-697..-640|D|Parallel to 2 Kings 21, adding his captivity.
nam 1-3|Nahum: Nineveh will fall|-650|D|After Thebes fell in 663 BC (3:8) and before Nineveh fell in 612.
zep 1-3|Zephaniah: the day of the LORD|-630|D|In the days of Josiah (1:1), probably before his reform.
jer 1|The call of Jeremiah|-627|D|Josiah's thirteenth year (1:2).
jer 2-6|Broken cisterns|-626|T|Early preaching under Josiah (3:6).
2ki 22-23|The book of the law found|-622|D|Josiah's eighteenth year (22:3). Chapter 23 runs on to his death in 609.
2ch 34-35|Josiah's Passover|-622|D|Josiah's eighteenth year (35:19); he died in 609.
jer 11-12|The broken covenant|-620|T|Often linked with Josiah's reform.
jer 7-10|The temple sermon|-609|T|Matches the sermon dated in Jeremiah 26:1.
jer 26|Jeremiah on trial|-609|D|The beginning of Jehoiakim's reign (26:1).
hab 1-3|Habakkuk: the just shall live by faith|-607|T|Babylon is rising (1:6) but has not yet struck Judah.
jer 14-20|Drought, potter and lament|-607|T|Undated sayings, usually set under Jehoiakim.
jer 25|Seventy years|-605|D|Jehoiakim's fourth year (25:1).
jer 46-49|Oracles against the nations|-605|D|Opens with Carchemish (46:2); the oracle on Elam is a little later (49:34).
jer 45|A word for Baruch|-605|D|Jehoiakim's fourth year (45:1).
dan 1|Daniel taken to Babylon|-605|D|Jehoiakim's third year by Babylonian counting (1:1).
jer 36|The scroll burned|-604|D|Jehoiakim's fourth and fifth years (36:1, 9).
dan 2|The great statue|-603|D|Nebuchadnezzar's second year (2:1).
jer 35|The Rechabites|-599|S|Under Jehoiakim, with Babylonian raiders in the land (35:11).
jer 13|The linen belt|-598|T|The king and queen mother (13:18) are probably Jehoiachin and Nehushta.
2ki 24|Jehoiachin carried off|-597|D|Nebuchadnezzar's eighth year (24:12); the Babylonian Chronicle dates it to March 597 BC.
jer 22-23|Shepherds and the righteous Branch|-597|T|Messages to Judah's last kings.
jer 24|Two baskets of figs|-597|D|After Jehoiachin was taken (24:1).
jer 29|Letter to the exiles|-596|D|After the first deportation (29:2).
dan 3|The fiery furnace|-595|U|No year is given in the Hebrew text; the Greek has the eighteenth year.
jer 27-28|The yoke and Hananiah|-593|D|Zedekiah's fourth year (28:1).
jer 50-51|Babylon will fall|-593|D|Sent to Babylon in Zedekiah's fourth year (51:59).
ezk 1-3|Ezekiel sees God's glory|-593|D|Fifth year of Jehoiachin's exile (1:2).
ezk 4-7|The siege acted out|-593|S|Soon after his call.
ezk 8-11|Glory leaves the temple|-592|D|The sixth year (8:1).
ezk 12-19|Parables of judgment|-591.5|S|Between the dated visions of chapters 8 and 20.
ezk 20-23|A rebellious house|-591|D|The seventh year (20:1).
ezk 24|The siege begins|-588|D|Tenth day of the tenth month, ninth year (24:1), about January 588 BC.
jer 21|Zedekiah asks for a word|-588|S|Babylon is attacking (21:2).
jer 34|Slaves freed and retaken|-588|S|During the siege (34:7).
jer 37-38|Jeremiah in the cistern|-587|S|During and after a pause in the siege (37:5).
ezk 29-31|Against Pharaoh|-587|D|Dated to the tenth and eleventh years; one oracle (29:17) is from 571 BC.
jer 30-31|The new covenant|-587|T|Undated; placed beside the hope of chapter 32.
jer 32-33|Jeremiah buys a field|-587|D|Zedekiah's tenth year (32:1).
ezk 25-28|Against Tyre and the neighbours|-586|D|The eleventh year (26:1).
2ki 25|Jerusalem falls|-586|D|Nebuchadnezzar's nineteenth year (25:8). Some reckon 587 BC. The last verses reach 561.
2ch 36|The last kings of Judah|-609..-538|D|Runs from Josiah's death to the decree of Cyrus.
jer 39|The city is taken|-586|D|Zedekiah's eleventh year (39:2).
jer 52|Jerusalem's fall retold|-586|D|Parallel to 2 Kings 25; the last verses reach 561 BC.
jer 40-41|Gedaliah murdered|-585.6|S|The seventh month after the fall (41:1).
lam 1-5|Lamentations|-585.5|T|Written in fresh grief over the ruined city.
psa 74,79|Psalms over the ruined temple|-585.5|T|Asaph psalms that describe the sanctuary destroyed.
jer 42-44|Flight to Egypt|-585.4|S|After Gedaliah's murder.
ezk 32-33|News reaches the exiles|-585|D|The twelfth year (33:21).
ezk 34-39|Shepherd, dry bones and Gog|-580|S|After the news of the fall and before the vision of 573.
psa 137|By the rivers of Babylon|-575|S|It speaks from the exile.
ezk 40-48|The new temple|-573|D|The twenty-fifth year of exile (40:1).
dan 4|Nebuchadnezzar humbled|-570|T|Late in his reign, which ended in 562 BC.
psa 89,102|How long, O LORD?|-570|T|Psalm 89 mourns a fallen crown and 102 a ruined Zion. The heading of 89 names Ethan, so part may be older.
dan 7|Four beasts and the Son of Man|-553|D|Belshazzar's first year (7:1). Many scholars date Daniel's visions to the 160s BC.
dan 8|The ram and the goat|-551|D|Belshazzar's third year (8:1).
dan 5|The writing on the wall|-539|D|The night Babylon fell, October 539 BC.
dan 6|The lions' den|-538.5|S|Under Darius the Mede, just after Babylon fell.
dan 9|The seventy weeks|-538.5|D|The first year of Darius (9:1).
ezr 1-2|The decree of Cyrus|-538|D|Cyrus's first year (1:1).
psa 126|When the LORD restored Zion|-537|T|It looks back on the return.
ezr 3|Altar and foundation|-536|D|The second year after the return (3:8).
psa 107|Gathered from the lands|-536|T|It thanks God for gathering the scattered (107:3).
dan 10-12|The last vision|-536|D|The third year of Cyrus (10:1).
ezr 4|Opposition to the builders|-535..-445|D|Begins under Cyrus and jumps ahead to Artaxerxes (4:7).
hag 1-2|Haggai: consider your ways|-520|D|Four messages dated within Darius's second year.
zec 1-6|Zechariah's night visions|-519.5|D|Dated to Darius's second year (1:1, 7).
ezr 5-6|The temple finished|-520..-515|D|Finished in the sixth year of Darius (6:15).
zec 7-8|True fasting|-518|D|Darius's fourth year (7:1).
psa 146-150|The closing hallelujahs|-515|U|Undated; often linked with second-temple worship.
psa 92-95,97-100|The LORD reigns|-515|U|Undated temple hymns, placed with the restored temple. They may be older.
psa 111-118|Hallel psalms|-515|U|Undated; sung at the great feasts of the second temple.
est 1|Vashti's refusal|-483|D|The third year of Ahasuerus, probably Xerxes (1:3).
zec 9-14|The humble king|-480|U|Undated oracles, usually placed later than chapters 1-8.
est 2|Esther becomes queen|-479|D|The seventh year of Ahasuerus (2:16).
est 3-10|For such a time as this|-474|D|The twelfth year (3:7); the deliverance came the next spring.
ezr 7-8|Ezra comes to Jerusalem|-458|D|The seventh year of Artaxerxes (7:7).
ezr 9-10|The mixed marriages|-457|D|From the ninth month into the new year (10:9, 17).
psa 1,119|Delight in the law|-450|U|Undated; both prize the written law, so they are placed near Ezra.
psa 10,33,66-67,71,91,104|Psalms without a setting|-450|U|No heading or event dates these. They rest here near the time the Psalter was gathered.
neh 1-2|Nehemiah's prayer and journey|-445|D|The twentieth year of Artaxerxes (1:1; 2:1).
neh 3-7|The walls rebuilt|-444.8|D|Fifty-two days (6:15).
neh 8-10|Ezra reads the law|-444.7|D|The seventh month (8:2).
neh 11-12|The walls dedicated|-444.5|S|After the city was resettled.
mal 1-4|Malachi: will a man rob God?|-435|T|A governor rules (1:8) and its complaints match Nehemiah 13.
neh 13|Nehemiah's second visit|-432|D|After the thirty-second year of Artaxerxes (13:6).
jhn 1:1-18|In the beginning was the Word|-4174|U|John opens before creation, echoing Genesis 1:1, then moves to the Word made flesh. Placed where it begins.
jhn 1:19-51|John's witness and the first disciples|27.9|S|Just after Jesus' baptism, which John looks back on (1:32-34).
luk 1|Gabriel's two announcements|-6|D|In the days of Herod (1:5), who is usually said to have died in 4 BC.
mat 1|Genealogy and birth of Jesus|-5|D|Before Herod's death (2:1).
luk 2|The manger; the boy in the temple|-5|D|Before Herod's death. The temple visit at twelve (2:42) falls about AD 8.
mat 2|The wise men; flight to Egypt|-4.5|D|Herod killed boys up to two years old (2:16) and died soon after.
luk 3|John the Baptist preaches|27.7|D|The fifteenth year of Tiberius (3:1), AD 27-29 depending on how it is counted.
mat 3|Jesus is baptised|27.8|S|At the start of the ministry, when Jesus was about thirty (Luke 3:23).
mrk 1|Baptism and first days in Galilee|27.8|S|Mark opens with the baptism.
mat 4|Tempted in the wilderness|27.85|S|Straight after the baptism.
luk 4|Tempted; rejected at Nazareth|27.85|S|Straight after the baptism.
jhn 2|Cana, and the temple cleansed|28.2|D|Near Passover (2:13), forty-six years into the temple's rebuilding (2:20).
jhn 3|Nicodemus|28.27|S|In Jerusalem around that Passover.
jhn 4|The woman at the well|28.4|S|On the way back to Galilee.
mrk 2-3|Healing, sabbath and the Twelve|28.5|S|Early Galilean ministry.
luk 5-6|Disciples called; sermon on the plain|28.5|S|Early Galilean ministry.
jhn 5|Healing at Bethesda|28.75|S|At an unnamed feast (5:1).
mat 5-7|The Sermon on the Mount|28.6|S|Early in the Galilean ministry.
mat 8-10|Miracles; the Twelve sent out|28.7|S|Galilean ministry, arranged partly by theme.
luk 7-8|The centurion, the widow, the sower|28.8|S|Galilean ministry.
mat 11-12|John's question; opposition grows|28.85|S|John is in prison (11:2).
mat 13|Parables of the kingdom|28.9|S|Galilean ministry.
mrk 4-5|Parables and power|28.9|S|Galilean ministry.
mrk 6|Five thousand fed|29.25|S|John 6:4 places this near Passover.
mat 14|Five thousand fed; walking on water|29.25|S|John 6:4 places this near Passover.
jhn 6|The bread of life|29.25|D|Near Passover (6:4).
mrk 7-8|Beyond Galilee; Peter's confession|29.5|S|After the feeding of the five thousand.
mat 15-16|You are the Christ|29.5|S|After the feeding of the five thousand.
mrk 9|The transfiguration|29.6|S|Six days after Peter's confession (9:2).
mat 17-18|Transfiguration; life together|29.6|S|Six days after Peter's confession (17:1).
luk 9|Confession, glory, and the road|29.6|S|Jesus sets his face towards Jerusalem (9:51).
jhn 7-8|At the Feast of Tabernacles|29.78|D|Autumn, six months before the last Passover (7:2).
jhn 9|A man born blind|29.8|S|After the Feast of Tabernacles.
luk 10-13|The good Samaritan; the narrow door|29.85|S|On the long journey to Jerusalem.
jhn 10|The good shepherd|29.95|D|Closes at the Feast of Dedication, in winter (10:22).
luk 14-18|The prodigal son and other parables|30.05|S|On the journey to Jerusalem.
jhn 11|Lazarus raised|30.15|S|Shortly before the last Passover (11:55).
mat 19-20|Towards Jerusalem|30.18|S|The last journey through Judea.
mrk 10|The rich man; Bartimaeus|30.18|S|The last journey through Judea.
luk 19|Zacchaeus; into Jerusalem|30.24|S|Jericho, then the start of the last week.
mat 21-23|Palm Sunday and the temple|30.25|S|The first days of the last week. Many prefer AD 33 for the crucifixion.
mrk 11-12|The king enters; hard questions|30.25|S|The first days of the last week.
luk 20-21|Questions, and signs of the end|30.25|S|The first days of the last week.
jhn 12|A grain of wheat|30.25|D|Six days before Passover (12:1).
mat 24-25|The Olivet discourse|30.252|S|In the last week, on the Mount of Olives.
mrk 13|Keep awake|30.252|S|In the last week, on the Mount of Olives.
jhn 13-17|In the upper room|30.255|S|The night before the cross.
mat 26|The last supper and arrest|30.255|D|At Passover (26:17).
mrk 14|Gethsemane|30.255|D|At Passover (14:12).
luk 22|The new covenant in his blood|30.255|D|At Passover (22:7).
mat 27|The crucifixion|30.26|D|Under Pontius Pilate, governor AD 26-36. AD 30 and 33 fit best.
mrk 15|The crucifixion|30.26|D|Under Pontius Pilate, governor AD 26-36.
luk 23|The crucifixion|30.26|D|Under Pontius Pilate, governor AD 26-36.
jhn 18-19|The crucifixion|30.26|D|Under Pontius Pilate, governor AD 26-36.
mat 28|He is risen|30.265|S|The first day of the week.
mrk 16|The empty tomb|30.265|S|The first day of the week.
luk 24|The road to Emmaus|30.265|S|The first day of the week.
jhn 20|Mary, and Thomas|30.265|S|The first day of the week and eight days later.
jhn 21|Breakfast by the sea|30.27|S|Within the forty days of Acts 1:3.
act 1|The ascension|30.37|D|Forty days after the resurrection (1:3).
act 2|Pentecost|30.4|D|Fifty days after Passover.
act 3-5|The church in Jerusalem|31|S|The first years, not dated in the text.
act 6-7|Stephen|33|S|Before Paul's conversion.
act 8|Philip in Samaria|33.5|S|After Stephen's death.
act 9|Saul on the Damascus road|34|C|Worked back from Galatians 1:18 and 2:1.
act 10-11|Cornelius; the church at Antioch|40|S|Before the famine under Claudius (11:28).
act 12|James killed, Peter freed|44|D|Herod Agrippa I died in AD 44 (12:23).
jas 1-5|James|46|T|Often thought an early letter; James was killed in AD 62.
act 13-14|The first missionary journey|47|S|After Agrippa's death and before the council.
gal 1-6|Galatians|48|T|Silent on the council of Acts 15, so perhaps just before it; others say about AD 55.
act 15|The council at Jerusalem|49|S|Between the first two journeys.
act 16-17|Philippi to Athens|50|S|The second journey.
act 18|Paul in Corinth|51|D|An inscription at Delphi dates Gallio's term (18:12) to about AD 51-52.
1th 1-5|1 Thessalonians|51|D|Written after Timothy joined Paul in Corinth (3:6; Acts 18:5).
2th 1-3|2 Thessalonians|51|T|Usually placed soon after the first letter.
act 19|Riot in Ephesus|54|C|Over two years there (19:8-10) after Corinth.
1co 1-16|1 Corinthians|55|D|Written from Ephesus before Pentecost (16:8).
2co 1-13|2 Corinthians|56|S|From Macedonia (7:5), after leaving Ephesus.
rom 1-16|Romans|57|S|Before the last trip to Jerusalem (15:25), probably from Corinth.
act 20-21|Farewell to Ephesus; arrest|57|S|Paul hurries to reach Jerusalem by Pentecost (20:16).
act 22-26|Trials in Jerusalem and Caesarea|57..59|D|Two years until Festus replaced Felix (24:27).
act 27-28|Shipwreck, and Rome|60|D|A winter voyage under Festus, then two years in Rome (28:30).
eph 1-6|Ephesians|61|T|From prison (6:20), traditionally in Rome.
col 1-4|Colossians|61|T|From prison (4:18), sent with the same messenger as Ephesians.
phm 1|Philemon|61|T|From prison, linked with Colossians by its names.
php 1-4|Philippians|62|T|From prison; Caesar's household (4:22) suggests Rome.
1ti 1-6|1 Timothy|63|T|By tradition after Paul's release from Acts 28; some scholars date it later.
tit 1-3|Titus|63|T|As for 1 Timothy.
1pe 1-5|1 Peter|63|T|From 'Babylon' (5:13), probably Rome, before Peter's death under Nero.
2ti 1-4|2 Timothy|66|T|Paul expects to die soon (4:6); by tradition under Nero.
2pe 1-3|2 Peter|66|T|Peter expects to die soon (1:14); some scholars date it later.
heb 1-13|Hebrews|66|T|Temple sacrifices are spoken of as going on (10:1-2), so probably before AD 70.
jud 1|Jude|67|T|Closely related to 2 Peter.
1jn 1-5|1 John|90|T|By tradition John's later years in Ephesus.
2jn 1|2 John|90|T|Placed with 1 John.
3jn 1|3 John|90|T|Placed with 1 John.
rev 1-3|Letters to seven churches|95|T|Irenaeus says late in Domitian's reign; some argue for the 60s.
rev 4-11|Throne, seals and trumpets|95|T|Date of the vision. Readers differ over when its events fall.
rev 12-20|The dragon, the beast and the Lamb|95|T|Date of the vision. Readers differ over when its events fall.
rev 21-22|All things new|95|T|Date of the vision; it looks to the end of history.
`,

/* Passages that tell the same event, or the same part of the story. One group per line. */
parallels: `
gen 1-2|jhn 1:1-18
1sa 28-31|1ch 10
2sa 5|1ch 11-12
2sa 6|1ch 13-16
2sa 7|1ch 17
2sa 8-10|1ch 18-20|psa 60
2sa 11-12|psa 32,51
2sa 15-18|psa 3
2sa 22-23|psa 18
2sa 24|1ch 21-22
1sa 19-20|psa 59
1sa 21-22|psa 34,56|psa 52|psa 57,142
1sa 23-24|psa 54,63
1ki 3-4|2ch 1
1ki 5-7|2ch 2-4
1ki 8|2ch 5-7
1ki 9-10|2ch 8-9
1ki 12-13|2ch 10-11
1ki 14|2ch 12
1ki 15|2ch 13|2ch 14-16
1ki 22|2ch 17-18
2ki 8|2ch 21
2ki 11|2ch 22-23
2ki 12|2ch 24
2ki 14|2ch 25
2ki 15|2ch 26-27
2ki 16|2ch 28|isa 7-9
2ki 18-19|2ch 32|isa 36-37
2ki 20|isa 38-39
2ki 21|2ch 33
2ki 22-23|2ch 34-35
2ki 25|2ch 36|jer 39|jer 52
jer 7-10|jer 26
mat 1|luk 2
mat 3|mrk 1|luk 3|jhn 1:19-51
mat 4|luk 4
mat 5-7|luk 5-6
mat 13|mrk 4-5|luk 7-8
mat 14|mrk 6|jhn 6|luk 9
mat 17-18|mrk 9
mat 15-16|mrk 7-8
mat 19-20|mrk 10
mat 21-23|mrk 11-12|luk 19|luk 20-21|jhn 12
mat 24-25|mrk 13
mat 26|mrk 14|luk 22|jhn 13-17
mat 27|mrk 15|luk 23|jhn 18-19
mat 28|mrk 16|luk 24|jhn 20
`,

/* Name|Start|End|Row (judah, israel, people)|Reference|Note */
people: `
Abraham|-2166|-1991|people|Genesis 11-25|Lived 175 years.
Isaac|-2066|-1886|people|Genesis 21-35|Lived 180 years.
Jacob|-2006|-1859|people|Genesis 25-49|Lived 147 years.
Joseph|-1915|-1805|people|Genesis 30-50|Lived 110 years.
Aaron|-1529|-1407|people|Exodus 4 - Numbers 20|Lived 123 years.
Moses|-1526|-1406|people|Exodus 2 - Deuteronomy 34|Lived 120 years.
Joshua|-1490|-1380|people|Exodus 17 - Joshua 24|Lived 110 years; dates estimated.
Deborah|-1209|-1169|people|Judges 4-5|Forty years of rest.
Gideon|-1162|-1122|people|Judges 6-8|Forty years of rest.
Samuel|-1105|-1015|people|1 Samuel 1-25|Dates estimated.
Saul|-1050|-1010|judah|1 Samuel 9-31|King of all Israel.
David|-1010|-970|judah|1 Samuel 16 - 1 Kings 2|King of all Israel.
Solomon|-970|-930|judah|1 Kings 1-11|King of all Israel.
Rehoboam|-930|-913|judah|1 Kings 12-14|King of Judah.
Abijah|-913|-910|judah|1 Kings 15|King of Judah.
Asa|-910|-869|judah|1 Kings 15|King of Judah.
Jehoshaphat|-869|-848|judah|1 Kings 22|King of Judah; co-ruler from about 872.
Jehoram of Judah|-848|-841|judah|2 Kings 8|King of Judah; co-ruler from about 853.
Athaliah|-841|-835|judah|2 Kings 11|Seized the throne of Judah after Ahaziah's one-year reign.
Joash of Judah|-835|-796|judah|2 Kings 12|King of Judah.
Amaziah|-796|-767|judah|2 Kings 14|King of Judah.
Uzziah (Azariah)|-767|-740|judah|2 Kings 15|King of Judah; co-ruler from about 792.
Jotham|-740|-735|judah|2 Kings 15|King of Judah; co-ruler from about 750.
Ahaz|-735|-715|judah|2 Kings 16|King of Judah.
Hezekiah|-715|-686|judah|2 Kings 18-20|King of Judah.
Manasseh|-686|-642|judah|2 Kings 21|King of Judah; co-ruler from about 697.
Amon|-642|-640|judah|2 Kings 21|King of Judah.
Josiah|-640|-609|judah|2 Kings 22-23|King of Judah.
Jehoiakim|-609|-598|judah|2 Kings 23-24|King of Judah, after Jehoahaz's three months.
Zedekiah|-597|-586|judah|2 Kings 24-25|Last king of Judah, after Jehoiachin's three months.
Jeroboam I|-930|-909|israel|1 Kings 12-14|King of Israel.
Nadab|-909|-908|israel|1 Kings 15|King of Israel.
Baasha|-908|-886|israel|1 Kings 15-16|King of Israel.
Elah and Zimri|-886|-885|israel|1 Kings 16|Kings of Israel; Zimri reigned seven days.
Omri|-885|-874|israel|1 Kings 16|King of Israel.
Ahab|-874|-853|israel|1 Kings 16-22|King of Israel.
Ahaziah of Israel|-853|-852|israel|2 Kings 1|King of Israel.
Joram of Israel|-852|-841|israel|2 Kings 3-9|King of Israel.
Jehu|-841|-814|israel|2 Kings 9-10|King of Israel.
Jehoahaz of Israel|-814|-798|israel|2 Kings 13|King of Israel.
Jehoash of Israel|-798|-782|israel|2 Kings 13-14|King of Israel.
Jeroboam II|-782|-753|israel|2 Kings 14|King of Israel; co-ruler from about 793.
Zechariah and Shallum|-753|-752|israel|2 Kings 15|Kings of Israel, together only seven months.
Menahem|-752|-742|israel|2 Kings 15|King of Israel.
Pekahiah|-742|-740|israel|2 Kings 15|King of Israel.
Pekah|-740|-732|israel|2 Kings 15|King of Israel; rival rule from about 752.
Hoshea|-732|-722|israel|2 Kings 17|Last king of Israel.
Elijah|-863|-852|people|1 Kings 17 - 2 Kings 2|Prophet to Israel.
Elisha|-852|-798|people|2 Kings 2-13|Prophet to Israel.
Amos|-762|-758|people|Amos|Prophet to Israel.
Hosea|-755|-725|people|Hosea|Prophet to Israel.
Isaiah|-740|-685|people|Isaiah|Prophet to Judah; end date traditional.
Micah|-735|-700|people|Micah|Prophet to Judah.
Jeremiah|-627|-580|people|Jeremiah|Prophet to Judah; end date estimated.
Daniel|-605|-535|people|Daniel|In Babylon and Persia.
Ezekiel|-593|-571|people|Ezekiel|Prophet among the exiles.
Zerubbabel|-538|-515|people|Ezra 2-6|Led the first return.
Ezra|-458|-440|people|Ezra 7-10; Nehemiah 8|End date estimated.
Nehemiah|-445|-430|people|Nehemiah|Governor of Judah; end date estimated.
Herod the Great|-37|-4|people|Matthew 2|Ruled Judea for Rome.
Jesus of Nazareth|-5|30.37|people|The Gospels|Birth to ascension.
Pontius Pilate|26|36|people|John 18-19|Roman governor of Judea.
Peter|28|66|people|Mark 1; Acts 1-12|Ministry; death by tradition under Nero.
Paul|34|66|people|Acts 9-28|Conversion to death, by tradition under Nero.
John the apostle|28|98|people|John; Revelation|Ministry; death by tradition in old age.
`,

/* Year|Event outside the Bible's own narrative. Dates are the usual rounded ones. */
world: `
-2112|Third Dynasty of Ur begins
-1792|Hammurabi rules Babylon
-1479|Thutmose III becomes pharaoh
-1208|Merneptah's stele names Israel
-853|Battle of Qarqar: Assyria fights Ahab and allies
-841|Jehu pays tribute to Shalmaneser III
-745|Tiglath-pileser III takes Assyria's throne
-701|Sennacherib invades Judah
-663|Assyria sacks Thebes
-612|Nineveh falls
-605|Babylon defeats Egypt at Carchemish
-539|Cyrus takes Babylon
-490|Greeks defeat Persia at Marathon
-332|Alexander the Great takes the Levant
-250|Greek translation of the Law under way in Egypt
-167|Antiochus IV desecrates the temple; Maccabean revolt
-63|Pompey brings Judea under Rome
-27|Augustus becomes emperor
14|Tiberius becomes emperor
49|Claudius expels Jews from Rome
64|Great fire of Rome; Nero persecutes Christians
70|Rome destroys the temple in Jerusalem
81|Domitian becomes emperor
`
};
