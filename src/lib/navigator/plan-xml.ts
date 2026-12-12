export const planXML = `<Plan object="VVSU">
    <Block building="Главный корпус">
        <Block floor="4" building="1">
            <Square id="landing_1" name="Лестничная площадка № 1" to="лестничной площадки № 1">
                <Side dir="backward">
                    <Joint id="1" text="Лестница" to="лестницы"/>
                </Side>
                <Side dir="right" type="window">
                    <Orient type="trash_bin" name="Урна для мусора" to="урны для мусора"/>
                    <Orient type="rest+charge" name="Диваны с зарядкой" to="диванов с зарядкой"/>
                </Side>
                <Side dir="forward">
                    <Orient type="door" name="Дверь" to="двери"/>
                    <Orient type="info_desk" name="Плакат героев" to="плаката героев"/>
                </Side>
                <Side dir="left">
                    <Part type="free">
                        <Joint id="2" text="Поворот" to="поворота"/>
                    </Part>
                    <Part type="wall">
                        <Orient type="fire_extinguisher" name="Огнетушитель на лестничной площадке № 1" to="огнетушителя на лестничной площадке № 1"/>
                    </Part>
                </Side>
            </Square>
            <Square id="square_2">
                <Side dir="backward" type="free">
                    <Joint id="2" text="Поворот" to="поворота"/>
                </Side>
                <Side dir="right" type="wall">
                    <Room num="1431"/>
                    <Orient type="rest+charge" name="Диван с зарядкой" to="дивана с зарядкой"/>
                    <Room num="1433"/>
                </Side>
                <Side dir="forward">
                    <Part type="wall"/>
                    <Part type="free">
                        <Joint id="3" text="Поворот" to="поворота"/>
                    </Part>
                </Side>
                <Side dir="left" type="wall">
                    <Room num="1426" name="Преподавательская кафедры ИТС № 1" to="преподавательской кафедры ИТС № 1"/>
                    <Room num="1424"/>
                </Side>
            </Square>
            <Square id="big_stairs4_link">
                <Side dir="backward"><Joint id="1" text="Большая лестница" to="большой лестницы"/></Side>
                <Side dir="forward"><Joint id="west4" text="Коридор к аудиториям 1401–1429" to="коридора к аудиториям 1401–1429"/></Side>
            </Square>
            <Corridor id="corridor_1" start="3" finish="4" name="Коридор № 1" to="коридора № 1">
                <Room wall="right" num="1435"/>
                <Room wall="left" num="1428" name="Подсобное помещение" to="подсобного помещения"/>
                <Room wall="left" num="1430" type="M" name="Мужской туалет" to="мужского туалета"/>
                <Room wall="right" num="1437"/>
                <Room wall="left" num="1432"/>
                <Room wall="left" num="1434"/>
                <Room wall="right" num="1439"/>
                <Room wall="left" num="1436"/>
                <Room wall="right" num="1441"/>
                <Orient wall="right" type="info_desk" name="Информационный стенд кафедры" to="информационного стенда кафедры"/>
                <Room wall="left" num="1438"/>
                <Room wall="right" num="1443" name="Кафедра математики и моделирования" to="кафедры математики и моделирования"/>
                <Room wall="right" num="1445"/>
                <Room wall="left" num="1440"/>
                <Room wall="right" num="1447"/>
                <Room wall="left" num="1442"/>
            </Corridor>
            <Square id="square_3">
                <Side dir="backward" type="free">
                    <Joint id="4" text="Поворот налево" to="поворота налево"/>
                </Side>
                <Side dir="forward" type="free">
                    <Joint id="5" text="Поворот направо" to="поворота направо"/>
                </Side>
                <Side dir="right" type="wall"/>
                <Side dir="left" type="free">
                    <Joint id="6" text="Поворот" to="поворота"/>
                </Side>
            </Square>
            <Square id="square_rest" name="Зона отдыха" to="зоны отдыха" cat="rest" desc="Два дивана по бокам, можно присесть и подождать. Окно впереди — ориентир на дневной свет.">
                <Side dir="backward" type="free">
                    <Joint id="6" text="Поворот" to="поворота"/>
                </Side>
                <Side dir="left" type="wall">
                    <Orient type="rest" name="Диван в зоне отдыха слева" to="дивана в зоне отдыха слева"/>
                </Side>
                <Side dir="right" type="wall">
                    <Orient type="rest" name="Диван в зоне отдыха справа" to="дивана в зоне отдыха справа"/>
                </Side>
                <Side dir="forward" type="window"/>
            </Square>
            <Corridor id="corridor_2" start="5" finish="7" name="Коридор № 2" to="коридора № 2">
                <Orient wall="left" type="fire_extinguisher" name="Огнетушитель в коридоре № 2" to="огнетушителя в коридоре № 2"/>
                <Orient wall="left" type="info_desk" name="План эвакуации" to="плана эвакуации"/>
                <Room wall="left" num="1444"/>
                <Room wall="right" num="1449"/>
                <Room wall="right" num="1451"/>
                <Room wall="left" num="1446" name="Зав. кафедрой ИТС" to="зав. кафедрой ИТС"/>
                <Room wall="right" num="1453"/>
                <Orient wall="left" type="info_desk" name="Схема этажа" to="схемы этажа"/>
                <Orient wall="left" type="info_desk" name="Информационный стенд кафедры ИТС" to="информационного стенда"/>
                <Room wall="left" num="1448" name="Преподавательская кафедры ИТС № 2" to="преподавательской кафедры ИТС № 2"/>
            </Corridor>
            <Square id="landing_2" name="Лестничная площадка № 2" to="лестничной площадки № 2">
                <Side dir="backward" type="free">
                    <Joint id="7" text="Лестница" to="лестницы"/>
                </Side>
                <Side dir="right" type="window">
                    <Orient type="rest" name="Диван у окна" to="дивана у окна"/>
                </Side>
                <Side dir="forward" type="wall">
                    <Room num="1457"/>
                    <Orient type="rest" name="Диван у аудитории 1457" to="дивана у аудитории 1457"/>
                </Side>
                <Side dir="left">
                    <Joint id="8" text="Лестница № 5" to="лестницы № 5"/>
                </Side>
            </Square>
        </Block>
        <Block floor="2" building="1">
            <Square id="landing_201" name="Лестничная площадка" to="лестничной площадки">
                <Side dir="backward">
                    <Joint id="201" text="Лестница" to="лестницы"/>
                    <Joint id="202" text="Лестница" to="лестницы"/>
                </Side>
                <Side dir="forward">
                    <Part type="free">
                        <Joint id="203" text="Поворот" to="поворота"/>
                    </Part>
                </Side>
                <Side dir="left"><Joint id="stairs5_2" text="Лестница № 5" to="лестницы № 5"/></Side>
                <Side dir="right"><Orient type="library" name="Библиотека" to="библиотеки"/></Side>
            </Square>
            <Corridor id="corridor_201" start="203" finish="204" name="Коридор" to="коридора" desc="Длинный коридор с аудиториями по обе стороны." photo="images/plan/2/rector_gallery_corridor.jpg">
                <Room wall="right" num="1201"/>
                <Joint wall="left" id="room_1202" text="Аудитория 1202" to="аудитории 1202"/>
                <Joint wall="left" id="room_1204" text="Аудитория 1204" to="аудитории 1204"/>
                <Room wall="right" num="1203" name="Директор института сервиса, моды и дизайна" to="директора института сервиса, моды и дизайна"/>
                <Room wall="right" num="1205" name="Методический кабинет" to="методического кабинета"/>
                <Joint wall="left" id="room_1206" text="Аудитория 1206" to="аудитории 1206"/>
                <Room wall="right" num="1207"/>
                <Joint wall="left" id="room_1208" text="Аудитория 1208" to="аудитории 1208"/>
                <Joint wall="right" id="room_1209" text="Аудитория 1209" to="аудитории 1209"/>
                <Room wall="left" num="1210"/>
                <Room wall="right" num="1211" name="Преподавательская" to="преподавательской"/>
                <Room wall="left" num="1212" name="Учебно-производственная мастерская" to="учебно-производственной мастерской"/>
                <Room wall="right" num="1213" name="Преподавательская" to="преподавательской"/>
                <Room wall="left" num="1214" name="Студенческое стилевое бюро" to="студенческого стилевого бюро"/>
                <Room wall="right" num="1215" name="Лаборатория испытания материалов" to="лаборатории испытания материалов"/>
                <Room wall="right" num="1215а"/>
                <Room wall="left" num="1216" name="Кафедра дизайна и технологий" to="кафедры дизайна и технологий"/>
                <Joint wall="left" id="room_1218" text="Аудитория 1218" to="аудитории 1218"/>
                <Room wall="left" num="1218а" name="Служба снабжения" to="службы снабжения"/>
                <Room wall="right" num="1219" name="Студенческий офис" to="студенческого офиса" desc="Обращаться по вопросам зачётов, справок и расписания."/>
                <Room wall="right" num="1221" name="Отдел заочного обучения и дистанционных технологий" to="отдела заочного обучения и дистанционных технологий"/>
                <Room wall="right" num="1221а"/>
                <Joint wall="left" id="room_1222" text="Аудитория 1222" to="аудитории 1222"/>
                <Room wall="right" num="1223" name="Директор департамента маркетинга и информационной политики" to="директора департамента маркетинга и информационной политики"/>
                <Room wall="left" num="1224" name="Отдел по профилактике коррупционных и иных правонарушений" to="отдела по профилактике коррупционных и иных правонарушений"/>
                <Joint wall="right" id="room_1225" text="Аудитория 1225" to="аудитории 1225"/>
                <Room wall="left" num="1226" name="Институт заочного обучения" to="института заочного обучения"/>
                <Room wall="left" num="1226а"/>
                <Room wall="left" num="1226б"/>
                <Room wall="right" num="1227"/>
                <Room wall="left" num="1228" name="Инженерно-землеустроительный отдел, Отдел комплектования" to="инженерно-землеустроительного отдела, отдела комплектования"/>
                <Joint wall="right" id="room_1229" text="Аудитория 1229" to="аудитории 1229"/>
                <Room wall="left" num="1230" name="Институт заочного обучения" to="института заочного обучения"/>
                <Room wall="right" num="1231" name="Региональный Центр Старт-карьера, Департамент делового сотрудничества и бизнес-партнёрства" to="регионального центра старт-карьера, департамента делового сотрудничества и бизнес-партнёрства"/>
                <Room wall="left" num="1232" name="Мастерская Промышленный дизайн" to="мастерской промышленный дизайн"/>
                <Room wall="left" num="1232а"/>
                <Room wall="left" num="1232б"/>
                <Room wall="right" num="1233"/>
                <Room wall="left" num="1234" name="Институт постдипломного образования" to="института постдипломного образования"/>
                <Room wall="right" num="1235" name="Цифровая библиотека" to="цифровой библиотеки"/>
                <Joint wall="left" id="room_1236" text="Аудитория 1236" to="аудитории 1236"/>
                <Room wall="right" num="1237"/>
                <Room wall="left" num="1238" name="Заведующий библиотекой" to="заведующего библиотекой"/>
                <Room wall="right" num="1239"/>
                <Room wall="right" num="1239а"/>
                <Room wall="left" num="1240"/>
                <Room wall="right" num="1241"/>
                <Room wall="left" num="1242"/>
                <Room wall="right" num="1242-3"/>
                <Room wall="left" num="1244"/>
            </Corridor>
        </Block>
        <Block floor="3" building="1">
            <Square id="landing_301" name="Лестничная площадка" to="лестничной площадки">
                <Side dir="backward">
                    <Joint id="301" text="Лестница" to="лестницы"/>
                    <Joint id="302" text="Лестница" to="лестницы"/>
                </Side>
                <Side dir="right" type="window"/>
                <Side dir="forward">
                    <Part type="free">
                        <Joint id="303" text="Поворот" to="поворота"/>
                    </Part>
                </Side>
                <Side dir="left">
                    <Part type="wall"/>
                </Side>
            </Square>
            <Square id="academic3_link">
                <Side dir="backward"><Joint id="303" text="Большая лестница" to="большой лестницы"/></Side>
                <Side dir="forward"><Joint id="304" text="Коридор с аудиториями" to="коридора с аудиториями"/></Side>
                <Side dir="right"><Joint id="stairs5_3" text="Лестница № 5" to="лестницы № 5"/></Side>
            </Square>
            <Square id="hall3" name="Холл у зимнего сада" to="холла у зимнего сада">
                <Side dir="backward"><Joint id="entry_2" text="Тамбур входа 2" to="тамбура входа 2"/></Side>
                <Side dir="forward"><Joint id="hall3_main" text="Проход мимо буфета" to="прохода мимо буфета"/></Side>
                <Side dir="right"><Joint id="hall3_academic" text="Коридор с аудиториями" to="коридора с аудиториями"/></Side>
                <Side dir="left"><Joint id="hall3_coffee" text="Кофейня" to="кофейни"/></Side>
            </Square>
            <Corridor id="entry2_tambour" start="exit_2" finish="entry_2" name="Тамбур входа 2" to="тамбура входа 2">
                <Joint wall="left" id="room_анд" text="Андеграунд" to="Андеграунда"/>
                <Joint wall="right" id="room_коф" text="Кофейня у входа" to="кофейни у входа"/>
                <Orient type="turnstile" name="Турникет входа 2" to="турникета входа 2"/>
            </Corridor>
            <Corridor id="coffee3" start="hall3_coffee" finish="coffee3_end" name="Проход к Точке кипения" to="прохода к Точке кипения">
                <Joint wall="left" id="room_коф2" text="Кофейня у фотозоны" to="кофейни у фотозоны"/>
                <Joint wall="right" id="room_1305" text="Точка кипения (1305)" to="Точки кипения"/>
                <Orient wall="left" type="space" name="Фотозона" to="фотозоны"/>
            </Corridor>
            <Corridor id="corridor_301" start="hall3_academic" finish="304" name="Коридор" to="коридора">
                <Room wall="right" num="1301"/>
                <Room wall="right" num="1303"/>
                <Room wall="right" num="1307"/>
                <Joint wall="right" id="room_1309" text="Аудитория 1309" to="аудитории 1309"/>
                <Room wall="left" num="1310"/>
                <Room wall="right" num="1311" name="Центр по работе с клиентами" to="центра по работе с клиентами"/>
                <Room wall="left" num="1312"/>
                <Room wall="right" num="1313" name="Центр Абитуриент, Заместитель проректора по учебно-воспитательной и научно-исследовательской работе" to="центра абитуриент, заместителя проректора по учебно-воспитательной и научно-исследовательской работе"/>
                <Room wall="left" num="1314" name="Отдел по работе со студентами" to="отдела по работе со студентами"/>
                <Room wall="right" num="1315" name="Учебная лаборатория центра Абитуриент" to="учебной лаборатории центра абитуриент"/>
                <Room wall="left" num="1316" name="Отдел по работе со студентами" to="отдела по работе со студентами"/>
                <Room wall="right" num="1317"/>
                <Room wall="right" num="1317а" name="Центр Абитуриент: Приёмная комиссия" to="центра абитуриент: приёмной комиссии"/>
                <Room wall="left" num="1318" name="Управление по работе со студентами" to="управления по работе со студентами"/>
                <Room wall="right" num="1319" name="Учебно-методическое управление" to="учебно-методического управления"/>
                <Room wall="right" num="1319а"/>
                <Room wall="right" num="1319б"/>
                <Room wall="right" num="1319в"/>
                <Room wall="left" num="1320" name="Копировальный центр" to="копировального центра"/>
                <Room wall="right" num="1321" name="Учебный отдел: Учебно-методическое управление" to="учебного отдела: учебно-методического управления"/>
                <Room wall="right" num="1321а"/>
                <Room wall="right" num="1321б"/>
                <Room wall="left" num="1322"/>
                <Room wall="right" num="1323" name="Академический колледж" to="академического колледжа"/>
                <Room wall="right" num="1323а"/>
                <Room wall="left" num="1324" name="Многофункциональный копи-центр" to="многофункционального копи-центра"/>
                <Room wall="right" num="1325" name="Академический колледж" to="академического колледжа"/>
                <Room wall="left" num="1326" name="Центр цифровых решений" to="центра цифровых решений"/>
                <Room wall="left" num="1326а"/>
                <Room wall="right" num="1327" name="Автономная некоммерческая организация" to="автономной некоммерческой организации"/>
                <Room wall="left" num="1328" name="Копировальный центр" to="копировального центра"/>
                <Room wall="right" num="1329"/>
                <Room wall="left" num="1330" name="ВГУЭС ТРЕВЕЛ молодёжный туроператор" to="вгуэс тревел молодёжного туроператора"/>
                <Room wall="right" num="1331" name="Отделы вычислительных сетей коммуникации связи" to="отделов вычислительных сетей коммуникации связи"/>
                <Joint wall="right" id="room_1333" text="Аудитория 1333" to="аудитории 1333"/>
                <Room wall="left" num="1332" name="Служба контроля и безопасности" to="службы контроля и безопасности"/>
                <Room wall="left" num="1334" name="Отделение подготовки переводчиков" to="отделения подготовки переводчиков"/>
                <Room wall="right" num="1335" name="Многофункциональная молодёжная площадка" to="многофункциональной молодёжной площадки"/>
                <Room wall="left" num="1336" name="Отдел закупок" to="отдела закупок"/>
                <Room wall="right" num="1337" name="Начальник отдела по работе с персоналом" to="начальника отдела по работе с персоналом"/>
                <Room wall="left" num="1338" name="Управление защиты государственной тайны и мобилизации" to="управления защиты государственной тайны и мобилизации"/>
                <Room wall="right" num="1339" name="Отдел кадров (Отдел по работе с персоналом)" to="отдела кадров (отдела по работе с персоналом)"/>
                <Joint wall="left" id="room_1340" text="Аудитория 1340" to="аудитории 1340"/>
                <Room wall="right" num="1341" name="Директор ресурсного информационно-методического центра" to="директора ресурсного информационно-методического центра"/>
                <Joint wall="left" id="room_1342" text="Аудитория 1342" to="аудитории 1342"/>
                <Room wall="right" num="1343" name="Общий отдел" to="общего отдела"/>
                <Room wall="left" num="1344" name="Аналитический отдел" to="аналитического отдела"/>
                <Room wall="right" num="1345" name="Финансовый отдел" to="финансового отдела"/>
                <Room wall="right" num="1345а"/>
                <Room wall="left" num="1346" name="Отдел эксплуатации, строительства и ремонта" to="отдела эксплуатации, строительства и ремонта"/>
                <Room wall="right" num="1347" name="Департамент бухгалтерского учёта" to="департамента бухгалтерского учёта"/>
                <Room wall="left" num="1348" name="Директор департамента научно-исследовательской работы" to="директора департамента научно-исследовательской работы"/>
                <Room wall="right" num="1349" name="Главный бухгалтер" to="главного бухгалтера"/>
                <Room wall="left" num="1350" name="Ученый секретарь, Ректорат" to="ученого секретаря, ректорат"/>
                <Room wall="right" num="1351" name="Материальный отдел" to="материального отдела"/>
                <Room wall="left" num="1352" name="Отдел экономики и планирования" to="отдела экономики и планирования"/>
                <Room wall="right" num="1353" name="Расчётный отдел" to="расчётного отдела"/>
                <Room wall="left" num="1354" name="Отдел ведения договоров" to="отдела ведения договоров"/>
                <Room wall="left" num="1356" name="Главный специалист по внутреннему аудиту" to="главного специалиста по внутреннему аудиту"/>
                <Room wall="left" num="1358" name="Департамент маркетинга и информационной политики" to="департамента маркетинга и информационной политики"/>
                <Room wall="right" num="1359"/>
                <Room wall="right" num="1359а"/>
                <Room wall="left" num="1360" name="Ректорат" to="ректората" desc="Приёмная ректора. Кabinеты 1360–1378 — весь ректорат на этом этаже."/>
                <Room wall="right" num="1361" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1362" name="Ректорат" to="ректората"/>
                <Room wall="right" num="1363" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1364" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1366" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1368" name="Ректорат" to="ректората"/>
                <Room wall="right" num="1369" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1370" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1372" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1374" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1376" name="Ректорат" to="ректората"/>
                <Room wall="left" num="1378"/>
            </Corridor>
        </Block>
        <Block floor="1" building="1">
            <Square id="entrance1_hall" name="Вестибюль входа 1" to="вестибюля входа 1">
                <Side dir="backward"><Joint id="exit_1" text="Вход 1" to="входа 1"/></Side>
                <Side dir="forward">
                    <Orient type="turnstile" name="Турникет входа 1" to="турникета входа 1"/>
                    <Joint id="stairs5_1" text="Лестница № 5" to="лестницы № 5"/>
                    <Joint id="lotos1" text="Проход к Лотосу" to="прохода к Лотосу"/>
                </Side>
                <Side dir="left"><Joint id="wardrobe1" text="Проход к гардеробу" to="прохода к гардеробу"/></Side>
            </Square>
            <Corridor id="lotos1" start="lotos1" finish="lotos1_end" name="Проход к Лотосу" to="прохода к Лотосу">
                <Joint wall="left" id="room_лотос" text="Лотос" to="Лотоса"/>
            </Corridor>
            <Corridor id="wardrobe1" start="wardrobe1" finish="corner1" name="Коридор у гардероба" to="коридора у гардероба">
                <Joint wall="left" id="room_гард" text="Гардероб" to="гардероба"/>
                <Joint wall="left" id="room_1140" text="Аудитория 1140" to="аудитории 1140"/>
                <Joint wall="right" id="room_1131" text="Аудитория 1131" to="аудитории 1131"/>
                <Joint wall="right" id="room_1129" text="Аудитория 1129" to="аудитории 1129"/>
                <Joint wall="right" id="room_1127" text="Аудитория 1127" to="аудитории 1127"/>
                <Joint wall="right" id="room_1125" text="Аудитория 1125" to="аудитории 1125"/>
                <Joint wall="left" id="room_1132" text="Аудитория 1132" to="аудитории 1132"/>
                <Joint wall="left" id="room_1130" text="Аудитория 1130" to="аудитории 1130"/>
                <Joint wall="right" id="room_1123" text="Аудитория 1123" to="аудитории 1123"/>
                <Joint wall="left" id="room_1128" text="Аудитория 1128" to="аудитории 1128"/>
                <Joint wall="left" id="room_1126" text="Аудитория 1126" to="аудитории 1126"/>
            </Corridor>
            <Square id="corner1">
                <Side dir="backward"><Joint id="corner1" text="Коридор у гардероба" to="коридора у гардероба"/></Side>
                <Side dir="left"><Joint id="branch1" text="Поворот к аудиториям 1119 и 1117" to="поворота к аудиториям 1119 и 1117"/></Side>
                <Side dir="forward"><Joint id="big_stairs1" text="Большая лестница" to="большой лестницы"/></Side>
                <Side dir="right"><Joint id="west1" text="Коридор с аудиториями" to="коридора с аудиториями"/></Side>
            </Square>
            <Corridor id="branch1" start="branch1" finish="branch1_end" name="Проход к аудиториям 1119 и 1117" to="прохода к аудиториям 1119 и 1117">
                <Joint wall="right" id="room_1119" text="Аудитория 1119" to="аудитории 1119"/>
                <Joint wall="left" id="room_1117" text="Аудитория 1117" to="аудитории 1117"/>
            </Corridor>
            <Corridor id="west1" start="west1" finish="west1_end" name="Коридор 1102–1115" to="коридора 1102–1115">
                <Joint wall="right" id="room_1115" text="Аудитория 1115" to="аудитории 1115"/>
                <Joint wall="right" id="room_1113" text="Аудитория 1113" to="аудитории 1113"/>
                <Joint wall="right" id="room_1111" text="Аудитория 1111" to="аудитории 1111"/>
                <Joint wall="left" id="room_1114" text="Аудитория 1114" to="аудитории 1114"/>
                <Joint wall="right" id="room_1109" text="Аудитория 1109" to="аудитории 1109"/>
                <Joint wall="right" id="room_1107" text="Аудитория 1107" to="аудитории 1107"/>
                <Joint wall="left" id="room_1112" text="Аудитория 1112" to="аудитории 1112"/>
                <Joint wall="right" id="room_1105" text="Аудитория 1105" to="аудитории 1105"/>
                <Joint wall="left" id="room_1102" text="Аудитория 1102" to="аудитории 1102"/>
            </Corridor>
        </Block>
        <Block floor="4" building="1">
            <Corridor id="west4" start="west4" finish="west4_end" name="Коридор 1401–1429" to="коридора 1401–1429">
                <Joint wall="left" id="room_1416" text="Аудитория 1416" to="аудитории 1416"/>
                <Joint wall="left" id="room_1414" text="Аудитория 1414" to="аудитории 1414"/>
                <Joint wall="right" id="room_1429" text="Аудитория 1429" to="аудитории 1429"/>
                <Joint wall="right" id="room_1427" text="Аудитория 1427" to="аудитории 1427"/>
                <Joint wall="right" id="room_1425" text="Аудитория 1425" to="аудитории 1425"/>
                <Joint wall="right" id="room_1423" text="Аудитория 1423" to="аудитории 1423"/>
                <Joint wall="right" id="room_1421" text="Аудитория 1421" to="аудитории 1421"/>
                <Joint wall="left" id="room_1412" text="Аудитория 1412" to="аудитории 1412"/>
                <Joint wall="right" id="room_1419" text="Аудитория 1419" to="аудитории 1419"/>
                <Joint wall="left" id="room_1410" text="Аудитория 1410" to="аудитории 1410"/>
                <Joint wall="right" id="room_1417" text="Аудитория 1417" to="аудитории 1417"/>
                <Joint wall="right" id="room_1415" text="Аудитория 1415" to="аудитории 1415"/>
                <Joint wall="left" id="room_1408" text="Аудитория 1408" to="аудитории 1408"/>
                <Joint wall="right" id="room_1411" text="Аудитория 1411" to="аудитории 1411"/>
                <Joint wall="left" id="room_1406" text="Аудитория 1406" to="аудитории 1406"/>
                <Joint wall="right" id="room_1405" text="Аудитория 1405" to="аудитории 1405"/>
                <Joint wall="left" id="room_1404" text="Аудитория 1404" to="аудитории 1404"/>
                <Joint wall="right" id="room_1403" text="Аудитория 1403" to="аудитории 1403"/>
                <Joint wall="left" id="room_1402" text="Аудитория 1402" to="аудитории 1402"/>
                <Joint wall="right" id="room_1401" text="Аудитория 1401" to="аудитории 1401"/>
            </Corridor>
        </Block>
        <Stairs id="staircase_1_2" start_id="big_stairs1" finish_id="201" building="1"/>
        <Stairs id="staircase_2_3" start_id="201" finish_id="301" building="1"/>
        <Stairs id="staircase_3_4" start_id="302" finish_id="1" building="1"/>
        <Stairs id="stairs5_1_2" start_id="stairs5_1" finish_id="stairs5_2" building="1"/>
        <Stairs id="stairs5_2_3" start_id="stairs5_2" finish_id="stairs5_3" building="1"/>
        <Stairs id="stairs5_3_4" start_id="stairs5_3" finish_id="8" building="1"/>
        <Stairs id="stairs5_4_5" start_id="8" finish_id="stairs5_5"/>
        <Stairs id="stairs5_5_6" start_id="stairs5_5" finish_id="stairs5_6"/>
        <Stairs id="big_stairs_4_5" start_id="1" finish_id="big_stairs5"/>
        <Stairs id="stairs2_3_4" start_id="stairs2_3" finish_id="stairs2_4"/>
        <Stairs id="stairs2k_3_4" start_id="stairs2k_3" finish_id="stairs2k_4"/>
        <Stairs id="stairs2k_4_5" start_id="stairs2k_4" finish_id="stairs2k_5"/>
        <Stairs id="stairs2k_5_6" start_id="stairs2k_5" finish_id="stairs2k_6"/>
        <Stairs id="stairs8_5_6" start_id="stairs8_5" finish_id="stairs8_6"/>
        <Stairs id="stairs10_3_45" start_id="stairs10_3" finish_id="stairs10_4.5"/>
        <Stairs id="stairs10_45_55" start_id="stairs10_4.5" finish_id="stairs10_5.5"/>
        <Stairs id="stairs10_55_65" start_id="stairs10_5.5" finish_id="stairs10_6.5"/>
        <Stairs id="stairs10_65_75" start_id="stairs10_6.5" finish_id="stairs10_7.5"/>
    </Block>
    
    <Block floor="3" building="Главный корпус">
        <Corridor id="hall3_food" start="hall3_main" finish="food3" name="Проход мимо буфета" to="Проход мимо буфета">
            <Joint wall="right" id="landmark_hall3_food_0" text="Буфет" to="Буфет"/>
            <Joint wall="right" id="landmark_hall3_food_1" text="Голубиная падь" to="Голубиная падь"/>
            <Joint wall="" id="landmark_hall3_food_2" text="Экран" to="Экран"/>
        </Corridor>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Corridor id="canteen3" start="canteen3" finish="canteen3_end" name="Проход к столовой" to="Проход к столовой">
            <Joint wall="right" id="landmark_canteen3_0" text="Столовая" to="Столовая"/>
            <Joint wall="left" id="landmark_canteen3_1" text="Студотряды" to="Студотряды"/>
        </Corridor>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Corridor id="passage4" start="passage4" finish="branch4300" name="Переход в корпус 4" to="Переход в корпус 4">
            <Joint wall="right" id="landmark_passage4_0" text="Мужской туалет (1306)" to="Мужской туалет"/>
            <Joint wall="right" id="landmark_passage4_1" text="Женский туалет (1308)" to="Женский туалет"/>
            <Joint wall="left" id="landmark_passage4_2" text="Блинная" to="Блинная"/>
            <Joint wall="left" id="landmark_passage4_3" text="Аудитория 4301" to="аудитории 4301"/>
            <Joint wall="left" id="landmark_passage4_4" text="Аудитория 4303" to="аудитории 4303"/>
            <Joint wall="left" id="landmark_passage4_5" text="Аудитория 4305" to="аудитории 4305"/>
            <Joint wall="left" id="landmark_passage4_6" text="Аудитория 4302" to="аудитории 4302"/>
            <Joint wall="left" id="landmark_passage4_7" text="Аудитория 4307" to="аудитории 4307"/>
            <Joint wall="left" id="landmark_passage4_8" text="Аудитория 4309" to="аудитории 4309"/>
            <Joint wall="left" id="landmark_passage4_9" text="Аудитория 4304" to="аудитории 4304"/>
            <Joint wall="left" id="landmark_passage4_10" text="Аудитория 4306" to="аудитории 4306"/>
        </Corridor>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Corridor id="branch4311" start="branch4311" finish="branch4311_end" name="Коридор 4311–4315" to="Коридор 4311–4315">
            <Joint wall="left" id="landmark_branch4311_0" text="Аудитория 4311" to="аудитории 4311"/>
            <Joint wall="left" id="landmark_branch4311_1" text="Аудитория 4313" to="аудитории 4313"/>
            <Joint wall="left" id="landmark_branch4311_2" text="Аудитория 4315" to="аудитории 4315"/>
        </Corridor>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Corridor id="branch4302" start="branch4302" finish="branch4302_end" name="Проход к аудитории 4302" to="Проход к аудитории 4302">
            <Joint wall="right" id="landmark_branch4302_0" text="Аудитория 4302" to="аудитории 4302"/>
        </Corridor>
    </Block>
    <Block floor="4" building="Главный корпус">
        <Corridor id="wing4400" start="wing4400" finish="wing4400_end" name="Коридор 4401–4413" to="Коридор 4401–4413">
            <Joint wall="right" id="landmark_wing4400_0" text="Аудитория 4401" to="аудитории 4401"/>
            <Joint wall="right" id="landmark_wing4400_1" text="Аудитория 4403" to="аудитории 4403"/>
            <Joint wall="right" id="landmark_wing4400_2" text="Аудитория 4405" to="аудитории 4405"/>
            <Joint wall="left" id="landmark_wing4400_3" text="Аудитория 4402" to="аудитории 4402"/>
            <Joint wall="right" id="landmark_wing4400_4" text="Аудитория 4407" to="аудитории 4407"/>
            <Joint wall="right" id="landmark_wing4400_5" text="Аудитория 4409" to="аудитории 4409"/>
            <Joint wall="right" id="landmark_wing4400_6" text="Аудитория 4411" to="аудитории 4411"/>
            <Joint wall="right" id="landmark_wing4400_7" text="Аудитория 4413" to="аудитории 4413"/>
            <Joint wall="left" id="landmark_wing4400_8" text="Аудитория 4404" to="аудитории 4404"/>
            <Joint wall="left" id="landmark_wing4400_9" text="Аудитория 4406" to="аудитории 4406"/>
        </Corridor>
    </Block>
    <Block floor="4" building="Главный корпус">
        <Corridor id="wing2400" start="wing2400" finish="wing2400_end" name="Проход к аудитории 2411" to="Проход к аудитории 2411">
            <Joint wall="right" id="landmark_wing2400_0" text="Аудитория 2411" to="аудитории 2411"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="landing5_rooms" start="landing5_rooms" finish="landing5_end" name="Проход у лестницы № 5" to="Проход у лестницы № 5">
            <Joint wall="right" id="landmark_landing5_rooms_0" text="Аудитория 1533" to="аудитории 1533"/>
            <Joint wall="right" id="landmark_landing5_rooms_1" text="Аудитория 1531" to="аудитории 1531"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="main5" start="main5" finish="corner5" name="Коридор 1519–1536" to="Коридор 1519–1536">
            <Joint wall="left" id="landmark_main5_0" text="Аудитория 1536" to="аудитории 1536"/>
            <Joint wall="right" id="landmark_main5_1" text="Аудитория 1529" to="аудитории 1529"/>
            <Joint wall="left" id="landmark_main5_2" text="Аудитория 1534" to="аудитории 1534"/>
            <Joint wall="left" id="landmark_main5_3" text="Аудитория 1532" to="аудитории 1532"/>
            <Joint wall="right" id="landmark_main5_4" text="Аудитория 1527" to="аудитории 1527"/>
            <Joint wall="left" id="landmark_main5_5" text="Аудитория 1530" to="аудитории 1530"/>
            <Joint wall="right" id="landmark_main5_6" text="Аудитория 1525" to="аудитории 1525"/>
            <Joint wall="left" id="landmark_main5_7" text="Аудитория 1528" to="аудитории 1528"/>
            <Joint wall="right" id="landmark_main5_8" text="Аудитория 1523" to="аудитории 1523"/>
            <Joint wall="left" id="landmark_main5_9" text="Аудитория 1526" to="аудитории 1526"/>
            <Joint wall="left" id="landmark_main5_10" text="Аудитория 1524" to="аудитории 1524"/>
            <Joint wall="right" id="landmark_main5_11" text="Аудитория 1521" to="аудитории 1521"/>
            <Joint wall="left" id="landmark_main5_12" text="Аудитория 1522" to="аудитории 1522"/>
            <Joint wall="right" id="landmark_main5_13" text="Аудитория 1519" to="аудитории 1519"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="branch1517" start="branch1517" finish="branch1517_end" name="Проход 1515–1518" to="Проход 1515–1518">
            <Joint wall="right" id="landmark_branch1517_0" text="Аудитория 1517" to="аудитории 1517"/>
            <Joint wall="left" id="landmark_branch1517_1" text="Аудитория 1518" to="аудитории 1518"/>
            <Joint wall="right" id="landmark_branch1517_2" text="Аудитория 1515" to="аудитории 1515"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="west5" start="west5" finish="small5" name="Коридор 1503–1516" to="Коридор 1503–1516">
            <Joint wall="left" id="landmark_west5_0" text="Аудитория 1516" to="аудитории 1516"/>
            <Joint wall="left" id="landmark_west5_1" text="Аудитория 1514" to="аудитории 1514"/>
            <Joint wall="right" id="landmark_west5_2" text="Аудитория 1513" to="аудитории 1513"/>
            <Joint wall="right" id="landmark_west5_3" text="Аудитория 1511" to="аудитории 1511"/>
            <Joint wall="right" id="landmark_west5_4" text="Аудитория 1509" to="аудитории 1509"/>
            <Joint wall="left" id="landmark_west5_5" text="Аудитория 1512" to="аудитории 1512"/>
            <Joint wall="right" id="landmark_west5_6" text="Аудитория 1507" to="аудитории 1507"/>
            <Joint wall="left" id="landmark_west5_7" text="Аудитория 1510" to="аудитории 1510"/>
            <Joint wall="left" id="landmark_west5_8" text="Аудитория 1508" to="аудитории 1508"/>
            <Joint wall="right" id="landmark_west5_9" text="Аудитория 1505" to="аудитории 1505"/>
            <Joint wall="left" id="landmark_west5_10" text="Аудитория 1506" to="аудитории 1506"/>
            <Joint wall="right" id="landmark_west5_11" text="Аудитория 1503" to="аудитории 1503"/>
            <Joint wall="left" id="landmark_west5_12" text="Аудитория 1504" to="аудитории 1504"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="branch1501" start="branch1501" finish="branch1501_end" name="Проход к аудитории 1501" to="Проход к аудитории 1501">
            <Joint wall="right" id="landmark_branch1501_0" text="Аудитория 1501" to="аудитории 1501"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="wing1625" start="wing1625" finish="wing1625_end" name="Крыло 1625–1653" to="Крыло 1625–1653">
            <Joint wall="right" id="landmark_wing1625_0" text="Аудитория 1625" to="аудитории 1625"/>
            <Joint wall="right" id="landmark_wing1625_1" text="Аудитория 1627" to="аудитории 1627"/>
            <Joint wall="left" id="landmark_wing1625_2" text="Аудитория 1626" to="аудитории 1626"/>
            <Joint wall="right" id="landmark_wing1625_3" text="Аудитория 1629" to="аудитории 1629"/>
            <Joint wall="left" id="landmark_wing1625_4" text="Аудитория 1628" to="аудитории 1628"/>
            <Joint wall="right" id="landmark_wing1625_5" text="Аудитория 1631" to="аудитории 1631"/>
            <Joint wall="left" id="landmark_wing1625_6" text="Аудитория 1630" to="аудитории 1630"/>
            <Joint wall="right" id="landmark_wing1625_7" text="Аудитория 1633" to="аудитории 1633"/>
            <Joint wall="left" id="landmark_wing1625_8" text="Аудитория 1632" to="аудитории 1632"/>
            <Joint wall="right" id="landmark_wing1625_9" text="Аудитория 1635" to="аудитории 1635"/>
            <Joint wall="left" id="landmark_wing1625_10" text="Аудитория 1634" to="аудитории 1634"/>
            <Joint wall="right" id="landmark_wing1625_11" text="Аудитория 1637" to="аудитории 1637"/>
            <Joint wall="left" id="landmark_wing1625_12" text="Аудитория 1636" to="аудитории 1636"/>
            <Joint wall="right" id="landmark_wing1625_13" text="Аудитория 1639" to="аудитории 1639"/>
            <Joint wall="left" id="landmark_wing1625_14" text="Аудитория 1638" to="аудитории 1638"/>
            <Joint wall="right" id="landmark_wing1625_15" text="Аудитория 1641" to="аудитории 1641"/>
            <Joint wall="left" id="landmark_wing1625_16" text="Аудитория 1640" to="аудитории 1640"/>
            <Joint wall="right" id="landmark_wing1625_17" text="Аудитория 1643" to="аудитории 1643"/>
            <Joint wall="left" id="landmark_wing1625_18" text="Аудитория 1642" to="аудитории 1642"/>
            <Joint wall="right" id="landmark_wing1625_19" text="Аудитория 1645" to="аудитории 1645"/>
            <Joint wall="left" id="landmark_wing1625_20" text="Аудитория 1644" to="аудитории 1644"/>
            <Joint wall="right" id="landmark_wing1625_21" text="Аудитория 1647" to="аудитории 1647"/>
            <Joint wall="left" id="landmark_wing1625_22" text="Аудитория 1646, 1648" to="аудитории 1646, 1648"/>
            <Joint wall="right" id="landmark_wing1625_23" text="Аудитория 1649" to="аудитории 1649"/>
            <Joint wall="left" id="landmark_wing1625_24" text="Аудитория 1650" to="аудитории 1650"/>
            <Joint wall="right" id="landmark_wing1625_25" text="Аудитория 1651" to="аудитории 1651"/>
            <Joint wall="left" id="landmark_wing1625_26" text="Аудитория 1652" to="аудитории 1652"/>
            <Joint wall="right" id="landmark_wing1625_27" text="Аудитория 1653" to="аудитории 1653"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="wing6600" start="wing6600" finish="corner6600" name="Проход через эскалатор" to="Проход через эскалатор">
            <Joint wall="" id="landmark_wing6600_0" text="Эскалатор" to="Эскалатор"/>
            <Joint wall="right" id="landmark_wing6600_1" text="Аудитория 6601" to="аудитории 6601"/>
            <Joint wall="left" id="landmark_wing6600_2" text="Аудитория 6602" to="аудитории 6602"/>
            <Joint wall="left" id="landmark_wing6600_3" text="Аудитория 6604" to="аудитории 6604"/>
            <Joint wall="right" id="landmark_wing6600_4" text="Аудитория 6603" to="аудитории 6603"/>
            <Joint wall="left" id="landmark_wing6600_5" text="Аудитория 6604а" to="аудитории 6604а"/>
            <Joint wall="right" id="landmark_wing6600_6" text="Аудитория 6605" to="аудитории 6605"/>
            <Joint wall="left" id="landmark_wing6600_7" text="Аудитория 6606" to="аудитории 6606"/>
            <Joint wall="right" id="landmark_wing6600_8" text="Аудитория 6607" to="аудитории 6607"/>
            <Joint wall="left" id="landmark_wing6600_9" text="Аудитория 6610" to="аудитории 6610"/>
            <Joint wall="" id="landmark_wing6600_10" text="Торговые автоматы" to="Торговые автоматы"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="wing8100" start="wing8100" finish="corner8100" name="Проход в учебный корпус 8" to="Проход в учебный корпус 8">
            <Joint wall="right" id="landmark_wing8100_0" text="Аудитория 8119" to="аудитории 8119"/>
            <Joint wall="right" id="landmark_wing8100_1" text="Аудитория 8116" to="аудитории 8116"/>
            <Joint wall="left" id="landmark_wing8100_2" text="Аудитория 8117" to="аудитории 8117"/>
            <Joint wall="right" id="landmark_wing8100_3" text="Аудитория 8114" to="аудитории 8114"/>
            <Joint wall="left" id="landmark_wing8100_4" text="Аудитория 8115" to="аудитории 8115"/>
            <Joint wall="right" id="landmark_wing8100_5" text="Аудитория 8116" to="аудитории 8116"/>
            <Joint wall="left" id="landmark_wing8100_6" text="Аудитория 8113" to="аудитории 8113"/>
            <Joint wall="right" id="landmark_wing8100_7" text="Аудитория 8112" to="аудитории 8112"/>
            <Joint wall="left" id="landmark_wing8100_8" text="Аудитория 8110" to="аудитории 8110"/>
            <Joint wall="right" id="landmark_wing8100_9" text="Аудитория 8109" to="аудитории 8109"/>
            <Joint wall="right" id="landmark_wing8100_10" text="Аудитория 8108" to="аудитории 8108"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="toilets8100" start="toilets8100" finish="corner8102" name="Проход у туалетов корпуса 8" to="Проход у туалетов корпуса 8">
            <Joint wall="right" id="landmark_toilets8100_0" text="Женский туалет (8106)" to="Женский туалет"/>
            <Joint wall="right" id="landmark_toilets8100_1" text="Мужской туалет (8105)" to="Мужской туалет"/>
            <Joint wall="left" id="landmark_toilets8100_2" text="Аудитория 8104" to="аудитории 8104"/>
            <Joint wall="left" id="landmark_toilets8100_3" text="Аудитория 8103" to="аудитории 8103"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="branch8102" start="branch8102" finish="branch8102_end" name="Проход 8101–8102" to="Проход 8101–8102">
            <Joint wall="right" id="landmark_branch8102_0" text="Аудитория 8102" to="аудитории 8102"/>
            <Joint wall="left" id="landmark_branch8102_1" text="Аудитория 8101" to="аудитории 8101"/>
        </Corridor>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Corridor id="wing2500" start="wing2500" finish="wing2500_end" name="Проход к аудитории 2501" to="Проход к аудитории 2501">
            <Joint wall="right" id="landmark_wing2500_0" text="Аудитория 2501" to="аудитории 2501"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="main6" start="main6" finish="corner6" name="Коридор 1603–1624" to="Коридор 1603–1624">
            <Joint wall="right" id="landmark_main6_0" text="Аудитория 1623" to="аудитории 1623"/>
            <Joint wall="right" id="landmark_main6_1" text="Аудитория 1624" to="аудитории 1624"/>
            <Joint wall="left" id="landmark_main6_2" text="Аудитория 1622" to="аудитории 1622"/>
            <Joint wall="right" id="landmark_main6_3" text="Аудитория 1621" to="аудитории 1621"/>
            <Joint wall="left" id="landmark_main6_4" text="Аудитория 1620" to="аудитории 1620"/>
            <Joint wall="right" id="landmark_main6_5" text="Аудитория 1619" to="аудитории 1619"/>
            <Joint wall="right" id="landmark_main6_6" text="Аудитория 1617" to="аудитории 1617"/>
            <Joint wall="left" id="landmark_main6_7" text="Аудитория 1618" to="аудитории 1618"/>
            <Joint wall="right" id="landmark_main6_8" text="Аудитория 1615" to="аудитории 1615"/>
            <Joint wall="left" id="landmark_main6_9" text="Аудитория 1616" to="аудитории 1616"/>
            <Joint wall="right" id="landmark_main6_10" text="Аудитория 1613" to="аудитории 1613"/>
            <Joint wall="right" id="landmark_main6_11" text="Аудитория 1611" to="аудитории 1611"/>
            <Joint wall="left" id="landmark_main6_12" text="Аудитория 1614" to="аудитории 1614"/>
            <Joint wall="right" id="landmark_main6_13" text="Аудитория 1609" to="аудитории 1609"/>
            <Joint wall="left" id="landmark_main6_14" text="Аудитория 1612" to="аудитории 1612"/>
            <Joint wall="right" id="landmark_main6_15" text="Аудитория 1607" to="аудитории 1607"/>
            <Joint wall="left" id="landmark_main6_16" text="Аудитория 1610" to="аудитории 1610"/>
            <Joint wall="left" id="landmark_main6_17" text="Аудитория 1608" to="аудитории 1608"/>
            <Joint wall="right" id="landmark_main6_18" text="Аудитория 1603" to="аудитории 1603"/>
            <Joint wall="left" id="landmark_main6_19" text="Аудитория 1606" to="аудитории 1606"/>
            <Joint wall="left" id="landmark_main6_20" text="Аудитория 1604" to="аудитории 1604"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="branch1601" start="branch1601" finish="branch1601_end" name="Проход 1601–1602" to="Проход 1601–1602">
            <Joint wall="left" id="landmark_branch1601_0" text="Аудитория 1602" to="аудитории 1602"/>
            <Joint wall="right" id="landmark_branch1601_1" text="Аудитория 1601" to="аудитории 1601"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="wing2604" start="wing2604" finish="corner2604" name="Проход к аудитории 2604" to="Проход к аудитории 2604">
            <Joint wall="right" id="landmark_wing2604_0" text="Аудитория 2604" to="аудитории 2604"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="branch2600" start="branch2600" finish="branch2600_end" name="Проход к аудитории 2600" to="Проход к аудитории 2600">
            <Joint wall="left" id="landmark_branch2600_0" text="Аудитория 2600" to="аудитории 2600"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="branch2601" start="branch2601" finish="corner2601" name="Проход к аудитории 2601" to="Проход к аудитории 2601">
            <Joint wall="left" id="landmark_branch2601_0" text="Аудитория 2601" to="аудитории 2601"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="wing2600" start="wing2600" finish="corner2611" name="Коридор 2603–2611" to="Коридор 2603–2611">
            <Joint wall="right" id="landmark_wing2600_0" text="Аудитория 2603" to="аудитории 2603"/>
            <Joint wall="right" id="landmark_wing2600_1" text="Аудитория 2605" to="аудитории 2605"/>
            <Joint wall="left" id="landmark_wing2600_2" text="Аудитория 2606" to="аудитории 2606"/>
            <Joint wall="right" id="landmark_wing2600_3" text="Аудитория 2607" to="аудитории 2607"/>
            <Joint wall="right" id="landmark_wing2600_4" text="Аудитория 2609" to="аудитории 2609"/>
            <Joint wall="right" id="landmark_wing2600_5" text="Аудитория 2609a" to="аудитории 2609a"/>
            <Joint wall="" id="landmark_wing2600_6" text="Аудитория 2611" to="аудитории 2611"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="branch2611b" start="branch2611b" finish="corner2611b" name="Проход к аудитории 2611б" to="Проход к аудитории 2611б">
            <Joint wall="right" id="landmark_branch2611b_0" text="Аудитория 2611б" to="аудитории 2611б"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="branch2611v" start="branch2611v" finish="branch2611v_end" name="Проход 2611в–2611г" to="Проход 2611в–2611г">
            <Joint wall="right" id="landmark_branch2611v_0" text="Аудитория 2611в" to="аудитории 2611в"/>
            <Joint wall="right" id="landmark_branch2611v_1" text="Аудитория 2611г" to="аудитории 2611г"/>
        </Corridor>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Corridor id="wing8200" start="wing8200" finish="wing8200_end" name="Коридор корпуса 8" to="Коридор корпуса 8">
            <Joint wall="right" id="landmark_wing8200_0" text="Аудитория 8202" to="аудитории 8202"/>
            <Joint wall="right" id="landmark_wing8200_1" text="Аудитория 8205" to="аудитории 8205"/>
            <Joint wall="right" id="landmark_wing8200_2" text="Аудитория 8206" to="аудитории 8206"/>
            <Joint wall="left" id="landmark_wing8200_3" text="СтудПространство" to="СтудПространство"/>
            <Joint wall="right" id="landmark_wing8200_4" text="Аудитория 8207" to="аудитории 8207"/>
        </Corridor>
    </Block>
    <Block floor="4.5" building="Главный корпус">
        <Corridor id="wing5400" start="wing5400" finish="wing5400_end" name="Коридор 5401–5413" to="Коридор 5401–5413">
            <Joint wall="left" id="landmark_wing5400_0" text="Аудитория 5406" to="аудитории 5406"/>
            <Joint wall="left" id="landmark_wing5400_1" text="Аудитория 5408" to="аудитории 5408"/>
            <Joint wall="left" id="landmark_wing5400_2" text="Аудитория 5412" to="аудитории 5412"/>
            <Joint wall="right" id="landmark_wing5400_3" text="Аудитория 5411" to="аудитории 5411"/>
            <Joint wall="right" id="landmark_wing5400_4" text="Аудитория 5413" to="аудитории 5413"/>
            <Joint wall="right" id="landmark_wing5400_5" text="Аудитория 4400" to="аудитории 4400"/>
            <Joint wall="right" id="landmark_wing5400_6" text="Аудитория 5405" to="аудитории 5405"/>
            <Joint wall="right" id="landmark_wing5400_7" text="Аудитория 5409" to="аудитории 5409"/>
            <Joint wall="right" id="landmark_wing5400_8" text="Аудитория 5403" to="аудитории 5403"/>
            <Joint wall="right" id="landmark_wing5400_9" text="Аудитория 5401" to="аудитории 5401"/>
        </Corridor>
    </Block>
    <Block floor="5.5" building="Главный корпус">
        <Corridor id="wing5500" start="wing5500" finish="corner5500" name="Коридор 5501–5511" to="Коридор 5501–5511">
            <Joint wall="left" id="landmark_wing5500_0" text="Аудитория 5506" to="аудитории 5506"/>
            <Joint wall="right" id="landmark_wing5500_1" text="Аудитория 5511" to="аудитории 5511"/>
            <Joint wall="left" id="landmark_wing5500_2" text="Аудитория 5504" to="аудитории 5504"/>
            <Joint wall="right" id="landmark_wing5500_3" text="Аудитория 5507" to="аудитории 5507"/>
            <Joint wall="left" id="landmark_wing5500_4" text="Аудитория 5502" to="аудитории 5502"/>
            <Joint wall="right" id="landmark_wing5500_5" text="Аудитория 5505" to="аудитории 5505"/>
            <Joint wall="right" id="landmark_wing5500_6" text="Аудитория 5503" to="аудитории 5503"/>
            <Joint wall="right" id="landmark_wing5500_7" text="Аудитория 5501" to="аудитории 5501"/>
        </Corridor>
    </Block>
    <Block floor="5.5" building="Главный корпус">
        <Corridor id="branch5510" start="branch5510" finish="branch5510_end" name="Проход 5510–5518" to="Проход 5510–5518">
            <Joint wall="right" id="landmark_branch5510_0" text="Аудитория 5510" to="аудитории 5510"/>
            <Joint wall="right" id="landmark_branch5510_1" text="Аудитория 5512" to="аудитории 5512"/>
            <Joint wall="left" id="landmark_branch5510_2" text="Аудитория 5513" to="аудитории 5513"/>
            <Joint wall="left" id="landmark_branch5510_3" text="Аудитория 5515" to="аудитории 5515"/>
            <Joint wall="right" id="landmark_branch5510_4" text="Аудитория 5516" to="аудитории 5516"/>
            <Joint wall="left" id="landmark_branch5510_5" text="Аудитория 5517" to="аудитории 5517"/>
            <Joint wall="" id="landmark_branch5510_6" text="Аудитория 5518" to="аудитории 5518"/>
        </Corridor>
    </Block>
    <Block floor="6.5" building="Главный корпус">
        <Corridor id="wing5600" start="wing5600" finish="corner5600" name="Коридор 5601–5613" to="Коридор 5601–5613">
            <Joint wall="right" id="landmark_wing5600_0" text="Аудитория 5613" to="аудитории 5613"/>
            <Joint wall="left" id="landmark_wing5600_1" text="Аудитория 5608" to="аудитории 5608"/>
            <Joint wall="right" id="landmark_wing5600_2" text="Аудитория 5611" to="аудитории 5611"/>
            <Joint wall="left" id="landmark_wing5600_3" text="Аудитория 5606" to="аудитории 5606"/>
            <Joint wall="right" id="landmark_wing5600_4" text="Аудитория 5609" to="аудитории 5609"/>
            <Joint wall="left" id="landmark_wing5600_5" text="Аудитория 5604" to="аудитории 5604"/>
            <Joint wall="right" id="landmark_wing5600_6" text="Аудитория 5607" to="аудитории 5607"/>
            <Joint wall="left" id="landmark_wing5600_7" text="Аудитория 5601" to="аудитории 5601"/>
            <Joint wall="right" id="landmark_wing5600_8" text="Аудитория 5605" to="аудитории 5605"/>
            <Joint wall="left" id="landmark_wing5600_9" text="Аудитория 5602" to="аудитории 5602"/>
            <Joint wall="right" id="landmark_wing5600_10" text="Аудитория 5603" to="аудитории 5603"/>
        </Corridor>
    </Block>
    <Block floor="6.5" building="Главный корпус">
        <Corridor id="branch5612" start="branch5612" finish="branch5612_end" name="Проход 5612–5624" to="Проход 5612–5624">
            <Joint wall="right" id="landmark_branch5612_0" text="Аудитория 5612" to="аудитории 5612"/>
            <Joint wall="left" id="landmark_branch5612_1" text="Туалет (5624)" to="Туалет"/>
            <Joint wall="right" id="landmark_branch5612_2" text="Аудитория 5614" to="аудитории 5614"/>
            <Joint wall="left" id="landmark_branch5612_3" text="Аудитория 5622" to="аудитории 5622"/>
            <Joint wall="right" id="landmark_branch5612_4" text="Аудитория 5616" to="аудитории 5616"/>
            <Joint wall="left" id="landmark_branch5612_5" text="Аудитория 5620" to="аудитории 5620"/>
            <Joint wall="" id="landmark_branch5612_6" text="Аудитория 5618" to="аудитории 5618"/>
        </Corridor>
    </Block>
    <Block floor="6.5" building="Главный корпус">
        <Corridor id="branch5628" start="branch5628" finish="branch5628_end" name="Проход 5615–5634" to="Проход 5615–5634">
            <Joint wall="right" id="landmark_branch5628_0" text="Аудитория 5628" to="аудитории 5628"/>
            <Joint wall="left" id="landmark_branch5628_1" text="Аудитория 5615" to="аудитории 5615"/>
            <Joint wall="right" id="landmark_branch5628_2" text="Аудитория 5630" to="аудитории 5630"/>
            <Joint wall="left" id="landmark_branch5628_3" text="Аудитория 5617" to="аудитории 5617"/>
            <Joint wall="right" id="landmark_branch5628_4" text="Аудитория 5632" to="аудитории 5632"/>
            <Joint wall="left" id="landmark_branch5628_5" text="Аудитория 5619" to="аудитории 5619"/>
            <Joint wall="right" id="landmark_branch5628_6" text="Аудитория 5634" to="аудитории 5634"/>
            <Joint wall="left" id="landmark_branch5628_7" text="Аудитория 5621" to="аудитории 5621"/>
            <Joint wall="left" id="landmark_branch5628_8" text="Аудитория 5623" to="аудитории 5623"/>
            <Joint wall="" id="landmark_branch5628_9" text="Аудитория 5625" to="аудитории 5625"/>
        </Corridor>
    </Block>
    <Block floor="7.5" building="Главный корпус">
        <Corridor id="wing5700" start="wing5700" finish="corner5700" name="Коридор 5702–5709" to="Коридор 5702–5709">
            <Joint wall="left" id="landmark_wing5700_0" text="Аудитория 5708" to="аудитории 5708"/>
            <Joint wall="right" id="landmark_wing5700_1" text="Аудитория 5709" to="аудитории 5709"/>
            <Joint wall="left" id="landmark_wing5700_2" text="Аудитория 5706" to="аудитории 5706"/>
            <Joint wall="right" id="landmark_wing5700_3" text="Аудитория 5707" to="аудитории 5707"/>
            <Joint wall="left" id="landmark_wing5700_4" text="Аудитория 5704" to="аудитории 5704"/>
            <Joint wall="right" id="landmark_wing5700_5" text="Аудитория 5705" to="аудитории 5705"/>
            <Joint wall="right" id="landmark_wing5700_6" text="Аудитория 5703" to="аудитории 5703"/>
            <Joint wall="left" id="landmark_wing5700_7" text="Аудитория 5702" to="аудитории 5702"/>
        </Corridor>
    </Block>
    <Block floor="7.5" building="Главный корпус">
        <Corridor id="branch5710" start="branch5710" finish="branch5710_end" name="Проход 5710–5721" to="Проход 5710–5721">
            <Joint wall="right" id="landmark_branch5710_0" text="Аудитория 5710" to="аудитории 5710"/>
            <Joint wall="right" id="landmark_branch5710_1" text="Аудитория 5712" to="аудитории 5712"/>
            <Joint wall="left" id="landmark_branch5710_2" text="Аудитория 5713" to="аудитории 5713"/>
            <Joint wall="right" id="landmark_branch5710_3" text="Аудитория 5714" to="аудитории 5714"/>
            <Joint wall="left" id="landmark_branch5710_4" text="Аудитория 5719" to="аудитории 5719"/>
            <Joint wall="right" id="landmark_branch5710_5" text="Аудитория 5716" to="аудитории 5716"/>
            <Joint wall="left" id="landmark_branch5710_6" text="Аудитория 5721" to="аудитории 5721"/>
            <Joint wall="" id="landmark_branch5710_7" text="Аудитория 5718" to="аудитории 5718"/>
        </Corridor>
    </Block>
    <Block floor="7.5" building="Главный корпус">
        <Corridor id="branch5711" start="branch5711" finish="branch5711_end" name="Проход 5711–5713" to="Проход 5711–5713">
            <Joint wall="left" id="landmark_branch5711_0" text="Аудитория 5711" to="аудитории 5711"/>
            <Joint wall="" id="landmark_branch5711_1" text="Аудитория 5713" to="аудитории 5713"/>
        </Corridor>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Square id="junction_food3" name="Холл у буфета" to="Холл у буфета">
            <Side dir="backward"><Joint id="food3" text="Холл у буфета" to="Холл у буфета"/></Side>
            <Side dir="forward"><Joint id="canteen3" text="Холл у буфета" to="Холл у буфета"/></Side>
            <Side dir="left"><Joint id="passage4" text="Холл у буфета" to="Холл у буфета"/></Side>
            <Side dir="right"><Joint id="stairs10_3" text="Холл у буфета" to="Холл у буфета"/></Side>
        </Square>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Square id="junction_branch4300" name="Развилка корпуса 4" to="Развилка корпуса 4">
            <Side dir="backward"><Joint id="branch4300" text="Развилка корпуса 4" to="Развилка корпуса 4"/></Side>
            <Side dir="forward"><Joint id="branch4311" text="Развилка корпуса 4" to="Развилка корпуса 4"/></Side>
            <Side dir="left"><Joint id="branch4302" text="Развилка корпуса 4" to="Развилка корпуса 4"/></Side>
            <Side dir="right"><Joint id="stairs2_3" text="Развилка корпуса 4" to="Развилка корпуса 4"/></Side>
        </Square>
    </Block>
    <Block floor="3" building="Главный корпус">
        <Square id="junction_stairs2k3" name="Лестница корпуса 2" to="Лестница корпуса 2">
            <Side dir="backward"><Joint id="hall3_main" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
            <Side dir="forward"><Joint id="stairs2k_3" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
        </Square>
    </Block>
    <Block floor="4" building="Главный корпус">
        <Square id="junction_stairs2k4" name="Лестница корпуса 2" to="Лестница корпуса 2">
            <Side dir="backward"><Joint id="stairs2k_4" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
            <Side dir="forward"><Joint id="wing2400" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
        </Square>
    </Block>
    <Block floor="4" building="Главный корпус">
        <Square id="junction_stairs2_4" name="Лестничная площадка корпуса 4" to="Лестничная площадка корпуса 4">
            <Side dir="backward"><Joint id="stairs2_4" text="Лестничная площадка корпуса 4" to="Лестничная площадка корпуса 4"/></Side>
            <Side dir="forward"><Joint id="wing4400" text="Лестничная площадка корпуса 4" to="Лестничная площадка корпуса 4"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_landing5" name="Лестничная площадка № 5" to="Лестничная площадка № 5">
            <Side dir="backward"><Joint id="stairs5_5" text="Лестничная площадка № 5" to="Лестничная площадка № 5"/></Side>
            <Side dir="forward"><Joint id="landing5_rooms" text="Лестничная площадка № 5" to="Лестничная площадка № 5"/></Side>
            <Side dir="left"><Joint id="main5" text="Лестничная площадка № 5" to="Лестничная площадка № 5"/></Side>
            <Side dir="right"><Joint id="wing6600" text="Лестничная площадка № 5" to="Лестничная площадка № 5"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_corner5" name="Поворот у большой лестницы" to="Поворот у большой лестницы">
            <Side dir="backward"><Joint id="corner5" text="Поворот у большой лестницы" to="Поворот у большой лестницы"/></Side>
            <Side dir="forward"><Joint id="branch1517" text="Поворот у большой лестницы" to="Поворот у большой лестницы"/></Side>
            <Side dir="left"><Joint id="big_stairs5" text="Поворот у большой лестницы" to="Поворот у большой лестницы"/></Side>
            <Side dir="right"><Joint id="west5" text="Поворот у большой лестницы" to="Поворот у большой лестницы"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_small5" name="Поворот у малой лестницы" to="Поворот у малой лестницы">
            <Side dir="backward"><Joint id="small5" text="Поворот у малой лестницы" to="Поворот у малой лестницы"/></Side>
            <Side dir="forward"><Joint id="branch1501" text="Поворот у малой лестницы" to="Поворот у малой лестницы"/></Side>
            <Side dir="left"><Joint id="wing1625" text="Поворот у малой лестницы" to="Поворот у малой лестницы"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_corner6600" name="Поворот к корпусу 8" to="Поворот к корпусу 8">
            <Side dir="backward"><Joint id="corner6600" text="Поворот к корпусу 8" to="Поворот к корпусу 8"/></Side>
            <Side dir="forward"><Joint id="wing8100" text="Поворот к корпусу 8" to="Поворот к корпусу 8"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_corner8100" name="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8">
            <Side dir="backward"><Joint id="corner8100" text="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8"/></Side>
            <Side dir="forward"><Joint id="toilets8100" text="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8"/></Side>
            <Side dir="left"><Joint id="stairs8_5" text="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_corner8102" name="Поворот к аудиториям 8101 и 8102" to="Поворот к аудиториям 8101 и 8102">
            <Side dir="backward"><Joint id="corner8102" text="Поворот к аудиториям 8101 и 8102" to="Поворот к аудиториям 8101 и 8102"/></Side>
            <Side dir="forward"><Joint id="branch8102" text="Поворот к аудиториям 8101 и 8102" to="Поворот к аудиториям 8101 и 8102"/></Side>
        </Square>
    </Block>
    <Block floor="5" building="Главный корпус">
        <Square id="junction_stairs2k5" name="Лестница корпуса 2" to="Лестница корпуса 2">
            <Side dir="backward"><Joint id="stairs2k_5" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
            <Side dir="forward"><Joint id="wing2500" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_landing6" name="Лестничная площадка № 5" to="Лестничная площадка № 5">
            <Side dir="backward"><Joint id="stairs5_6" text="Лестничная площадка № 5" to="Лестничная площадка № 5"/></Side>
            <Side dir="forward"><Joint id="main6" text="Лестничная площадка № 5" to="Лестничная площадка № 5"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_corner6" name="Поворот к аудиториям 1601 и 1602" to="Поворот к аудиториям 1601 и 1602">
            <Side dir="backward"><Joint id="corner6" text="Поворот к аудиториям 1601 и 1602" to="Поворот к аудиториям 1601 и 1602"/></Side>
            <Side dir="forward"><Joint id="branch1601" text="Поворот к аудиториям 1601 и 1602" to="Поворот к аудиториям 1601 и 1602"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_stairs2k6" name="Лестница корпуса 2" to="Лестница корпуса 2">
            <Side dir="backward"><Joint id="stairs2k_6" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
            <Side dir="forward"><Joint id="wing2604" text="Лестница корпуса 2" to="Лестница корпуса 2"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_corner2604" name="Развилка у аудитории 2604" to="Развилка у аудитории 2604">
            <Side dir="backward"><Joint id="corner2604" text="Развилка у аудитории 2604" to="Развилка у аудитории 2604"/></Side>
            <Side dir="forward"><Joint id="branch2600" text="Развилка у аудитории 2604" to="Развилка у аудитории 2604"/></Side>
            <Side dir="left"><Joint id="branch2601" text="Развилка у аудитории 2604" to="Развилка у аудитории 2604"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_corner2601" name="Поворот у аудитории 2601" to="Поворот у аудитории 2601">
            <Side dir="backward"><Joint id="corner2601" text="Поворот у аудитории 2601" to="Поворот у аудитории 2601"/></Side>
            <Side dir="forward"><Joint id="wing2600" text="Поворот у аудитории 2601" to="Поворот у аудитории 2601"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_corner2611" name="Поворот у аудитории 2611" to="Поворот у аудитории 2611">
            <Side dir="backward"><Joint id="corner2611" text="Поворот у аудитории 2611" to="Поворот у аудитории 2611"/></Side>
            <Side dir="forward"><Joint id="branch2611b" text="Поворот у аудитории 2611" to="Поворот у аудитории 2611"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_corner2611b" name="Поворот у аудитории 2611б" to="Поворот у аудитории 2611б">
            <Side dir="backward"><Joint id="corner2611b" text="Поворот у аудитории 2611б" to="Поворот у аудитории 2611б"/></Side>
            <Side dir="forward"><Joint id="branch2611v" text="Поворот у аудитории 2611б" to="Поворот у аудитории 2611б"/></Side>
        </Square>
    </Block>
    <Block floor="6" building="Главный корпус">
        <Square id="junction_stairs8_6" name="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8">
            <Side dir="backward"><Joint id="stairs8_6" text="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8"/></Side>
            <Side dir="forward"><Joint id="wing8200" text="Лестничная площадка корпуса 8" to="Лестничная площадка корпуса 8"/></Side>
        </Square>
    </Block>
    <Block floor="4.5" building="Главный корпус">
        <Square id="junction_landing45" name="Лестничная площадка № 10" to="Лестничная площадка № 10">
            <Side dir="backward"><Joint id="stairs10_4.5" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
            <Side dir="forward"><Joint id="wing5400" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
        </Square>
    </Block>
    <Block floor="5.5" building="Главный корпус">
        <Square id="junction_landing55" name="Лестничная площадка № 10" to="Лестничная площадка № 10">
            <Side dir="backward"><Joint id="stairs10_5.5" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
            <Side dir="forward"><Joint id="wing5500" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
        </Square>
    </Block>
    <Block floor="5.5" building="Главный корпус">
        <Square id="junction_corner5500" name="Ответвление коридора 5500" to="Ответвление коридора 5500">
            <Side dir="backward"><Joint id="corner5500" text="Ответвление коридора 5500" to="Ответвление коридора 5500"/></Side>
            <Side dir="forward"><Joint id="branch5510" text="Ответвление коридора 5500" to="Ответвление коридора 5500"/></Side>
        </Square>
    </Block>
    <Block floor="6.5" building="Главный корпус">
        <Square id="junction_landing65" name="Лестничная площадка № 10" to="Лестничная площадка № 10">
            <Side dir="backward"><Joint id="stairs10_6.5" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
            <Side dir="forward"><Joint id="wing5600" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
        </Square>
    </Block>
    <Block floor="6.5" building="Главный корпус">
        <Square id="junction_corner5600" name="Развилка коридора 5600" to="Развилка коридора 5600">
            <Side dir="backward"><Joint id="corner5600" text="Развилка коридора 5600" to="Развилка коридора 5600"/></Side>
            <Side dir="forward"><Joint id="branch5612" text="Развилка коридора 5600" to="Развилка коридора 5600"/></Side>
            <Side dir="left"><Joint id="branch5628" text="Развилка коридора 5600" to="Развилка коридора 5600"/></Side>
        </Square>
    </Block>
    <Block floor="7.5" building="Главный корпус">
        <Square id="junction_landing75" name="Лестничная площадка № 10" to="Лестничная площадка № 10">
            <Side dir="backward"><Joint id="stairs10_7.5" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
            <Side dir="forward"><Joint id="wing5700" text="Лестничная площадка № 10" to="Лестничная площадка № 10"/></Side>
        </Square>
    </Block>
    <Block floor="7.5" building="Главный корпус">
        <Square id="junction_corner5700" name="Развилка коридора 5700" to="Развилка коридора 5700">
            <Side dir="backward"><Joint id="corner5700" text="Развилка коридора 5700" to="Развилка коридора 5700"/></Side>
            <Side dir="forward"><Joint id="branch5710" text="Развилка коридора 5700" to="Развилка коридора 5700"/></Side>
            <Side dir="left"><Joint id="branch5711" text="Развилка коридора 5700" to="Развилка коридора 5700"/></Side>
        </Square>
    </Block>
    <Exit id="exit_1" text="Вход 1" to="входа 1" desc="Вход на первом этаже, рядом с турникетом и проходом к гардеробу."/>
    <Exit id="exit_2" text="Вход 2" to="входа 2" desc="Вход на третьем этаже через тамбур и турникет к зимнему саду."/>
</Plan>`;
