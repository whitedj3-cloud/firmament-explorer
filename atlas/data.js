/* The Bible Atlas: everything written by hand. Plain text lines, one entry per line.
   After editing, run: node tools/check-data.js
   Straight quotes become curly ones on the page. */
window.ATLAS = {

/* Notes on places.  id | note
   The ids are the ones in places.js, for example bethel-1. Places without a note still open,
   with their passages and how sure the site is. */
notes: `
jerusalem|Israel's capital from David onward, and the place God chose for his temple. It fell to Babylon in 586 BC and was rebuilt after the exile. Jesus died and rose here, and the church began here at Pentecost.
bethel-1|'House of God.' Abraham camped nearby and Jacob dreamed here of a stairway to heaven. Jeroboam later set up one of his two golden calves here, and Amos preached against it.
babylon-1|Capital of the empire that destroyed Jerusalem and took Judah into exile. Daniel served its kings. Peter and Revelation use its name for a proud power set against God.
samaria-1|Built by Omri as the capital of the northern kingdom, and the setting for much of Elijah's and Elisha's work. Assyria took it in 722 BC. Philip later preached Christ in Samaria with great joy.
samaria-2|The hill country between Judea and Galilee. Jews and Samaritans had little to do with each other, which gives force to the woman at the well and the parable of the good Samaritan.
tyre|A wealthy Phoenician port, partly on an island. King Hiram sent cedar and craftsmen for David's palace and Solomon's temple. Jesus healed a Syrophoenician woman's daughter in this region.
sidon|An old Phoenician port north of Tyre. Jezebel was a daughter of its king. Paul was allowed to visit friends here on his voyage to Rome.
jericho-1|The first city taken by Joshua, after its walls fell. Rahab and her family were spared. In Jesus' day a newer Jericho stood close by, where he healed Bartimaeus and stayed with Zacchaeus.
hebron|Abraham lived here at Mamre and bought the cave of Machpelah as a burial place. David was king here for seven and a half years before he took Jerusalem.
damascus|Capital of Aram, often at war with Israel. Saul was on his way here to arrest Christians when the risen Jesus met him.
bethlehem-1|The town of Ruth, Boaz and David. Micah said the ruler of Israel would come from here, and Jesus was born here.
sodom|One of the cities of the plain, where Lot settled. God destroyed it with Gomorrah in Abraham's day. Its site is debated: proposals lie south, south-east and north-east of the Dead Sea.
gomorrah|Destroyed with Sodom, and named with it ever after as a warning of judgement. Its site is not known.
gibeah-1|Saul's home town and his base as king. A terrible crime here led to war against Benjamin in the time of the judges.
shechem|Abraham's first altar in Canaan was here. Joshua renewed the covenant here, and here the northern tribes rejected Rehoboam. Jacob's well, where Jesus met the Samaritan woman, is close by.
gibeon|Its people tricked Joshua into a treaty, and he defended them on the day the sun stood still. Solomon asked God for wisdom here.
gath-1|A chief Philistine city and the home of Goliath. David twice took refuge with its king, Achish.
heshbon|The capital of Sihon the Amorite, taken by Israel under Moses before they crossed the Jordan.
shiloh|The tabernacle stood here in the days of the judges. Hannah prayed here and Samuel grew up here. Jeremiah later used its ruins as a warning to Jerusalem.
gilgal-1|Israel's first camp west of the Jordan, marked by twelve stones from the river. Saul was confirmed as king here, and later rejected here.
ai-1|Israel was beaten here because of Achan's sin, then took the city by an ambush. The usual site, et-Tell, seems to have been empty in Joshua's day, so other sites nearby are also proposed, above all Khirbet el-Maqatir.
mizpah-3|A gathering place in Benjamin. Samuel led Israel in repentance here. After Jerusalem fell, Gedaliah governed from here until he was murdered.
nazareth|A small Galilean village, never mentioned in the Old Testament, where Jesus grew up. Its synagogue drove him out when he claimed to fulfil Isaiah 61.
mount-sinai|God met Moses here in the burning bush, then gave Israel the law and the covenant. Jebel Musa is the traditional site. Others have been suggested in Sinai, the Negev and Arabia.
mount-horeb|Another name for Sinai, 'the mountain of God'. Elijah came here in despair and heard God in a low whisper.
nineveh|A great city of Assyria and its last capital. It repented at Jonah's preaching. Nahum foretold its end, which came in 612 BC.
jezreel-2|A royal town of Ahab and Jezebel, where Naboth was killed for his vineyard. Jehu ended Ahab's family here.
kadesh-barnea|Israel's main camp in the wilderness. The twelve spies set out from here, and the people's refusal to enter the land led to forty years of wandering.
dan|The northern limit of the land in the phrase 'from Dan to Beersheba'. Jeroboam placed a golden calf here.
beersheba-1|A well-watered camp of Abraham, Isaac and Jacob, and the southern limit of the settled land.
gaza|A Philistine city on the coast road. Samson died here pulling down the temple of Dagon. Philip met the Ethiopian official on the road to Gaza.
lachish|The strongest city in Judah after Jerusalem. Sennacherib captured it in 701 BC and showed the siege on his palace walls, now in the British Museum.
ashdod|A Philistine city where the captured ark was put in Dagon's temple and the idol fell before it. It is the Azotus of Acts, where Philip was next seen.
ashkelon|A Philistine port. Samson struck down thirty men here, and David's lament over Saul names it.
ekron|A Philistine city that sent the ark back to Israel. King Ahaziah was rebuked for consulting its god, Baal-zebub.
ephesus|A great port of Asia with the temple of Artemis. Paul worked here for about three years, until the silversmiths rioted. It is also the first of the seven churches in Revelation.
hamath-1|A city on the Orontes that marked the far northern border of the land.
jabesh-gilead|Saul's first act as king was to rescue this town. Its men later risked their lives to give him a proper burial.
ramoth-gilead|A border fortress fought over by Israel and Aram. Ahab was killed here, just as Micaiah had said.
susa|A royal city of Persia. Esther became queen here, Nehemiah was cupbearer here, and Daniel saw himself here in a vision.
kiriath-jearim|The ark stayed here for years after the Philistines returned it, until David brought it to Jerusalem.
anathoth|Jeremiah's home town. He bought a field here while Babylon was besieging Jerusalem, as a sign that God would bring his people back.
antioch-1|The third city of the Roman empire. Here Gentiles first joined the church in numbers, and disciples were first called Christians. It sent out Paul and Barnabas.
antioch-2|A Roman colony in the highlands, near Pisidia. Paul's first recorded sermon was preached in its synagogue.
caesarea|Herod's great harbour and the seat of the Roman governors. Cornelius, the first Gentile convert under Peter, was stationed here. Paul was held here for two years.
capernaum|Jesus' base in Galilee. He called Matthew here, and healed Peter's mother-in-law, a centurion's servant and a paralysed man.
mount-carmel|A long ridge running to the sea. Elijah challenged the prophets of Baal here, and fire fell from heaven.
mount-of-olives|The ridge facing Jerusalem from the east. Jesus spoke here of the end of the age, prayed here in Gethsemane before his arrest, and ascended from here.
beth-shemesh-1|A border town on the Sorek. The cows brought the ark back here from the Philistines.
rabbah-1|Capital of Ammon, now Amman. David was at home during its siege when he sinned with Bathsheba, and Uriah died here.
libnah-1|A Judean town that Sennacherib attacked after Lachish.
mahanaim|'Two camps.' Angels met Jacob here on his way home. David sheltered here from Absalom.
mount-hermon|The highest mountain in the region, about 2,800 metres, often snow-capped. It marked Israel's northern limit east of the Jordan and is one possible site of the transfiguration.
ramah-1|A town just north of Jerusalem on the road to Bethel. Captives were gathered here before exile, and Jeremiah hears Rachel weeping here.
ramah-4|Samuel's home, where he judged Israel and was buried. It may be the same town as Ramah of Benjamin, or lie further west.
tarshish-1|A far-off trading place, usually looked for in southern Spain. Jonah took a ship for it, going the opposite way from Nineveh.
rome|Capital of the empire. Paul wrote to its church, then reached the city as a prisoner and taught there for two years.
joppa|The port for Jerusalem. Jonah sailed from here. Peter raised Tabitha here and saw the vision of the sheet let down from heaven.
tekoa|The home of Amos, a shepherd whom God sent to preach in the north.
gezer|A strong city on the road from the coast. An Egyptian pharaoh took it and gave it to Solomon's wife as a dowry.
keilah|David rescued this town from the Philistines, then had to leave because it would have handed him to Saul.
carmel-1|A village in southern Judah, home of Nabal and Abigail. Not the Mount Carmel of Elijah.
geba-1|A town of Benjamin facing Michmash across a deep valley. Later it marked the northern edge of Judah.
michmash|Jonathan and his armour-bearer climbed the pass here and routed a Philistine garrison.
tirzah|Capital of the northern kingdom before Samaria. Its beauty is praised in the Song of Songs.
ziklag|Given to David by the king of Gath. He returned to find it burned and its families taken, and recovered them all.
bethany-1|The village of Mary, Martha and Lazarus, less than two miles from Jerusalem. Jesus raised Lazarus here and stayed here in his last week.
haran|Abraham's family stopped here on the way from Ur. He left for Canaan from here at the age of 75. Jacob later worked nearby for Laban.
ur-1|The home Abraham left. Most place it at the great Sumerian city in southern Iraq. Some prefer a northern town nearer Haran.
megiddo|A fortress guarding the pass through the Carmel ridge. King Josiah died here. Armageddon in Revelation probably means 'mountain of Megiddo'.
corinth|A busy port city in Achaia. Paul stayed for eighteen months, making tents with Aquila and Priscilla, and later wrote at least two letters to its church.
hazor-1|The largest Canaanite city in the land, burned by Joshua. Solomon later fortified it.
zorah|The home of Samson's parents, on the edge of the Philistine plain.
succoth-1|Jacob built shelters here after meeting Esau. Its leaders refused to feed Gideon's tired men.
adullam|David hid in the cave here, and about 400 people in trouble gathered round him.
gerar|Abraham and Isaac both lived here, and both passed off their wives as sisters.
mount-tabor|A rounded hill in the Jezreel plain. Barak gathered his men here against Sisera. It is the traditional site of the transfiguration.
shunem|Elisha stayed here with a wealthy woman and raised her son from the dead.
thessalonica|Capital of Macedonia. Paul taught here for at least three Sabbaths until a mob drove him out. He wrote the church two of his earliest letters.
timnah-1|A Philistine town where Samson chose a wife and killed a lion on the road.
zoar|The small town where Lot fled from Sodom.
beth-shan|The Philistines hung Saul's body on its wall. In New Testament times it was Scythopolis, a city of the Decapolis.
bozrah-1|A chief city of Edom, named by the prophets as a place of judgement.
memphis|Egypt's old capital near the pyramids. Some of the Jews who fled after Jerusalem fell settled here.
mount-gilboa|Saul and three of his sons died here fighting the Philistines.
azekah|The Philistines camped between here and Socoh when David fought Goliath. It was one of the last cities to hold out against Babylon.
bahurim|On David's way out of Jerusalem, Shimei cursed him here.
cyrene|A Greek city in North Africa. Simon of Cyrene carried Jesus' cross, and men from Cyrene helped to start the church in Antioch.
ezion-geber|Solomon built ships here for trade with Ophir.
mount-gerizim|The blessings of the law were read from here. The Samaritans later built their temple on it and still worship there.
mount-ebal|The curses of the law were read from here. Joshua built an altar on it and wrote out the law on stones.
nob|A town of priests that gave David the holy bread and Goliath's sword. Saul had the priests killed for it.
athens|The old centre of Greek learning. Paul spoke at the Areopagus about the 'unknown god'.
berea|Its Jews 'examined the Scriptures daily' to test what Paul said.
engedi|A spring and oasis by the Dead Sea. David spared Saul's life in a cave here.
iconium|Paul and Barnabas stayed here a long time until the city was split and they had to flee.
lystra|Paul healed a lame man here, was taken for a god, and was then stoned. Timothy came from this area.
derbe|The furthest point of Paul's first journey, where many became disciples.
laodicea|A rich city whose church was 'lukewarm'. Its water came by aqueduct, neither hot like nearby Hierapolis nor cold like Colossae.
mamre|Abraham's camp by the oaks near Hebron. The Lord visited him here and promised that Sarah would have a son.
machpelah|The cave Abraham bought to bury Sarah. He, Isaac, Rebekah, Leah and Jacob were also buried here.
penuel|Jacob wrestled here through the night and was given the name Israel.
thebes|The great city of southern Egypt. Nahum used its fall to Assyria as a warning to Nineveh.
troas|Paul saw a man of Macedonia in a vision here and crossed to Europe. On a later visit Eutychus fell from a window and was brought back to life.
marah|The water was bitter until God showed Moses a tree to throw into it.
elim|An oasis with twelve springs and seventy palm trees.
rephidim|Moses struck the rock for water here, and Israel beat Amalek while his hands were held up.
rameses|One of the store cities built by Israelite slaves, and the starting point of the exodus.
succoth-2|The first stop of the exodus.
etham|The second camp of the exodus, 'on the edge of the wilderness'.
pi-hahiroth|The camp by the sea where Pharaoh's army caught up with Israel. The place is uncertain.
red-sea-1|God parted the sea here so that Israel crossed on dry ground. The Hebrew name means 'Sea of Reeds', and the crossing point is debated: the lakes north of Suez, the Gulf of Suez, or the Gulf of Aqaba.
shittim|Israel's last camp before the Jordan. Many were led into idolatry with Moabite women, and Joshua sent out spies from here.
tarsus|Paul's birthplace, 'no obscure city', known for its schools.
siloam|A pool fed by Hezekiah's tunnel. Jesus sent a man born blind to wash here.
mount-nebo|Moses saw the promised land from here, and died without entering it.
pisgah|A height by Mount Nebo, looking over the Dead Sea to the land.
kir-hareseth|The strongest city of Moab.
medeba|A town on the Moabite plateau. A mosaic floor in its church holds the oldest surviving map of the Holy Land.
philippi|A Roman colony where Lydia became the first recorded convert in Europe. Paul and Silas sang in its prison, and the jailer believed.
thyatira|Home of Lydia, the dealer in purple cloth, and one of the seven churches.
smyrna|One of the seven churches, poor yet rich, told to be faithful until death.
pergamum|One of the seven churches, living 'where Satan's throne is', perhaps because of its great altar or emperor worship.
sardis|One of the seven churches, which had 'a reputation of being alive' but was dead.
philadelphia|One of the seven churches, given 'an open door' and no rebuke.
colossae|Paul wrote to this church, which Epaphras had founded. Philemon and Onesimus probably lived here.
hierapolis|A city of hot springs near Laodicea and Colossae.
patmos|The island where John was in exile when he received the Revelation.
cana|Jesus turned water into wine here, the first of his signs. Khirbet Qana is now widely preferred to the traditional Kafr Kanna.
bethsaida-1|Home of Peter, Andrew and Philip. Jesus healed a blind man here in two stages. The two main proposals, et-Tell and el-Araj, are both at the north end of the lake.
chorazin|Jesus warned this town, just above Capernaum, for not repenting.
nain|Jesus raised a widow's only son at its gate.
caesarea-philippi|Near the springs of the Jordan, Peter confessed Jesus as the Christ.
sychar|The Samaritan town by Jacob's well, where many believed because of a woman's testimony.
emmaus|The risen Jesus walked here with two disciples and was known in the breaking of bread. Several sites are proposed.
golgotha|The place of the skull, where Jesus was crucified. The Church of the Holy Sepulchre has the strongest claim. The Garden Tomb is a nineteenth-century suggestion.
gethsemane|The garden on the Mount of Olives where Jesus prayed in agony and was arrested.
bethphage|The village where the disciples found the donkey for Jesus' entry to Jerusalem.
lod|Peter healed Aeneas here, who had been bedridden for eight years. It is the Old Testament Lod.
arimathea|Home of Joseph, who gave Jesus his own tomb.
gadara|One of the towns linked with the healing of the man possessed by Legion.
dothan|Joseph's brothers sold him here. Elisha's servant saw the hills full of horses and chariots of fire.
zarephath|Elijah was fed here by a widow whose flour and oil did not run out, and he raised her son.
tishbe|Elijah's home. Most place it in Gilead, east of the Jordan. The spot marked, in Galilee, is only one weak suggestion.
abel-meholah|Elisha's home, where Elijah found him ploughing.
moresheth-gath|Home of the prophet Micah.
en-dor|Saul consulted a medium here the night before his death.
en-rogel|A spring just below Jerusalem, where Adonijah tried to have himself made king.
gihon-2|Jerusalem's main spring. Solomon was anointed here, and Hezekiah's tunnel carries its water to Siloam.
maon|A village in southern Judah where David hid from Saul.
beth-zur|A fortress guarding the southern road to Jerusalem.
mareshah|King Asa defeated a huge Cushite army near here.
socoh-1|A town by the Valley of Elah, where Goliath challenged Israel.
valley-of-elah|David killed Goliath here with a sling and a stone.
valley-of-hinnom|A valley beside Jerusalem where some kings burned children to Molech. Its name became Gehenna, a word for hell.
kidron|The valley between Jerusalem and the Mount of Olives. David crossed it weeping, and Jesus crossed it on the night of his arrest.
cherith|Elijah was fed by ravens by this brook. Its place is not certain.
kishon|The river in the Jezreel plain that swept away Sisera's army.
jabbok|The stream Jacob crossed the night he wrestled with God.
arnon|The deep gorge that formed the border between Moab and Israel.
jordan|Israel crossed on dry ground at harvest flood. Naaman was healed in it, and John baptised Jesus in it.
euphrates|The great river of Mesopotamia, and the far limit of the land promised to Abraham.
nile|Egypt's life. Moses was hidden among its reeds, and its water turned to blood.
sea-of-galilee|A freshwater lake about 13 miles long. Jesus called fishermen here, stilled a storm and walked on the water.
salt-sea|The Dead Sea, the lowest place on the earth's surface. Ezekiel saw its water made fresh by a river from the temple.
great-sea|The Mediterranean, the western limit of the land.
egypt|A refuge in famine and then a house of slavery. Joseph rose to power here, Moses led Israel out, and the infant Jesus was brought here for safety.
assyria|The empire that destroyed the northern kingdom in 722 BC and besieged Jerusalem in Hezekiah's day.
moab-1|The land east of the Dead Sea, descended from Lot. Ruth came from here.
ammon|Descended from Lot, living around modern Amman, and often at war with Israel.
edom|The land of Esau's descendants, south of the Dead Sea. Obadiah speaks against it.
canaan|The land God promised to Abraham's family.
galilee-1|The northern district where Jesus grew up and did most of his teaching. Isaiah promised it 'a great light'.
judea-1|The name for Judah's land in Greek and Roman times.
gilead-1|The hill country east of the Jordan, known for its balm. Jephthah and Elijah came from here.
bashan|High, fertile land east of Galilee, once ruled by Og and known for its cattle and oaks.
lebanon|The mountains north of Israel, famous for cedars.
philistia|The coastal plain held by the five Philistine cities.
persia|Its king Cyrus let the exiles go home in 538 BC. The stories of Ezra, Nehemiah and Esther take place under its rule.
midian|Moses fled here, married Zipporah and kept sheep for forty years.
negeb|The dry south of the land, where the patriarchs often camped.
goshen-1|The part of Egypt's delta where Jacob's family settled.
arabah|The deep valley running from the Jordan to the Gulf of Aqaba.
shephelah|The low hills between the coast and Judah's highlands, where Israel and the Philistines often fought.
macedonia|The first part of Europe reached by Paul.
achaia|Southern Greece, with Corinth as its capital.
asia|The Roman province in what is now western Turkey, with Ephesus as its chief city.
galatia|A province in central Turkey. Paul's letter to its churches defends the gospel of grace.
crete|Paul left Titus here to appoint elders. The voyage to Rome passed along its south coast.
cyprus|The home of Barnabas and the first stop on Paul's first journey.
malta|Paul was shipwrecked here on the way to Rome. A snake bit him without harm, and he healed many.
paphos|The governor of Cyprus believed here after Elymas the magician was struck blind.
salamis|Paul and Barnabas first preached here on Cyprus.
perga|John Mark turned back here on the first journey.
attalia|The port from which Paul and Barnabas sailed home.
seleucia|The port of Antioch.
neapolis|The port where Paul first landed in Europe.
amphipolis|A city on the Roman road between Philippi and Thessalonica.
apollonia|A stop on the Roman road to Thessalonica.
cenchreae|The eastern port of Corinth, home of Phoebe, who probably carried the letter to the Romans.
assos|Paul walked here from Troas while the others sailed.
mitylene|A stop on the voyage to Jerusalem, on the island of Lesbos.
miletus|Paul said goodbye here to the elders of Ephesus.
patara|Paul changed ships here for Phoenicia.
myra|Paul was moved here to a grain ship bound for Italy.
fair-havens|A bay on Crete where Paul advised spending the winter. He was overruled.
syracuse|A stop of three days in Sicily on the way to Rome.
rhegium|A stop at the toe of Italy.
puteoli|The port where Paul landed and stayed a week with believers.
forum-of-appius|Christians from Rome came this far to meet Paul.
three-taverns|More believers met Paul here, about 30 miles from Rome.
ptolemais|Paul stayed a day here with believers. It is the Old Testament Acco.
aphek-2|The Philistines camped here before they captured the ark. Herod rebuilt it as Antipatris, and the soldiers guarding Paul stopped there by night.
alexandria|A great centre of learning and home of Apollos. Grain ships from here fed Rome.
nicopolis|Paul planned to spend a winter here and asked Titus to join him.
carchemish|Babylon defeated Egypt here in 605 BC and became the chief power.
riblah-1|Nebuchadnezzar judged King Zedekiah here, killed his sons and put out his eyes.
tahpanhes|Jeremiah was brought here against his will after Jerusalem fell.
chebar|A canal in Babylonia where Ezekiel saw visions of God.
asshur|The first capital of Assyria.
calah|A capital of Assyria, now Nimrud.
ararat|The mountains where Noah's ark came to rest.
babel|The city where God confused human language.
shinar|The plain of southern Mesopotamia, home of Babel.
sheba-1|A rich kingdom in south Arabia whose queen came to test Solomon's wisdom.
ophir|A source of fine gold for Solomon. Its place is unknown.
cush-1|The land south of Egypt, in modern Sudan. The Ethiopian official in Acts 8 came from here.
gozan|One of the places in Assyria where the northern tribes were resettled.
sepharvaim|Its people were among those Assyria moved into Samaria.
debir-1|A Canaanite city taken by Othniel, who married Caleb's daughter.
eglon|One of the five cities whose kings fought Joshua at Gibeon.
makkedah|Joshua trapped five kings in a cave here.
jarmuth-1|One of the five cities allied against Gibeon.
aijalon-1|Joshua called on the moon to stand still over this valley.
beth-horon|A steep pass from the coast to the hills. Joshua chased the Amorites down it.
baal-peor|Israel was drawn into worshipping Baal here.
jezreel-3|A town in Judah, home of Ahinoam, one of David's wives.
naioth|Saul came here to seize David, but the Spirit of God stopped him.
ophel|The ridge between the City of David and the temple.
city-of-david|The narrow ridge David captured from the Jebusites. It was the whole of Jerusalem in his time.
zion|First the fortress David took, then a name for all Jerusalem and for God's people.
moriah|Abraham was told to offer Isaac here. Chronicles says Solomon built the temple on Mount Moriah.
`,

/* Which places keep their names when the map is crowded: first the most important, then the next. */
first: `jerusalem babylon-1 rome nineveh damascus egypt antioch-1 ephesus corinth ur-1 haran nazareth jericho-1 hebron samaria-1 tyre beersheba-1 athens susa mount-sinai bethlehem-1 capernaum galilee-1 judea-1 assyria persia
 sea-of-galilee salt-sea great-sea jordan thessalonica philippi alexandria memphis cyprus crete macedonia asia moab-1 edom ammon philistia gaza caesarea shechem dan sidon kadesh-barnea thebes patmos malta tarsus carchemish euphrates`,
second: `joppa bethel-1 megiddo lachish shiloh galatia achaia midian gilead-1 bashan lebanon bethany-1 heshbon mount-carmel mount-hermon mount-nebo hazor-1 ashdod gath-1 ramoth-gilead rabbah-1 tarshish-1 sheba-1 cush-1 nile canaan syria-1 media elam arabah negeb samaria-2 cana gezer ashkelon ekron
 asshur hamath-1 iconium antioch-2 lystra derbe troas berea laodicea smyrna pergamum sardis philadelphia thyatira cyrene ezion-geber engedi caesarea-philippi bethsaida-1 jezreel-2 gibeon anathoth cappadocia bithynia cilicia arabia-1 ararat paphos syracuse puteoli shinar mount-gilboa mount-tabor goshen-1 sychar tekoa`,
/* Directions, buildings and duplicate names. They open from search, but stay off the map. */
hidden: `gihon-1 pishon east north south-1 south-2 south-3 angle beyond-the-river house-of-the-forest-of-lebanon river-2 river-3 ham-2 babylon-2 babylon-3 holy-place-2 most-holy-place-2 moab-2 syria-2 babylonia chaldea aram zion mount-zion tarshish-2 beersheba-2 jericho-2 shihor-1 shihor-2 mount-esau mount-horeb wilderness-of-sinai jordan-valley valley-of-the-arnon arabia-2 judea-2 red-sea-2 red-sea-3`,

/* Other names to find a place by, and kinds to correct.  id | other names | kind (optional) */
also: `
lod|Lydda
aphek-2|Antipatris
ashdod|Azotus
beth-shan|Scythopolis
penuel|Peniel
rabbah-1|Amman, Philadelphia
ur-1||town
moriah||hill
zion||hill
salt-sea|Dead Sea
great-sea|Mediterranean
sea-of-galilee|Sea of Tiberias, Lake Gennesaret, Chinnereth
mount-sinai|Horeb
jerusalem|Salem, Jebus, City of David
cush-1|Nubia, Sudan
negeb|Negev
haran|Harran
susa|Shushan
`,

/* Where the names of lands and waters sit, if not at their centre.  id | lon,lat */
spots: `
egypt|30.6,28.6
persia|52.4,30.6
assyria|42.6,35.6
great-sea|27.5,33.8
judea-1|34.95,31.55
samaria-2|35.12,32.25
galilee-1|35.36,32.92
canaan|35.02,32.3
syria-1|37.4,34.6
asia|28.6,38.7
arabia-1|42.5,28.0
nile|31.05,27.6
euphrates|41.2,34.6
tigris|43.6,34.9
jordan|35.56,32.25
salt-sea|35.49,31.5
macedonia|22.0,41.2
achaia|22.3,37.6
red-sea-1|36.5,25.5
moab-1|35.8,31.25
ammon|36.1,32.05
edom|35.6,30.4
midian|35.9,28.2
lebanon|35.85,33.95
cush-1|32.4,18.5
media|48.6,35.6
elam|48.9,31.4
negeb|34.7,31.05
gilead-1|35.8,32.3
bashan|36.0,32.95
philistia|34.56,31.6
galatia|32.9,39.4
`,

/* Eras.  id | name | dates | view: land or world | passages that belong to it | about */
eras: `
patriarchs|Abraham's family|about 2100–1800 BC|world|Gen 1-50;Job 1-42|God calls Abraham from Ur to Canaan and promises him a land, a people and a blessing for all nations. The family lives in tents along the hill road from Shechem to Beersheba, and famine takes them down to Egypt.
exodus|Exodus and wilderness|1446–1406 BC|world|Exod 1-40;Lev 1-27;Num 1-36;Deut 1-34|Egypt is the great power. God brings Israel out, meets them at Sinai and leads them for forty years to the edge of Canaan. The dates follow 1 Kings 6:1. Many scholars place the exodus about 1260 BC instead.
tribes|The twelve tribes|about 1400–1050 BC|land|Josh 1-24;Judg 1-21;Ruth 1-4;1Sam 1-8|Joshua divides the land among the tribes. Levi has towns instead of a territory, and Joseph's family counts as two tribes, Ephraim and Manasseh. Borders follow the boundary and town lists in Joshua 13–19. Manasseh also held towns inside Issachar and Asher, and some towns are listed under two tribes. Much of the land, above all the coast, stayed in other hands.
kingdom|Saul, David and Solomon|1050–930 BC|world|1Sam 9-31;2Sam 1-24;1Kgs 1-11;1Chr 1-29;2Chr 1-9;Prov 1-31;Eccl 1-12;Song 1-8|David takes Jerusalem and unites the tribes. Solomon builds the temple and rules or receives tribute from the border of Egypt to the Euphrates.
divided|Two kingdoms|930–722 BC|land|1Kgs 12-22;2Kgs 1-17;2Chr 10-28;Hos 1-14;Amos 1-9;Jonah 1-4;Isa 1-12;Mic 1-7|Ten tribes break away under Jeroboam. Israel is ruled from Samaria in the end, and Judah from Jerusalem. Elijah, Elisha, Amos and Hosea speak to the north before Assyria destroys it. The map shows about 845 BC, just after Moab and Edom broke free (2 Kings 3 and 8).
assyria|Assyria's empire|722–612 BC|world|2Kgs 18-23;2Chr 29-35;Isa 13-39;Nah 1-3;Zeph 1-3|Judah stands alone. Sennacherib takes its towns in 701 BC, but Jerusalem is spared. The map shows Assyria near its widest, about 660 BC, when it had reached Thebes.
babylon|Babylon and the exile|605–539 BC|world|2Kgs 24-25;2Chr 36;Jer 1-52;Lam 1-5;Ezek 1-48;Dan 1-5;Hab 1-3;Obad 1;Isa 40-55|Nebuchadnezzar destroys Jerusalem and the temple in 586 BC. Ezekiel and Daniel speak for God among the exiles, and Jeremiah among those left behind.
persia|Persia and the return|539–332 BC|world|Ezra 1-10;Neh 1-13;Esth 1-10;Dan 6-12;Hag 1-2;Zech 1-14;Mal 1-4;Isa 56-66|Cyrus lets the exiles go home. The temple is finished in 516 BC, and Nehemiah rebuilds Jerusalem's wall in 445 BC. Judah is a small province in the largest empire yet seen.
greece|Alexander and after|332–167 BC|world|Dan 7-12|Alexander takes the Persian empire in a few years, and Greek spreads as the common language. After his death his generals divide it. The Ptolemies of Egypt and then the Seleucids of Syria rule Judea. Daniel 8 and 11 speak of these kings.
maccabees|The Maccabees|167–63 BC|land||Antiochus IV defiles the temple. Judas Maccabeus and his family win it back, and their descendants, the Hasmoneans, build an independent kingdom. The map shows it at its widest, about 76 BC, under Alexander Jannaeus. No Bible book is set in these years.
herod|Herod the Great|37–4 BC|land|Matt 1-2;Luke 1-2|Rome makes Herod king of the Jews. He rebuilds the temple, and Jesus is born near the end of his reign.
jesus|The ministry of Jesus|about AD 27–30|land|Matt 3-28;Mark 1-16;Luke 3-24;John 1-21|Herod's kingdom has been divided. Pontius Pilate governs Judea and Samaria for Rome. Herod Antipas rules Galilee and Perea, and his brother Philip rules the north-east.
church|The early church|AD 30–100|world|Acts 1-28;Rom 1-16;1Cor 1-16;2Cor 1-13;Gal 1-6;Eph 1-6;Phil 1-4;Col 1-4;1Thess 1-5;2Thess 1-3;1Tim 1-6;2Tim 1-4;Titus 1-3;Phlm 1;Heb 1-13;Jas 1-5;1Pet 1-5;2Pet 1-3;1John 1-5;2John 1;3John 1;Jude 1;Rev 1-22|The gospel goes out from Jerusalem to Rome along Roman roads and sea lanes. The map shows the main provinces as they stood about AD 60.
`,

/* Borders shared by two or more lands, so that neighbours always meet.  name | lon,lat pairs
   A land's outline uses one as ~name, or ~name- to run it backwards. */
borders: `
judah-north|35.54,31.765 35.50,31.815 35.361,31.814 35.27,31.772 35.236,31.766 35.226,31.769 35.197,31.793 35.144,31.796 35.104,31.814
judah-dan|35.104,31.814 35.051,31.786 34.99,31.758 34.94,31.778 34.91,31.79 34.852,31.784 34.812,31.822 34.775,31.828 34.746,31.875 34.55,31.95
dan-ephraim|34.55,32.14 34.77,32.12 34.93,32.115 34.98,32.10 35.02,32.0 35.03,31.93 35.0,31.90 34.90,31.88 34.905,31.845 34.95,31.85 34.96,31.882 35.0,31.886 35.084,31.888
benjamin-north|35.084,31.888 35.115,31.88 35.19,31.89 35.205,31.965 35.24,31.975 35.31,31.965 35.36,31.93 35.42,31.888 35.545,31.88
ephraim-north|34.55,32.14 34.77,32.12 34.895,32.127 35.05,32.15 35.225,32.107 35.267,32.177 35.371,32.18 35.385,32.13 35.43,32.0 35.45,31.91 35.545,31.90
manasseh-north|34.75,32.62 34.95,32.64 35.10,32.62 35.20,32.60 35.27,32.575 35.275,32.46 35.34,32.45 35.40,32.46 35.47,32.42 35.55,32.35
issachar-north|35.27,32.575 35.30,32.69 35.36,32.715 35.42,32.708 35.575,32.705
zebulun-west|35.10,32.62 35.09,32.70 35.17,32.755 35.20,32.81 35.30,32.87
zebulun-east|35.36,32.715 35.38,32.80 35.30,32.87
asher-east|35.30,32.87 35.27,33.05 35.32,33.27
huleh|35.55,33.27 35.62,33.2 35.61,33.0 35.625,32.9 35.61,32.75 35.575,32.705
gad-north|35.61,32.75 35.65,32.73 35.65,32.23 35.69,32.205 35.85,32.35 35.95,32.52 36.05,32.54 36.10,32.45
reuben-north|35.545,31.80 35.64,31.798 35.70,31.805 35.80,31.815 35.90,31.80
arnon|35.573,31.466 35.68,31.455 35.82,31.465 35.97,31.47
ammon-west|36.10,32.45 36.0,32.2 35.90,32.05 35.87,31.93 35.90,31.80 35.97,31.70 35.97,31.47
moab-south|35.45,31.03 35.55,30.97 35.75,30.93 35.95,30.95
judah-south|33.75,31.2 34.0,30.9 34.33,30.68 34.42,30.57 34.52,30.57 34.85,30.76 35.13,30.90 35.38,31.0
israel-judah|34.75,32.05 34.90,31.97 34.96,31.87 35.07,31.89 35.20,31.90 35.29,31.885 35.36,31.83 35.545,31.80
philistia-east|34.55,32.05 34.75,32.05 34.82,31.92 34.87,31.80 34.83,31.62 34.68,31.47 34.45,31.25 34.2,31.15
philistia-israel|34.75,32.05 34.90,31.97
edom-west|35.38,31.0 35.24,30.7 35.12,30.2 34.95,29.5
israel-tyre|34.95,32.98 35.12,33.05 35.32,33.12 35.45,33.27 35.70,33.33
halys|36.0,41.8 34.9,41.0 34.1,40.2 33.4,39.4 34.0,38.8 34.6,38.4
macedonia-thrace|22.1,42.05 23.6,41.6 24.5,41.5 24.75,40.75
macedonia-achaia|19.1,40.4 20.3,40.3 21.2,39.9 22.0,39.85 22.9,39.95
asia-lycia|28.5,36.75 29.3,37.3 30.0,37.35 30.3,37.6
asia-galatia|30.9,40.0 31.1,39.2 30.7,38.5 30.4,38.3 30.3,37.6
bithynia-south|27.9,40.3 28.9,40.3 30.9,40.0 32.7,40.3 34.0,41.0 35.0,41.35 35.6,41.1
galatia-lycia|30.3,37.6 31.0,37.3 31.7,37.1 32.0,37.0
galatia-cilicia|32.0,37.0 32.5,37.0 33.7,37.3
galatia-cappadocia|35.6,41.1 35.3,40.4 34.9,39.8 34.2,39.3 34.0,38.4 33.7,37.3
cappadocia-cilicia|33.7,37.3 35.0,37.5 36.5,37.4 37.5,37.9 38.5,38.0
`,

/* Lands in each era. Borders are approximate; ancient borders were rarely fixed lines.
   The tribes follow Joshua 13-19; the lands of Jesus' day and the provinces follow the Ancient World Mapping Center.
   era | name | colour 1-8 | label lon,lat | outline as lon,lat pairs, or =name for a shape in lines.js */
realms: `
patriarchs|Egypt|3|30.9,27.4|29.0,31.4 32.6,31.4 32.6,30.0 33.0,28.5 33.6,26.5 33.8,24.0 32.6,21.5 31.4,21.5 32.0,24.0 31.6,26.5 30.0,28.0 28.8,30.4
patriarchs|Canaan|1|35.15,32.0|34.2,31.2 34.9,30.9 35.4,31.0 35.55,31.8 35.6,33.2 35.9,34.0 36.0,34.7 35.6,34.8 34.6,32.4
patriarchs|Sumer and Akkad|5|45.2,32.0|43.2,33.8 44.6,33.9 46.2,32.8 47.6,31.6 48.2,30.4 47.4,30.2 45.6,30.6 44.0,31.6 43.0,32.8
patriarchs|Elam|6|49.6,31.6|47.2,33.4 49.0,33.4 52.6,30.6 52.0,28.8 50.2,29.8 48.4,31.0 47.4,32.2
patriarchs|Paddan-aram|4|39.2,36.4|37.8,37.2 40.6,37.2 41.2,36.4 40.4,35.4 38.8,35.8 37.8,36.2
exodus|Egypt|3|30.9,28.0|28.4,31.6 32.6,31.4 34.2,31.3 34.0,30.2 32.8,29.6 33.6,28.0 35.4,24.0 37.0,20.4 32.8,18.6 30.6,19.6 30.4,22.0 31.6,25.0 29.8,28.0 28.4,30.4
exodus|Canaan (under Egypt)|1|35.2,32.6|34.2,31.2 34.9,30.9 35.4,31.0 35.55,31.8 35.6,33.2 35.9,34.0 36.0,34.7 35.6,34.8 34.6,32.4
exodus|Hittites|6|34.4,39.2|29.5,39.4 31.6,40.8 35.4,41.2 38.2,40.0 38.2,37.4 36.4,36.6 34.0,36.6 31.0,37.6
exodus|Mitanni|4|40.4,36.2|36.4,36.4 38.0,37.6 41.0,38.0 44.4,37.2 44.6,35.4 42.0,34.6 39.0,35.0 36.8,35.0
exodus|Babylonia|5|45.0,32.2|42.4,34.2 44.8,34.4 46.4,32.8 48.2,30.4 47.4,30.0 45.4,30.4 43.4,31.8
exodus|Midian|8|36.2,28.4|34.9,29.6 35.8,29.8 37.4,29.0 37.6,27.0 36.2,26.6 35.0,28.0
tribes|Asher|5|35.17,33.0|34.75,32.62 34.95,32.64 ~zebulun-west ~asher-east 35.4,33.6 35.1,33.6 34.9,33.1
tribes|Naphtali|2|35.45,32.98|35.575,32.705 35.42,32.708 ~zebulun-east ~asher-east 35.55,33.27 ~huleh
tribes|Dan (later)|6|36.0,33.3|35.55,33.27 35.72,33.33 35.72,33.2 35.62,33.2
tribes|Zebulun|1|35.25,32.76|~zebulun-west ~zebulun-east- 35.30,32.69 35.27,32.575 35.20,32.60
tribes|Issachar|4|35.43,32.58|35.55,32.35 35.47,32.42 35.40,32.46 35.34,32.45 35.275,32.46 ~issachar-north 35.56,32.5
tribes|Manasseh (west)|3|35.18,32.33|~ephraim-north 35.55,32.1 ~manasseh-north-
tribes|Manasseh (east)|3|36.17,32.75|35.72,33.2 35.72,33.33 35.80,33.43 35.90,33.43 36.12,33.15 36.5,32.9 36.8,32.65 36.75,32.42 36.3,32.4 ~gad-north- 35.625,32.9 35.61,33.0 35.62,33.2
tribes|Ephraim|1|35.2,32.03|~ephraim-north ~benjamin-north- 35.0,31.886 34.96,31.882 34.95,31.85 34.905,31.845 34.90,31.88 35.0,31.90 35.03,31.93 35.02,32.0 34.98,32.10 34.93,32.115 34.77,32.12
tribes|Dan|6|34.86,31.98|~judah-dan ~dan-ephraim
tribes|Benjamin|7|35.3,31.87|~judah-north ~benjamin-north
tribes|Judah|2|35.05,31.55|~judah-north ~judah-dan 34.0,31.5 ~judah-south 35.45,31.03 35.48,31.4
tribes|Simeon|5|34.78,31.22|34.35,31.45 34.45,31.5 34.7,31.42 35.0,31.36 35.12,31.25 35.05,31.1 34.85,31.0 34.45,30.97 34.3,31.15
tribes|Gad|4|35.75,32.12|~gad-north 36.0,32.2 35.90,32.05 35.87,31.93 ~reuben-north- 35.545,31.88 35.55,32.1 35.55,32.35 35.56,32.5 35.575,32.705
tribes|Reuben|1|35.76,31.65|~reuben-north 35.97,31.70 ~arnon- 35.54,31.6
tribes|Moab|8|35.78,31.2|~arnon 36.1,31.2 ~moab-south- 35.5,31.25
tribes|Ammon|8|36.17,31.93|~ammon-west 36.3,31.6 36.45,31.95 36.3,32.35
tribes|Edom|8|35.55,30.55|~moab-south 35.9,30.4 35.6,29.8 35.2,29.5 ~edom-west-
kingdom|Israel|2|35.2,32.2|34.75,32.05 34.82,31.92 34.87,31.80 34.83,31.62 34.68,31.47 34.45,31.25 34.2,31.15 33.8,31.1 34.0,30.9 34.33,30.68 34.42,30.57 34.95,29.5 35.12,30.2 35.24,30.7 35.38,31.0 ~arnon 35.97,31.70 35.90,31.80 35.87,31.93 35.90,32.05 36.0,32.2 36.10,32.45 36.3,32.4 36.75,32.42 36.8,32.65 36.5,32.9 36.1,33.1 ~israel-tyre- 34.8,32.7 34.55,32.05
kingdom|Under tribute|4|37.6,34.2|34.95,29.5 35.12,30.2 35.24,30.7 35.38,31.0 ~arnon 35.97,31.70 35.90,31.80 35.87,31.93 35.90,32.05 36.0,32.2 36.10,32.45 36.3,32.4 36.75,32.42 36.8,32.65 36.5,32.9 36.1,33.1 35.70,33.33 36.0,34.0 36.4,34.6 36.8,35.4 38.2,36.0 39.1,35.9 39.6,35.2 38.6,34.2 37.6,33.2 37.0,32.0 36.6,30.8 35.9,29.8
kingdom|Philistia|6|34.5,31.55|~philistia-east 33.9,31.4
kingdom|Phoenicia|5|35.45,33.75|~israel-tyre 36.0,34.0 36.2,34.7 35.6,34.7 34.9,33.3
kingdom|Egypt|3|30.9,28.0|29.0,31.6 32.6,31.4 33.8,31.2 33.6,30.0 32.8,29.6 33.6,28.0 34.2,26.0 33.6,24.0 32.4,24.0 31.6,26.5 30.0,28.0 28.8,30.4
kingdom|Assyria|8|43.0,36.0|41.8,36.8 43.6,37.0 44.4,36.0 43.6,35.0 42.6,35.2
divided|Israel|1|35.25,32.4|~israel-judah 35.64,31.798 35.70,31.805 35.80,31.815 35.90,31.80 35.87,31.93 35.90,32.05 36.0,32.2 36.10,32.45 36.05,32.6 35.85,32.72 35.75,33.0 ~israel-tyre- 34.7,32.6 34.55,32.05
divided|Judah|2|35.05,31.45|34.90,31.97 34.96,31.87 35.07,31.89 35.20,31.90 35.29,31.885 35.36,31.83 35.545,31.80 35.5,31.46 35.38,31.0 35.13,30.90 34.85,30.76 34.52,30.57 34.42,30.57 34.33,30.68 34.2,31.0 34.45,31.25 34.68,31.47 34.83,31.62 34.87,31.80 34.82,31.92
divided|Philistia|6|34.52,31.6|~philistia-east 33.9,31.4
divided|Phoenicia|5|35.4,33.55|~israel-tyre 36.0,34.0 36.2,34.7 35.6,34.7 34.9,33.3
divided|Aram (Damascus)|4|36.6,33.3|35.70,33.33 35.75,33.0 35.85,32.72 36.05,32.6 36.10,32.45 36.9,32.4 37.8,33.2 37.8,34.2 36.6,34.2 36.0,34.0
divided|Ammon|8|36.17,31.93|~ammon-west 36.3,31.6 36.45,31.95 36.3,32.35
divided|Moab|7|35.8,31.35|35.545,31.80 35.64,31.798 35.70,31.805 35.80,31.815 35.90,31.80 35.97,31.70 35.97,31.47 36.1,31.2 ~moab-south- 35.5,31.25
divided|Edom|3|35.55,30.5|~moab-south 35.9,30.4 35.6,29.8 35.2,29.5 ~edom-west-
assyria|Assyrian empire|8|40.6,35.6|31.0,31.4 34.2,31.35 34.45,31.6 34.9,32.0 35.3,31.9 35.55,31.9 35.6,31.0 35.9,30.6 36.8,32.0 38.4,33.8 41.0,33.6 43.6,31.6 46.0,30.4 48.0,30.2 48.0,31.8 47.4,33.8 48.4,35.0 46.8,36.8 44.4,37.6 41.8,38.4 38.6,38.4 36.4,38.2 34.4,37.4 33.4,36.0 35.5,35.0 34.2,32.0 31.0,31.9 29.4,31.4 29.6,29.0 31.2,26.6 32.4,25.0 33.2,25.4 32.6,27.4 31.6,29.4 32.4,30.4
assyria|Judah|2|35.05,31.4|34.90,31.95 34.96,31.87 35.07,31.89 35.20,31.92 35.29,31.91 35.545,31.88 35.5,31.46 35.38,31.0 35.13,30.90 34.85,30.76 34.5,30.9 34.45,31.25 34.68,31.47 34.83,31.62 34.87,31.80
assyria|Urartu|5|43.2,39.2|40.4,39.0 42.0,40.4 45.0,40.6 46.0,39.0 45.0,38.0 42.4,38.4
assyria|Elam|6|49.8,31.8|48.2,31.6 47.8,33.4 49.4,33.2 52.6,30.6 52.0,28.8 50.2,29.8 48.4,30.6
assyria|Lydia|4|28.4,38.6|26.8,39.4 29.6,39.6 30.4,38.4 28.8,37.6 27.0,37.8
babylon|Babylonian empire|5|41.0,34.0|34.0,31.2 34.6,30.0 35.0,29.4 37.0,28.4 38.6,27.4 39.4,28.6 41.6,30.8 45.0,30.0 48.0,29.8 48.6,31.4 46.2,33.6 44.4,35.0 42.6,36.6 40.6,37.2 37.6,37.4 35.6,37.4 33.6,36.8 33.6,36.0 35.4,35.0 34.0,32.4
babylon|Media|4|47.6,37.0|~halys 36.6,37.8 40.6,37.4 42.8,36.8 44.6,35.2 46.4,33.8 49.4,32.4 53.0,31.6 57.0,33.0 57.0,36.0 53.0,36.4 49.0,38.0 45.0,40.4 41.5,41.4 38.0,41.3
babylon|Lydia|6|30.0,38.8|26.0,40.6 31.0,41.6 34.4,42.2 ~halys 33.6,37.6 30.4,37.0 28.6,36.9 26.6,36.9 25.8,38.6
babylon|Egypt|3|30.9,28.0|25.0,31.8 32.6,31.4 34.0,31.2 33.8,30.0 32.8,29.6 33.6,28.0 34.6,25.6 33.6,24.0 32.4,24.0 31.6,26.5 30.0,28.0 28.0,30.4
persia|Persian empire|4|44.0,35.4|=persia
greece|Alexander's empire|6|44.0,35.4|=alexander
maccabees|Hasmonean kingdom|2|35.12,32.0|=hasmonean
herod|Herod's kingdom|1|35.12,32.0|=herod
jesus|Judea (Pilate)|2|35.02,31.62|=jesus-judea
jesus|Samaria (Pilate)|2|35.2,32.27|=jesus-samaria
jesus|Galilee (Antipas)|1|35.33,32.86|=jesus-galilee
jesus|Perea (Antipas)|1|35.72,31.87|=jesus-perea
jesus|Decapolis|4|35.95,32.45|=jesus-decapolis
jesus|Philip|5|36.2,33.0|=jesus-philip
jesus|Syria (Rome)|7|35.5,33.42|=jesus-syria
jesus|Nabateans|8|35.7,30.7|=jesus-nabatea
church|Asia|2|28.6,38.7|~asia-lycia ~asia-galatia- 28.9,40.3 27.9,40.3 27.5,40.6 25.6,40.0 25.6,37.6 27.0,36.4
church|Bithynia and Pontus|5|33.0,41.2|~bithynia-south 36.9,40.85 37.5,41.0 37.5,41.6 35.0,42.4 31.4,41.6 29.1,41.3 28.8,40.8 27.9,40.5
church|Galatia|3|32.6,39.2|~asia-galatia ~galatia-lycia ~galatia-cilicia ~galatia-cappadocia- 35.0,41.35 34.0,41.0 32.7,40.3
church|Cappadocia|1|37.0,38.8|~galatia-cappadocia ~cappadocia-cilicia 38.9,38.4 38.4,39.0 39.3,39.7 38.6,40.3 36.9,40.85
church|Cilicia and Syria|4|36.6,35.8|~galatia-cilicia ~cappadocia-cilicia 37.9,37.0 38.1,36.4 38.5,35.8 38.0,35.0 37.4,34.1 36.9,33.4 36.2,33.3 35.7,33.4 35.55,33.1 35.1,33.0 34.9,32.63 34.6,33.4 35.2,35.6 34.0,36.0 32.0,36.2
church|Lycia and Pamphylia|6|30.6,36.7|~asia-lycia ~galatia-lycia 32.0,36.2 30.6,35.9 28.4,36.1
church|Macedonia|1|22.0,41.0|~macedonia-thrace 23.8,39.6 ~macedonia-achaia- 19.1,41.8 20.0,42.05
church|Achaia|5|22.2,38.4|~macedonia-achaia 24.0,39.0 25.6,37.6 24.0,35.9 21.4,36.2 19.6,38.2
church|Thrace|7|25.6,42.2|~macedonia-thrace- 23.2,42.85 24.4,42.95 27.4,42.95 28.6,42.6 29.1,41.3 28.0,40.8 26.2,40.0
church|Illyricum|3|17.6,44.0|13.6,45.1 14.6,45.45 17.8,44.75 20.3,44.75 20.3,42.05 19.1,41.8 16.0,42.4 14.0,43.8
church|Italy|2|13.6,42.4|7.6,43.8 7.0,45.6 9.6,46.4 13.6,46.2 13.6,45.0 14.0,43.4 16.4,42.0 18.8,40.2 17.0,38.6 15.7,37.8 12.0,40.6 10.0,42.2
church|Judea|2|35.0,31.7|=judea
church|Egypt|3|30.4,29.0|25.0,31.9 32.6,31.4 34.2,31.3 34.0,30.2 32.8,29.6 33.6,28.0 35.4,24.0 32.4,23.8 31.6,26.5 29.8,28.0 27.0,30.0
church|Cyrene|4|22.4,32.2|19.8,31.0 19.8,33.2 23.4,33.2 25.0,31.9 24.0,30.8
church|Cyprus|6|33.0,34.98|32.0,34.4 34.8,34.4 34.8,35.9 32.0,35.6
church|Crete|7|24.6,35.2|23.3,34.7 26.5,34.7 26.5,35.8 23.3,35.8
church|Nabateans|8|36.6,30.4|=jesus-nabatea
`,

/* Journeys.  # id | name | group | passage | about
   then one stop per line:  place id (or @lon,lat Name) | verse | what happened
   A line starting with > gives points the route passes between two stops, as lon,lat pairs. */
journeys: `
# abraham|Abraham's journeys|Genesis|Gen 11:31-22:19|From Ur to Canaan, by way of Haran and Egypt. The road followed the Euphrates, because the desert could not be crossed with flocks.
ur-1|Gen 11:31|Terah sets out with Abram, Sarai and Lot.
>44.4,32.4 41.0,34.5
haran|Gen 12:4|They settle until Terah dies. God calls Abram, now 75, to go on.
>37.2,36.2 36.6,34.6 36.3,33.5
shechem|Gen 12:6|'To your offspring I will give this land.' Abram builds his first altar in Canaan.
bethel-1|Gen 12:8|He pitches his tent east of Bethel and calls on the name of the Lord.
>34.8,31.2 33.0,30.9
memphis|Gen 12:10|Famine drives him to Egypt, where he says that Sarai is his sister. The Bible does not name the city.
>33.0,30.9 34.8,31.2
bethel-1|Gen 13:3|Back at Bethel, Lot chooses the Jordan valley and they part.
hebron|Gen 13:18|He settles by the oaks of Mamre.
gerar|Gen 20:1|He again calls Sarah his sister, this time before King Abimelech.
beersheba-1|Gen 21:31|Isaac is born, and Abraham makes a treaty over a well.
moriah|Gen 22:2|God tests him over Isaac, and provides a ram.

# jacob|Jacob's journeys|Genesis|Gen 28:10-35:29|Jacob flees from Esau, works twenty years for Laban, and comes home with a new name.
beersheba-1|Gen 28:10|He leaves home after taking Esau's blessing.
bethel-1|Gen 28:19|He dreams of a stairway to heaven.
>35.6,32.7 36.3,33.5 37.2,36.0
haran|Gen 29:4|He works for Laban and marries Leah and Rachel.
>37.2,36.0 36.4,33.6
mahanaim|Gen 32:2|Angels of God meet him.
penuel|Gen 32:30|He wrestles through the night and is named Israel. Then he meets Esau in peace.
succoth-1|Gen 33:17|He builds a house and shelters for his animals.
shechem|Gen 33:18|He buys land, but his sons take revenge for Dinah.
bethel-1|Gen 35:6|He builds an altar, and God renews the promise.
bethlehem-1|Gen 35:19|Rachel dies on the way, giving birth to Benjamin.
hebron|Gen 35:27|He reaches his father Isaac at Mamre.

# joseph|Joseph taken to Egypt|Genesis|Gen 37:12-36|Sent to check on his brothers, Joseph ends up a slave in Egypt.
hebron|Gen 37:14|Jacob sends him out to his brothers.
shechem|Gen 37:14|They have moved on, and a man tells him where.
dothan|Gen 37:17|His brothers throw him into a pit, then sell him to traders.
>35.0,32.4 34.75,32.0 34.4,31.45 33.0,31.0
memphis|Gen 39:1|Potiphar buys him. The Bible does not name the city.

# exodus|The Exodus|Exodus to Joshua|Exod 12:37-Josh 3:17|From slavery in Egypt to the edge of Canaan. This is the traditional southern route. Most of the camps are uncertain, and northern and Arabian routes are also proposed.
rameses|Exod 12:37|Israel sets out on the night of the Passover.
succoth-2|Exod 13:20|The first camp.
etham|Exod 13:20|God leads them by a pillar of cloud and fire.
pi-hahiroth|Exod 14:2|Pharaoh's army closes in, and the Lord opens the sea.
>32.5,30.2 32.75,29.8
marah|Exod 15:23|Bitter water is made sweet.
elim|Exod 15:27|Twelve springs and seventy palms.
rephidim|Exod 17:1|Water from the rock, and victory over Amalek.
mount-sinai|Exod 19:2|God gives the law. They stay almost a year.
hazeroth|Num 12:16|Miriam and Aaron speak against Moses.
ezion-geber|Num 33:35|A camp by the gulf.
kadesh-barnea|Num 13:26|The spies return and the people refuse to go in. Forty years of wandering follow.
mount-hor-1|Num 20:27|Aaron dies.
>35.0,29.6 35.7,29.6 36.1,30.6 36.1,31.3
dibon-1|Num 21:30|They pass round Edom and Moab and defeat Sihon.
mount-nebo|Deut 34:1|Moses sees the land and dies.
shittim|Josh 2:1|Joshua sends two spies to Jericho.
gilgal-1|Josh 4:19|They cross the Jordan on dry ground.

# conquest-south|Joshua's southern campaign|Exodus to Joshua|Josh 6:1-10:43|Joshua divides the land by striking at its centre, then turns south.
gilgal-1|Josh 5:10|The first Passover in the land. The manna stops.
jericho-1|Josh 6:20|The walls fall.
ai-1|Josh 8:19|Taken at the second attempt.
gibeon|Josh 10:10|A night march saves Gibeon from five kings.
beth-horon|Josh 10:11|Hail falls on the fleeing army.
azekah|Josh 10:11|The chase goes on.
makkedah|Josh 10:16|The five kings are found in a cave.
libnah-1|Josh 10:29|Taken.
lachish|Josh 10:31|Taken on the second day.
eglon|Josh 10:34|Taken in one day.
hebron|Josh 10:36|Taken.
debir-1|Josh 10:38|Taken. Joshua returns to Gilgal.

# conquest-north|Joshua's northern campaign|Exodus to Joshua|Josh 11:1-15|Jabin of Hazor gathers the northern kings.
gilgal-1|Josh 10:43|Joshua's base.
>35.52,32.4 35.55,32.7
waters-of-merom|Josh 11:7|A sudden attack by the waters of Merom.
sidon|Josh 11:8|The enemy is chased as far as Sidon.
hazor-1|Josh 11:10|Hazor alone is burned.

# ruth|Ruth and Naomi|Judges to kings|Ruth 1:1-22|A family leaves Bethlehem in a famine, and two widows come back.
bethlehem-1|Ruth 1:1|Elimelech, Naomi and their two sons leave.
>35.46,31.86 35.65,31.82 35.8,31.6
@35.72,31.25 Moab|Ruth 1:4|The sons marry Ruth and Orpah, and all three men die.
>35.8,31.6 35.65,31.82 35.46,31.86
bethlehem-1|Ruth 1:22|They arrive as the barley harvest begins. Ruth will be David's great-grandmother.

# ark|The ark of the covenant|Judges to kings|1Sam 4:1-2Sam 6:17|Captured, feared, sent back, and at last brought to Jerusalem.
shiloh|1Sam 4:4|Taken from the tabernacle into battle.
ebenezer-1|1Sam 4:11|The Philistines capture it, and Eli's sons die.
ashdod|1Sam 5:2|Dagon falls on his face before it.
gath-1|1Sam 5:8|Tumours break out.
ekron|1Sam 5:10|The people beg for it to be sent away.
beth-shemesh-1|1Sam 6:12|Two cows pull it home on a new cart.
kiriath-jearim|1Sam 7:1|It stays in Abinadab's house for many years.
jerusalem|2Sam 6:17|David brings it in, dancing before the Lord.

# david|David on the run|Judges to kings|1Sam 19:1-2Sam 2:4|Saul hunts David for years. Twice David could have killed him.
gibeah-1|1Sam 19:10|Saul throws a spear at him.
ramah-4|1Sam 19:18|He flees to Samuel.
nob|1Sam 21:1|Ahimelech gives him bread and Goliath's sword.
gath-1|1Sam 21:10|He pretends to be mad.
adullam|1Sam 22:1|Four hundred men join him.
@35.72,31.2 Mizpeh of Moab|1Sam 22:3|He leaves his parents in safety.
>35.6,31.05 35.35,31.1
keilah|1Sam 23:5|He saves the town, which would have given him up.
ziph-1|1Sam 23:14|Jonathan comes to encourage him.
maon|1Sam 23:24|Saul almost has him, but is called away.
engedi|1Sam 24:1|He cuts off a corner of Saul's robe.
carmel-1|1Sam 25:5|Abigail turns him back from bloodshed.
gath-1|1Sam 27:2|He serves Achish.
ziklag|1Sam 27:6|His base for sixteen months.
hebron|2Sam 2:4|After Saul's death he is anointed king of Judah.

# elijah|Elijah's journeys|Prophets|1Kgs 17:1-2Kgs 2:11|From a brook in Gilead to a chariot of fire.
samaria-1|1Kgs 17:1|He tells Ahab there will be no rain. The place is not stated.
cherith|1Kgs 17:5|Ravens feed him.
zarephath|1Kgs 17:9|A widow's flour and oil do not run out.
mount-carmel|1Kgs 18:19|Fire falls, and the people cry, 'The Lord, he is God.'
jezreel-2|1Kgs 18:46|He runs ahead of Ahab's chariot. Jezebel threatens him.
beersheba-1|1Kgs 19:3|He flees and asks to die.
>34.6,30.4 34.2,29.4
mount-horeb|1Kgs 19:8|God speaks in a low whisper.
>34.9,29.7 35.6,30.8 35.9,31.8
abel-meholah|1Kgs 19:19|He throws his cloak over Elisha.
gilgal-1|2Kgs 2:1|The last day begins. This may be another Gilgal, near Bethel.
bethel-1|2Kgs 2:2|Elisha will not leave him.
jericho-1|2Kgs 2:4|They go on together.
@35.56,31.84 East of the Jordan|2Kgs 2:11|He is taken up in a whirlwind.

# jonah|Jonah|Prophets|Jonah 1:1-3:3|Sent east to Nineveh, Jonah sails west.
@35.32,32.74 Gath-hepher|2Kgs 14:25|Jonah's home town in Galilee.
joppa|Jonah 1:3|He finds a ship for Tarshish.
>34.0,32.6
@32.6,33.4 The storm|Jonah 1:15|He is thrown into the sea, and a great fish swallows him. The place is not known.
>33.8,33.2
@35.3,33.3 The shore|Jonah 2:10|He is put back on dry land. The place is not known.
>36.4,34.4 37.2,36.2 39.2,36.8 41.2,37.0
nineveh|Jonah 3:3|He preaches, and the city repents.

# exile|Into exile|Exile and return|2Kgs 24:10-25:21|Babylon takes Judah's people away in several groups between 605 and 582 BC.
jerusalem|2Kgs 25:1|The city falls and the temple is burned.
ramah-1|Jer 40:1|Captives are gathered in chains. Jeremiah is set free.
>35.5,32.6 36.2,33.5
riblah-1|2Kgs 25:6|Zedekiah is sentenced.
hamath-1|2Kgs 25:21|The road north, round the desert.
>37.2,36.2 38.2,36.6 40.2,35.2 42.0,34.2
babylon-1|2Kgs 24:15|The journey was about 900 miles.
chebar|Ezek 1:1|Ezekiel lives among the exiles by this canal.

# return|Home from exile|Exile and return|Ezra 1:1-8:32|Zerubbabel led the first return after 538 BC. Ezra took about four months on this road in 458 BC.
babylon-1|Ezra 1:1|Cyrus gives permission to go home.
>42.0,34.2 40.2,35.2 38.2,36.6
@37.16,36.2 Aleppo|Ezra 8:31|The likely road, up the Euphrates and round the desert.
hamath-1|Ezra 8:31|South through Syria.
damascus|Ezra 8:31|On towards the Jordan.
>35.6,32.8 35.5,32.4
jerusalem|Ezra 3:8|They rebuild the altar, then the temple.

# nativity|The birth of Jesus|Life of Jesus|Matt 2:1-23;Luke 2:1-40|From Nazareth to Bethlehem, to Egypt, and home.
nazareth|Luke 2:4|Joseph and Mary set out to be registered.
>35.5,32.5 35.5,31.95 35.4,31.87
bethlehem-1|Luke 2:7|Jesus is born and laid in a manger.
jerusalem|Luke 2:22|He is presented in the temple. Simeon and Anna give thanks.
bethlehem-1|Matt 2:11|Wise men from the east bring gifts.
>34.8,31.4 34.3,31.3 33.0,31.0
@31.3,30.1 Egypt|Matt 2:14|The family escapes from Herod. The place is not named.
>33.0,31.0 34.3,31.3 34.75,32.0
nazareth|Matt 2:23|They settle in Galilee, away from Archelaus.

# early-ministry|Jesus' early ministry|Life of Jesus|John 1:28-4:54;Luke 4:1-31|Baptism, temptation and first signs. The order follows John, then Luke.
nazareth|Mark 1:9|Jesus leaves home.
>35.5,32.5
@35.55,31.84 The Jordan|Matt 3:13|John baptises him, and the Father speaks.
@35.42,31.87 The wilderness|Luke 4:1|He is tempted for forty days.
>35.52,32.2
cana|John 2:1|Water becomes wine.
capernaum|John 2:12|A few days with his family and disciples.
>35.55,32.5 35.5,31.95
jerusalem|John 2:13|He clears the temple and speaks with Nicodemus.
sychar|John 4:5|He offers living water to a Samaritan woman.
cana|John 4:46|He heals an official's son from a distance.
nazareth|Luke 4:16|His own town rejects him.
capernaum|Luke 4:31|He makes his base by the lake.

# galilee|Round Galilee|Life of Jesus|Luke 7:1-9:17;Mark 4:35-6:56|Some of the places Jesus visited from Capernaum. The Gospels do not give every step.
capernaum|Luke 7:1|A centurion's servant is healed.
nain|Luke 7:11|A widow's son is raised.
capernaum|Mark 4:35|He teaches from a boat, then crosses the lake.
>35.6,32.83
@35.65,32.83 The far shore|Mark 5:1|Legion is cast out near the country of the Gerasenes.
capernaum|Mark 5:21|Jairus's daughter is raised.
nazareth|Mark 6:1|He is rejected again.
bethsaida-1|Luke 9:10|He feeds five thousand near here.
>35.58,32.86
gennesaret|Mark 6:53|After walking on the water he heals many.

# north|To the north|Life of Jesus|Mark 7:24-9:33|Jesus leaves Galilee, and Peter confesses him.
capernaum|Mark 7:1|A dispute about what makes a person unclean.
tyre|Mark 7:24|A Syrophoenician woman's faith.
sidon|Mark 7:31|The furthest north Jesus is known to have gone.
>35.75,33.4 35.85,32.9
@35.68,32.74 Decapolis|Mark 7:31|He heals a deaf man, and feeds four thousand.
bethsaida-1|Mark 8:22|A blind man is healed in two stages.
caesarea-philippi|Mark 8:27|'You are the Christ.'
mount-hermon|Mark 9:2|The transfiguration, perhaps here. Mount Tabor is the traditional site.
capernaum|Mark 9:33|Who is the greatest?

# to-jerusalem|The last journey to Jerusalem|Life of Jesus|Luke 9:51-19:44;John 11:1-12:15|'He set his face to go to Jerusalem.'
capernaum|Luke 9:51|He turns south.
>35.35,32.6
@35.35,32.5 Border of Samaria|Luke 17:11|Ten men with leprosy are healed, and one comes back.
>35.52,32.45 35.56,32.2
@35.6,31.95 Perea|Mark 10:1|He teaches beyond the Jordan and blesses children.
jericho-1|Luke 19:1|Bartimaeus sees, and Zacchaeus is changed.
bethany-1|John 12:1|Mary anoints him six days before the Passover.
bethphage|Luke 19:29|The disciples fetch a donkey.
jerusalem|Luke 19:41|He weeps over the city and enters as king.

# philip|Philip|Early church|Acts 8:4-40|Persecution scatters the church, and the gospel goes with it.
jerusalem|Acts 8:1|Believers are scattered after Stephen's death.
samaria-1|Acts 8:5|Crowds believe, and there is great joy.
@34.85,31.6 The Gaza road|Acts 8:26|An Ethiopian official believes and is baptised.
ashdod=Azotus|Acts 8:40|Philip appears at Azotus and preaches in every town.
joppa|Acts 8:40|On the way up the coast.
caesarea|Acts 8:40|He settles here.

# peter|Peter by the coast|Early church|Acts 9:32-11:18|God shows Peter that the gospel is for the Gentiles too.
jerusalem|Acts 9:32|Peter travels among the believers.
lod=Lydda|Acts 9:34|Aeneas is healed.
joppa|Acts 9:40|Tabitha is raised. He sees a sheet let down from heaven.
caesarea|Acts 10:24|The Holy Spirit falls on Cornelius and his household.
jerusalem|Acts 11:2|He explains what God has done.

# paul-conversion|Paul's conversion|Early church|Acts 9:1-30;Gal 1:17-21|The persecutor becomes a preacher.
jerusalem|Acts 9:1|Saul sets out to arrest believers.
>35.5,32.5 35.65,32.95
damascus|Acts 9:3|A light from heaven, and three days blind. Ananias comes to him.
@36.6,32.4 Arabia|Gal 1:17|A time in Arabia, probably Nabatean land.
damascus|Acts 9:25|He escapes over the wall in a basket.
>35.6,32.8
jerusalem|Acts 9:27|Barnabas speaks up for him.
caesarea|Acts 9:30|He is sent away for safety.
>34.6,33.4 35.0,35.6
tarsus|Acts 9:30|Home, until Barnabas comes to find him.
antioch-1|Acts 11:26|They teach together for a year.

# paul-1|Paul's first journey|Early church|Acts 13:1-14:28|With Barnabas, to Cyprus and Galatia, about AD 47–48.
antioch-1|Acts 13:2|The Holy Spirit sets them apart.
seleucia|Acts 13:4|They take ship.
>35.2,35.5
salamis|Acts 13:5|They preach in the synagogues.
paphos|Acts 13:6|The governor believes.
>31.8,35.4
perga|Acts 13:13|John Mark goes home.
antioch-2|Acts 13:14|Many Gentiles believe, and trouble follows.
iconium|Acts 14:1|The city is divided.
lystra|Acts 14:8|Taken for gods, then Paul is stoned.
derbe|Acts 14:20|Many disciples.
lystra|Acts 14:21|They go back to strengthen the new churches.
iconium|Acts 14:21|Elders are appointed in each church.
antioch-2|Acts 14:21|'Through many hardships' we enter the kingdom.
perga|Acts 14:25|They preach here on the way down.
attalia|Acts 14:25|They sail for home.
>31.6,35.9 34.0,35.85
antioch-1|Acts 14:26|God 'had opened a door of faith to the Gentiles'.

# paul-2|Paul's second journey|Early church|Acts 15:36-18:22|With Silas and Timothy, into Europe, about AD 49–52.
antioch-1|Acts 15:40|Paul chooses Silas after parting from Barnabas.
tarsus|Acts 15:41|Through Cilicia.
derbe|Acts 16:1|He revisits the churches.
lystra|Acts 16:1|Timothy joins them.
iconium|Acts 16:2|Well spoken of by the believers.
antioch-2|Acts 16:6|The Spirit keeps them from going into Asia.
>30.2,39.4 28.4,39.7
troas|Acts 16:8|A man of Macedonia calls for help.
>25.55,40.35
neapolis|Acts 16:11|The first step into Europe.
philippi|Acts 16:12|Lydia believes, then the jailer.
amphipolis|Acts 17:1|They pass through.
apollonia|Acts 17:1|They pass through.
thessalonica|Acts 17:1|Some believe, and a mob forms.
berea|Acts 17:10|They examine the Scriptures daily.
>22.7,40.2 23.2,39.0 24.2,38.0
athens|Acts 17:15|Paul speaks at the Areopagus.
corinth|Acts 18:1|Eighteen months with Aquila and Priscilla.
cenchreae|Acts 18:18|He has his hair cut for a vow.
>24.4,37.5 26.0,37.6
ephesus|Acts 18:19|A short visit.
>26.7,37.2 28.0,35.8 32.0,33.9
caesarea|Acts 18:22|He lands and goes up to greet the church.
jerusalem|Acts 18:22|The church he greets is probably Jerusalem's.
>35.5,32.6 36.2,33.6 36.6,34.8
antioch-1|Acts 18:22|Home again.

# paul-3|Paul's third journey|Early church|Acts 18:23-21:17|Three years in Ephesus, then a slow farewell, about AD 53–57.
antioch-1|Acts 18:23|He sets out again.
tarsus|Acts 18:23|The likely road through Cilicia.
antioch-2|Acts 18:23|He strengthens the disciples in Galatia and Phrygia.
ephesus|Acts 19:1|About three years, ending in a riot.
troas|2Cor 2:12|A door is open, but he cannot rest without news from Titus.
>25.55,40.35
philippi|Acts 20:1|Through Macedonia, encouraging the churches.
>23.4,40.6 22.3,40.3 22.4,39.6
corinth|Acts 20:2|Three months in Greece. He writes Romans.
>22.5,38.6 22.4,39.6 22.3,40.3 23.4,40.6
philippi|Acts 20:6|Passover here, after a plot changes his plans.
>24.8,40.6
troas|Acts 20:6|Eutychus falls from a window.
assos|Acts 20:13|Paul comes on foot.
mitylene|Acts 20:14|By ship along the coast.
>26.7,39.0 26.3,38.8 26.2,38.2 26.7,37.85
miletus|Acts 20:17|A tearful goodbye to the elders of Ephesus.
>27.1,37.1 27.2,36.8
cos|Acts 21:1|A night's stop.
>27.7,36.6
rhodes-1|Acts 21:1|The next day.
patara|Acts 21:1|They change ships.
>32.0,34.3
tyre|Acts 21:3|Believers beg him not to go on.
ptolemais|Acts 21:7|One day.
caesarea|Acts 21:8|He stays with Philip, and Agabus warns him.
jerusalem|Acts 21:17|He arrives, and is soon arrested.

# rome|Paul's voyage to Rome|Early church|Acts 23:31-28:31|A prisoner, a storm and a shipwreck, about AD 59–60.
jerusalem|Acts 23:23|Taken out by night under guard.
aphek-2=Antipatris|Acts 23:31|The foot soldiers turn back.
caesarea|Acts 23:33|Two years in custody. He appeals to Caesar.
>34.8,33.0
sidon|Acts 27:3|Friends are allowed to care for him.
>34.9,34.6 34.6,35.8 32.6,35.9
myra|Acts 27:5|He is moved to a grain ship from Alexandria.
>28.6,36.2 27.4,36.5 26.6,35.4 26.3,34.8
fair-havens|Acts 27:8|His advice to stop for the winter is ignored.
>24.6,34.75
cauda|Acts 27:16|The storm takes them.
>20.0,35.3
malta|Acts 28:1|Shipwrecked, and all 276 safe.
syracuse|Acts 28:12|Three days.
>15.5,37.6
rhegium|Acts 28:13|A south wind rises.
>15.55,38.4
puteoli|Acts 28:13|Seven days with believers.
forum-of-appius|Acts 28:15|Christians come out to meet him.
three-taverns|Acts 28:15|He thanks God and takes courage.
rome|Acts 28:16|He teaches about Christ for two years 'without hindrance'.

# seven-churches|The seven churches|Early church|Rev 1:9-3:22|The order in Revelation follows the road a messenger would take from Ephesus.
patmos|Rev 1:9|John sees the risen Christ.
>26.9,37.55
ephesus|Rev 2:1|'You have abandoned the love you had at first.'
smyrna|Rev 2:8|'Be faithful unto death.'
pergamum|Rev 2:12|Holding fast, but tolerating false teaching.
thyatira|Rev 2:18|Growing in love, but tolerating Jezebel.
sardis|Rev 3:1|'Wake up.'
philadelphia|Rev 3:7|An open door that no one can shut.
laodicea|Rev 3:14|'I stand at the door and knock.'
`
};
