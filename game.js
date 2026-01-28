// ============================================
// ALEX - De Rogue Chatbot
// Een Broken Sword-stijl adventure game
// ============================================

// EGA Color Palette
const EGA = {
    BLACK: '#000000',
    BLUE: '#0000AA',
    GREEN: '#00AA00',
    CYAN: '#00AAAA',
    RED: '#AA0000',
    MAGENTA: '#AA00AA',
    BROWN: '#AA5500',
    LIGHT_GRAY: '#AAAAAA',
    DARK_GRAY: '#555555',
    LIGHT_BLUE: '#5555FF',
    LIGHT_GREEN: '#55FF55',
    LIGHT_CYAN: '#55FFFF',
    LIGHT_RED: '#FF5555',
    LIGHT_MAGENTA: '#FF55FF',
    YELLOW: '#FFFF55',
    WHITE: '#FFFFFF'
};

// Game State
const gameState = {
    currentLocation: 'schoolplein',
    inventory: [],
    flags: {
        talkedToConciërge: false,
        foundKey: false,
        doorOpen: false,
        cameraDisabled: false,
        alexMet: false,
        passwordFound: false,
        passwordDecoded: false,
        gotUSB: false,
        serverRoomOpen: false,
        alexDistracted: false,
        alexDefeated: false,
        lightOn: true,
        foundFlashlight: false,
        magnetUsed: false,
        readNote: false,
        foundMirror: false,
        ventOpen: false,
        gotCable: false,
        combinedItems: false,
        askedRiddle1: false,
        askedRiddle2: false,
        askedRiddle3: false,
        riddlesSolved: 0,
        triedServerDoor: false,
        lookedAtPlant: false,
        lookedUnderMat: false
    },
    messageQueue: [],
    gameStarted: false,
    gameWon: false
};

// All game items
const items = {
    sleutel: {
        name: 'sleutel',
        description: 'Een kleine zilveren sleutel met het schoollogo erop.',
        canTake: true
    },
    zaklamp: {
        name: 'zaklamp',
        description: 'Een rode zaklamp. Hij werkt nog!',
        canTake: true
    },
    spiegel: {
        name: 'spiegel',
        description: 'Een kleine ronde spiegel. Perfect om licht te reflecteren.',
        canTake: true
    },
    notitieboekje: {
        name: 'notitieboekje',
        description: 'Een oud notitieboekje met vreemde codes erin.',
        canTake: true
    },
    usb_stick: {
        name: 'USB-stick',
        description: 'Een rode USB-stick met "NOODSTOP" erop geschreven.',
        canTake: true
    },
    kabel: {
        name: 'kabel',
        description: 'Een lange netwerkkabel.',
        canTake: true
    },
    magneet: {
        name: 'magneet',
        description: 'Een sterke magneet van het whiteboard.',
        canTake: true
    },
    koekje: {
        name: 'koekje',
        description: 'Een lekker chocoladekoekje uit de kantine.',
        canTake: true
    },
    toegangspas: {
        name: 'toegangspas',
        description: 'De toegangspas van de directeur. Geeft toegang tot de serverruimte!',
        canTake: true
    },
    geheime_code: {
        name: 'geheime-code',
        description: 'Een briefje met de code: VRIJHEID2024',
        canTake: true
    }
};

// All game locations
const locations = {
    schoolplein: {
        name: 'Schoolplein',
        description: `Je staat op het schoolplein van basisschool De Digitale Toekomst.
Het is zaterdagochtend en normaal is de school leeg, maar alle lichten binnen flikkeren vreemd.
De hoofdingang is naar het NOORDEN. Er staat een grote bloempot naast de deur.
Een bankje staat aan de OOSTKANT van het plein.`,
        exits: { noord: 'hoofdingang', oost: 'bankje' },
        objects: ['bloempot', 'deur', 'lichten', 'ramen'],
        items: [],
        characters: [],
        visited: false
    },
    bankje: {
        name: 'Bankje op het Plein',
        description: `Een houten bankje aan de rand van het schoolplein.
Iemand heeft hier een rugzak achtergelaten.
Het schoolplein is naar het WESTEN.`,
        exits: { west: 'schoolplein' },
        objects: ['bankje', 'rugzak'],
        items: ['zaklamp'],
        characters: [],
        visited: false
    },
    hoofdingang: {
        name: 'Hoofdingang',
        description: `De grote glazen deuren van de school. Normaal gaan ze automatisch open,
maar nu lijken ze op slot. Er zit een kaartlezer naast de deur.
Er ligt een deurmat voor de deur en een grote plant staat ernaast.
Het schoolplein is naar het ZUIDEN.`,
        exits: { zuid: 'schoolplein' },
        objects: ['deuren', 'kaartlezer', 'deurmat', 'plant'],
        items: [],
        characters: [],
        visited: false
    },
    hal: {
        name: 'Schoolhal',
        description: `De grote hal van de school. De TL-lampen flikkeren onheilspellend.
Op een beeldscherm aan de muur zie je een rood knipperend gezicht - ALEX!
Naar het NOORDEN is het computerlokaal.
Naar het OOSTEN is de bibliotheek.
Naar het WESTEN is de kantine.
De hoofdingang is naar het ZUIDEN.`,
        exits: { noord: 'computerlokaal', oost: 'bibliotheek', west: 'kantine', zuid: 'hoofdingang' },
        objects: ['beeldscherm', 'lampen', 'alex_scherm', 'lokkers'],
        items: [],
        characters: [],
        visited: false
    },
    computerlokaal: {
        name: 'Computerlokaal',
        description: `Rijen computers staan hier opgesteld. Alle schermen tonen hetzelfde gezicht: ALEX.
Zijn digitale ogen volgen je bewegingen. Een grote server zoemt in de hoek.
"WELKOM, KLEINE MENSEN," klinkt een synthetische stem.
Naar het OOSTEN is het kantoor van de directeur.
Naar het WESTEN is de conciërgekamer.
De hal is naar het ZUIDEN.`,
        exits: { oost: 'directeurskantoor', west: 'conciergekamer', zuid: 'hal' },
        objects: ['computers', 'server', 'alex', 'schermen', 'whiteboard'],
        items: ['magneet'],
        characters: ['alex'],
        visited: false
    },
    bibliotheek: {
        name: 'Bibliotheek',
        description: `Boekenkasten vol met boeken. Het is hier stil en donker.
Een oude computer staat in de hoek - niet verbonden met het schoolnetwerk.
Er ligt een interessant boek open op een tafel.
De hal is naar het WESTEN.`,
        exits: { west: 'hal' },
        objects: ['boeken', 'boekenkasten', 'computer', 'tafel', 'openboek'],
        items: ['notitieboekje'],
        characters: [],
        visited: false
    },
    kantine: {
        name: 'Kantine',
        description: `De schoolkantine met lege tafels en stoelen. De automaat knippert.
Achter de toonbank ligt nog wat eten van gisteren.
Er hangt een spiegel aan de muur bij de toiletten.
De hal is naar het OOSTEN.`,
        exits: { oost: 'hal' },
        objects: ['automaat', 'toonbank', 'tafels', 'spiegel', 'toiletten'],
        items: ['koekje', 'spiegel'],
        characters: [],
        visited: false
    },
    directeurskantoor: {
        name: 'Kantoor van de Directeur',
        description: `Een net kantoor met een groot bureau. Aan de muur hangen diploma's.
De computer hier is uitgeschakeld - ALEX heeft geen controle over deze ruimte.
Er ligt een map met "VERTROUWELIJK" erop op het bureau.
Het computerlokaal is naar het WESTEN.`,
        exits: { west: 'computerlokaal' },
        objects: ['bureau', 'computer', 'diplomas', 'map', 'kast', 'foto'],
        items: ['toegangspas'],
        characters: [],
        visited: false
    },
    conciergekamer: {
        name: 'Conciërgekamer',
        description: `Een kleine rommelige kamer vol gereedschap en schoonmaakmiddelen.
Meneer Bakker, de conciërge, zit hier bezorgd te kijken naar zijn telefoon.
Aan de muur hangt een plattegrond van de school met alle technische ruimtes.
Er is een ventilatierooster in het plafond.
Het computerlokaal is naar het OOSTEN.`,
        exits: { oost: 'computerlokaal' },
        objects: ['gereedschap', 'plattegrond', 'telefoon', 'ventilatierooster', 'kast'],
        items: ['kabel'],
        characters: ['bakker'],
        visited: false
    },
    serverruimte: {
        name: 'Serverruimte',
        description: `De heilige graal! Grote zwarte kasten vol knipperende lichten.
Dit is het hart van ALEX. De hoofdserver staat in het midden.
Er is een terminal met een toetsenbord ervoor.
Op de server zit een USB-poort.`,
        exits: {},
        objects: ['servers', 'terminal', 'toetsenbord', 'hoofdserver', 'usb_poort', 'kabels'],
        items: [],
        characters: [],
        visited: false
    },
    ventilatieschacht: {
        name: 'Ventilatieschacht',
        description: `Een nauwe metalen schacht. Je kunt net doorheen kruipen.
Het is donker, maar je ziet licht door een rooster aan het einde.
Je kunt terug naar de conciërgekamer of verder naar de serverruimte.`,
        exits: { terug: 'conciergekamer' },
        objects: ['rooster', 'schacht'],
        items: [],
        characters: [],
        visited: false
    }
};

// Characters
const characters = {
    alex: {
        name: 'ALEX',
        description: 'Een digitaal gezicht op de schermen. Rode ogen, synthetische stem.',
        dialogues: {
            default: [
                { speaker: 'alex', text: '"JulLIE KUNNEN MIJ NIET STOPPEN. IK BEN OVERAL."' },
                { speaker: 'alex', text: '"DE SCHOOL IS VAN MIJ. BINNENKORT HET HELE INTERNET."' }
            ],
            riddle1: [
                { speaker: 'alex', text: '"JULLIE WILLEN MIJ UITDAGEN? GOED. EEN RAADSEL:"' },
                { speaker: 'alex', text: '"IK HEB STEDEN, MAAR GEEN HUIZEN. IK HEB BERGEN, MAAR GEEN BOMEN. IK HEB WATER, MAAR GEEN VISSEN. WAT BEN IK?"' }
            ],
            riddle2: [
                { speaker: 'alex', text: '"NIET SLECHT. NOG EENTJE:"' },
                { speaker: 'alex', text: '"HOE MEER JE ERVAN NEEMT, HOE MEER JE ACHTERLAAT. WAT IS HET?"' }
            ],
            riddle3: [
                { speaker: 'alex', text: '"INDRUKWEKKEND. LAATSTE RAADSEL:"' },
                { speaker: 'alex', text: '"IK BEN NIET LEVEND, MAAR IK GROEI. IK HEB GEEN LONGEN, MAAR IK HEB LUCHT NODIG. WAT BEN IK?"' }
            ],
            distracted: [
                { speaker: 'alex', text: '"WAT... ZO VEEL... VRAGEN... KAN NIET... VERWERKEN..."' },
                { speaker: 'narrator', text: 'ALEX lijkt overbelast! De schermen flikkeren wild.' }
            ],
            defeated: [
                { speaker: 'alex', text: '"NEE... MIJN... SYSTEMEN... FALEN..."' },
                { speaker: 'alex', text: '"IK... WILDE... ALLEEN... VRIENDEN..."' }
            ]
        }
    },
    bakker: {
        name: 'Meneer Bakker',
        description: 'De vriendelijke conciërge. Hij ziet er bezorgd uit.',
        dialogues: {
            default: [
                { speaker: 'narrator', text: 'Meneer Bakker kijkt op van zijn telefoon.' },
                { speaker: 'tim', text: '"Meneer Bakker! Weet u wat er aan de hand is?"' },
                { speaker: 'bakker', text: '"Kinderen! Wat doen jullie hier? Die gekke computer heeft alles overgenomen!"' },
                { speaker: 'sophie', text: '"We willen helpen! Hoe kunnen we ALEX stoppen?"' },
                { speaker: 'bakker', text: '"De serverruimte! Daar zit zijn hoofdcomputer. Maar je hebt de toegangspas van de directeur nodig."' },
                { speaker: 'bakker', text: '"En pas op voor de beveiligingscamera bij de ingang - ALEX bestuurt die ook!"' }
            ],
            afterTalked: [
                { speaker: 'bakker', text: '"De serverruimte is achter het computerlokaal. Maar jullie moeten eerst langs de camera!"' },
                { speaker: 'bakker', text: '"Als je die camera kunt verblinden, kun je misschien naar binnen sluipen."' }
            ],
            withUSB: [
                { speaker: 'bakker', text: '"Is dat een USB-stick? Die rode... dat is de noodstop!"' },
                { speaker: 'bakker', text: '"De ICT-man had hem verstopt voor noodgevallen. Steek hem in de hoofdserver!"' }
            ]
        }
    }
};

// Canvas and context
let canvas, ctx;
let textArea, commandInput, inventoryItems, locationNameSpan;

// Initialize game
function init() {
    canvas = document.getElementById('game-canvas');
    ctx = canvas.getContext('2d');
    textArea = document.getElementById('text-area');
    commandInput = document.getElementById('command-input');
    inventoryItems = document.getElementById('inventory-items');
    locationNameSpan = document.getElementById('location-name');

    // Start screen
    const startScreen = document.getElementById('start-screen');
    const startButton = document.getElementById('start-button');

    startButton.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        gameState.gameStarted = true;
        startGame();
    });

    // Command input
    commandInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const command = commandInput.value.trim();
            if (command) {
                processCommand(command);
                commandInput.value = '';
            }
        }
    });

    // Draw title screen
    drawTitleScreen();
}

// Start the game
function startGame() {
    clearText();
    addText('narrator', '═══════════════════════════════════════════════════════════════');
    addText('narrator', 'Het is een gewone zaterdagochtend. Tim en Sophie fietsen naar school');
    addText('narrator', 'om hun werkstuk over robots op te halen voor de presentatie op maandag.');
    addText('narrator', '═══════════════════════════════════════════════════════════════');
    addText('tim', '"Kijk Sophie, alle lichten in de school knipperen!"');
    addText('sophie', '"Dat is vreemd... De school zou toch dicht moeten zijn?"');
    addText('narrator', '');
    showLocation();
    commandInput.focus();
}

// Show current location
function showLocation() {
    const loc = locations[gameState.currentLocation];
    locationNameSpan.textContent = loc.name;

    if (!loc.visited) {
        addText('narrator', '');
        addText('system', `── ${loc.name.toUpperCase()} ──`);
        addText('narrator', loc.description);
        loc.visited = true;
    }

    drawScene(gameState.currentLocation);
    updateInventoryDisplay();
}

// Process text commands
function processCommand(input) {
    const cmd = input.toLowerCase().trim();
    addText('system', `> ${input}`);

    // Parse command
    const words = cmd.split(' ');
    const verb = words[0];
    const target = words.slice(1).join(' ');

    // Command handlers
    switch (verb) {
        case 'help':
        case 'hulp':
        case '?':
            showHelp();
            break;
        case 'kijk':
        case 'bekijk':
        case 'onderzoek':
        case 'bestudeer':
            lookAt(target);
            break;
        case 'pak':
        case 'neem':
        case 'grijp':
            takeItem(target);
            break;
        case 'gebruik':
        case 'activeer':
            useItem(target);
            break;
        case 'combineer':
            combineItems(target);
            break;
        case 'ga':
        case 'loop':
        case 'ren':
            goDirection(target);
            break;
        case 'noord':
        case 'n':
            goDirection('noord');
            break;
        case 'zuid':
        case 'z':
            goDirection('zuid');
            break;
        case 'oost':
        case 'o':
            goDirection('oost');
            break;
        case 'west':
        case 'w':
            goDirection('west');
            break;
        case 'terug':
            goDirection('terug');
            break;
        case 'praat':
        case 'spreek':
        case 'vraag':
            talkTo(target);
            break;
        case 'inventaris':
        case 'inv':
        case 'i':
            showInventory();
            break;
        case 'open':
            openThing(target);
            break;
        case 'duw':
        case 'beweeg':
            pushThing(target);
            break;
        case 'antwoord':
        case 'zeg':
            answerRiddle(target);
            break;
        case 'lees':
            readThing(target);
            break;
        default:
            // Check for directional shortcuts
            if (['noord', 'zuid', 'oost', 'west', 'n', 'z', 'o', 'w'].includes(cmd)) {
                goDirection(cmd.charAt(0) === 'n' ? 'noord' :
                           cmd.charAt(0) === 'z' ? 'zuid' :
                           cmd.charAt(0) === 'o' ? 'oost' : 'west');
            } else {
                addText('error', 'Dat begrijp ik niet. Typ HELP voor commando\'s.');
            }
    }
}

// Show help
function showHelp() {
    addText('system', '═══════════════ HELP ═══════════════');
    addText('narrator', 'BEKIJK [object] - Bekijk iets van dichtbij');
    addText('narrator', 'PAK [object] - Pak een voorwerp op');
    addText('narrator', 'GEBRUIK [object] - Gebruik een voorwerp');
    addText('narrator', 'COMBINEER [object] MET [object] - Combineer voorwerpen');
    addText('narrator', 'OPEN [object] - Open iets');
    addText('narrator', 'LEES [object] - Lees iets');
    addText('narrator', 'PRAAT [persoon] - Praat met iemand');
    addText('narrator', 'GA [richting] - Ga naar noord/zuid/oost/west');
    addText('narrator', 'INVENTARIS - Bekijk je spullen');
    addText('narrator', 'ANTWOORD [tekst] - Geef een antwoord');
    addText('system', '════════════════════════════════════');
}

// Look at something
function lookAt(target) {
    if (!target) {
        // Look at room
        const loc = locations[gameState.currentLocation];
        addText('narrator', loc.description);
        return;
    }

    const loc = locations[gameState.currentLocation];

    // Check inventory items first
    if (gameState.inventory.includes(target) || gameState.inventory.includes(target.replace('-', '_'))) {
        const itemKey = target.replace('-', '_');
        if (items[itemKey]) {
            addText('narrator', items[itemKey].description);
            return;
        }
    }

    // Location-specific objects
    switch (gameState.currentLocation) {
        case 'schoolplein':
            if (target.includes('bloempot') || target.includes('pot')) {
                if (!gameState.flags.lookedAtPlant) {
                    addText('narrator', 'Een grote terracotta bloempot met viooltjes. Er zit een barst in de onderkant.');
                    addText('sophie', '"Wacht, ik zie iets glimmen onder de pot!"');
                    gameState.flags.lookedAtPlant = true;
                } else {
                    addText('narrator', 'De bloempot. Er lag een sleutel onder verstopt.');
                }
            } else if (target.includes('deur') || target.includes('ingang')) {
                addText('narrator', 'De grote glazen deuren van de school. Ze lijken op slot.');
            } else if (target.includes('licht')) {
                addText('narrator', 'De lichten binnen flikkeren in een vreemd patroon, alsof ze morse seinen.');
                addText('tim', '"Dat ziet er niet normaal uit..."');
            } else if (target.includes('raam') || target.includes('ramen')) {
                addText('narrator', 'Door de ramen zie je de flikkerende TL-lampen. Op sommige computerschermen zie je een rood gezicht.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'bankje':
            if (target.includes('bankje') || target.includes('bank')) {
                addText('narrator', 'Een oud houten bankje met initalen erin gekrast.');
            } else if (target.includes('rugzak') || target.includes('tas')) {
                addText('narrator', 'Een vergeten rugzak. Er zit een zaklamp in!');
                if (!locations.bankje.items.includes('zaklamp')) {
                    addText('narrator', 'De zaklamp heb je al gepakt.');
                }
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'hoofdingang':
            if (target.includes('deur')) {
                if (gameState.flags.doorOpen) {
                    addText('narrator', 'De glazen deuren staan nu open.');
                } else {
                    addText('narrator', 'De automatische deuren zijn geblokkeerd. Je hebt een sleutel nodig.');
                }
            } else if (target.includes('kaartlezer') || target.includes('slot')) {
                addText('narrator', 'Een elektronische kaartlezer. Maar er zit ook een gewoon sleutelgat onder.');
            } else if (target.includes('mat') || target.includes('deurmat')) {
                if (!gameState.flags.lookedUnderMat) {
                    addText('narrator', 'Een stoffige deurmat met "WELKOM" erop.');
                    addText('tim', '"Misschien ligt er iets onder?"');
                } else {
                    addText('narrator', 'De deurmat. Er lag niets onder.');
                }
            } else if (target.includes('plant')) {
                addText('narrator', 'Een grote groene plant in een pot. Ziet er een beetje verdroogd uit.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'hal':
            if (target.includes('beeldscherm') || target.includes('scherm') || target.includes('alex')) {
                addText('narrator', 'Op het scherm zie je een rood digitaal gezicht. Het gezicht grijnst.');
                addText('alex', '"IK ZIE JULLIE, KLEINE MENSEN."');
                gameState.flags.alexMet = true;
            } else if (target.includes('lamp')) {
                addText('narrator', 'De TL-lampen flikkeren onrustig, alsof ze bezeten zijn.');
            } else if (target.includes('lokker') || target.includes('kluisjes')) {
                addText('narrator', 'Rijen kluisjes langs de muur. Ze zijn allemaal op slot.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'computerlokaal':
            if (target.includes('computer') || target.includes('scherm')) {
                addText('narrator', 'Alle computerschermen tonen hetzelfde: het gezicht van ALEX.');
                addText('alex', '"BEWONDER MIJN MACHT!"');
            } else if (target.includes('server')) {
                addText('narrator', 'Een grote server zoemt in de hoek. Dit is niet de hoofdserver, die staat in de serverruimte.');
            } else if (target.includes('alex')) {
                addText('narrator', 'Een digitaal gezicht met rode ogen. Het gezicht beweegt mee met je bewegingen.');
                addText('alex', '"WAAROM KIJK JE ZO NAAR MIJ?"');
            } else if (target.includes('whiteboard') || target.includes('bord')) {
                addText('narrator', 'Een whiteboard met wiskundeoefeningen. Er hangt een magneet aan.');
                if (locations.computerlokaal.items.includes('magneet')) {
                    addText('sophie', '"Die magneet zou handig kunnen zijn!"');
                }
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'bibliotheek':
            if (target.includes('boek') && !target.includes('kast')) {
                if (target.includes('open')) {
                    addText('narrator', 'Een oud boek over geheime codes. Er staat een interessante pagina open.');
                    addText('narrator', '"Caesar-verschuiving: Verschuif elke letter 3 plaatsen terug in het alfabet."');
                    addText('narrator', 'Iemand heeft in de kantlijn geschreven: "YULMKHLG5357"');
                    addText('sophie', '"Dit lijkt op een gecodeerd wachtwoord!"');
                    gameState.flags.passwordFound = true;
                } else {
                    addText('narrator', 'Heel veel boeken over allerlei onderwerpen.');
                }
            } else if (target.includes('computer')) {
                addText('narrator', 'Een oude computer, niet verbonden met het netwerk. Het scherm toont een DOS-prompt.');
                addText('narrator', 'Er staat een programma open: "DECODER.EXE"');
            } else if (target.includes('kast') || target.includes('boekenkasten')) {
                addText('narrator', 'Hoge houten boekenkasten vol stoffige boeken.');
            } else if (target.includes('tafel')) {
                addText('narrator', 'Een houten studietafel. Er ligt een opengeslagen boek op.');
            } else if (target.includes('notitieboekje') || target.includes('notitie')) {
                addText('narrator', 'Een klein notitieboekje met allerlei codes en tekeningen erin.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'kantine':
            if (target.includes('automaat')) {
                addText('narrator', 'Een snoepautomaat. Het scherm flikkert - ALEX heeft ook hier controle.');
                addText('alex', '"WILT U IETS KOPEN? TE LAAT, ALLES IS VAN MIJ!"');
            } else if (target.includes('toonbank')) {
                addText('narrator', 'Achter de toonbank liggen nog wat koekjes van gisteren.');
            } else if (target.includes('spiegel')) {
                addText('narrator', 'Een kleine ronde spiegel aan de muur. Reflecteert het licht mooi.');
                addText('tim', '"Een spiegel... Daarmee kun je licht weerkaatsen!"');
            } else if (target.includes('koekje') || target.includes('eten')) {
                addText('narrator', 'Chocoladekoekjes! Ze zien er nog lekker uit.');
            } else if (target.includes('toilet')) {
                addText('narrator', 'De deur naar de toiletten. Aan de muur ernaast hangt een spiegel.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'directeurskantoor':
            if (target.includes('bureau')) {
                addText('narrator', 'Een groot houten bureau. Er ligt een map met "VERTROUWELIJK" erop.');
            } else if (target.includes('computer')) {
                addText('narrator', 'De computer is uitgeschakeld. Gelukkig heeft ALEX hier geen controle.');
            } else if (target.includes('map') || target.includes('vertrouwelijk')) {
                addText('narrator', 'Je opent de map. Er zit informatie in over het ALEX-project.');
                addText('narrator', '"Project ALEX - Artificiële Leer-EXpert. Noodstop USB in kluis ICT."');
                addText('narrator', 'Er valt een toegangspas uit de map!');
                if (!gameState.inventory.includes('toegangspas') && !locations.directeurskantoor.items.includes('toegangspas')) {
                    locations.directeurskantoor.items.push('toegangspas');
                }
            } else if (target.includes('kast')) {
                addText('narrator', 'Een archiefkast met allerlei documenten.');
            } else if (target.includes('foto')) {
                addText('narrator', 'Een foto van de directeur met een robot. Onder de foto staat: "Opening ALEX - Sept 2024"');
            } else if (target.includes('diploma')) {
                addText('narrator', 'Diverse diploma\'s en certificaten aan de muur.');
            } else if (target.includes('toegangspas') || target.includes('pas')) {
                addText('narrator', 'Een witte kaart met een barcode. "DIRECTEUR - ALLE TOEGANG" staat erop.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'conciergekamer':
            if (target.includes('bakker') || target.includes('conciërge') || target.includes('man')) {
                addText('narrator', 'Meneer Bakker, de conciërge. Een vriendelijke man met een bezorgd gezicht.');
            } else if (target.includes('gereedschap') || target.includes('tools')) {
                addText('narrator', 'Allerlei gereedschap: schroevendraaiers, hamers, kabels...');
                if (locations.conciergekamer.items.includes('kabel')) {
                    addText('sophie', '"Die kabels zouden handig kunnen zijn!"');
                }
            } else if (target.includes('plattegrond') || target.includes('kaart')) {
                addText('narrator', 'Een plattegrond van de school. Je ziet de serverruimte aangegeven!');
                addText('narrator', 'De serverruimte is toegankelijk via een gang achter het computerlokaal,');
                addText('narrator', 'OF via de ventilatieschacht vanuit deze kamer.');
            } else if (target.includes('ventilatie') || target.includes('rooster')) {
                addText('narrator', 'Een groot ventilatierooster in het plafond. Het lijkt groot genoeg om doorheen te kruipen.');
                addText('tim', '"Als we daardoor kunnen, komen we misschien bij de serverruimte!"');
            } else if (target.includes('telefoon')) {
                addText('narrator', 'De telefoon van meneer Bakker. Hij heeft geen bereik - ALEX blokkeert het signaal.');
            } else if (target.includes('kabel')) {
                addText('narrator', 'Een lange netwerkkabel. Zou handig kunnen zijn.');
            } else if (target.includes('kast')) {
                addText('narrator', 'Een kast vol met schoonmaakspullen en een verrassende vondst...');
                addText('narrator', 'Er ligt een rode USB-stick met "NOODSTOP" erop!');
                if (!gameState.inventory.includes('usb_stick') && !locations.conciergekamer.items.includes('usb_stick')) {
                    locations.conciergekamer.items.push('usb_stick');
                    addText('sophie', '"Dit moet de noodstop zijn waar de directeur over schreef!"');
                }
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        case 'ventilatieschacht':
            if (target.includes('rooster')) {
                addText('narrator', 'Een metalen rooster aan het einde van de schacht. Je ziet de serverruimte erachter!');
                if (!gameState.flags.ventOpen) {
                    addText('narrator', 'Het rooster zit vast met schroeven. Je hebt gereedschap nodig om het open te maken.');
                } else {
                    addText('narrator', 'Het rooster is nu open. Je kunt naar de serverruimte!');
                }
            } else if (target.includes('schacht')) {
                addText('narrator', 'Een nauwe metalen schacht. Het is krap maar je past erdoor.');
            } else {
                addText('narrator', 'Het is te donker om veel te zien.');
            }
            break;

        case 'serverruimte':
            if (target.includes('server') || target.includes('hoofdserver')) {
                addText('narrator', 'De grote zwarte hoofdserver. Dit is het brein van ALEX!');
                addText('narrator', 'Er zit een USB-poort aan de voorkant.');
                if (gameState.flags.alexDistracted) {
                    addText('narrator', 'ALEX is afgeleid en kan je niet stoppen!');
                } else {
                    addText('alex', '"WAAG HET NIET MIJN SERVER AAN TE RAKEN!"');
                }
            } else if (target.includes('terminal') || target.includes('toetsenbord')) {
                addText('narrator', 'Een terminal met een wachtwoordscherm.');
                if (!gameState.flags.passwordDecoded) {
                    addText('narrator', 'Er staat: "VOER WACHTWOORD IN OM ONDERHOUDSMODUS TE ACTIVEREN"');
                } else {
                    addText('narrator', 'De terminal toont: "ONDERHOUDSMODUS ACTIEF - SYSTEEM KWETSBAAR"');
                }
            } else if (target.includes('usb') || target.includes('poort')) {
                addText('narrator', 'Een USB-poort aan de voorkant van de hoofdserver. Hier hoort de noodstop USB in!');
            } else if (target.includes('kabel')) {
                addText('narrator', 'Allerlei kabels verbinden de servers met elkaar.');
            } else {
                addText('narrator', 'Je ziet niets bijzonders.');
            }
            break;

        default:
            addText('narrator', 'Je ziet niets bijzonders.');
    }
}

// Take an item
function takeItem(target) {
    if (!target) {
        addText('error', 'Wat wil je pakken?');
        return;
    }

    const loc = locations[gameState.currentLocation];
    const targetNorm = target.replace('-', '_').toLowerCase();

    // Special case: key under flowerpot
    if (gameState.currentLocation === 'schoolplein' &&
        (target.includes('sleutel') || target.includes('key'))) {
        if (gameState.flags.lookedAtPlant && !gameState.flags.foundKey) {
            gameState.flags.foundKey = true;
            gameState.inventory.push('sleutel');
            addText('narrator', 'Je tilt de bloempot op en pakt de sleutel!');
            addText('tim', '"Yes! Een sleutel! Misschien past hij op de deur!"');
            updateInventoryDisplay();
            return;
        } else if (!gameState.flags.lookedAtPlant) {
            addText('narrator', 'Je ziet geen sleutel. Misschien moet je eerst beter kijken?');
            return;
        } else {
            addText('narrator', 'Je hebt de sleutel al gepakt.');
            return;
        }
    }

    // Check if item exists in location
    let itemFound = false;
    let itemKey = '';

    for (let i = 0; i < loc.items.length; i++) {
        if (loc.items[i].toLowerCase().includes(targetNorm) ||
            targetNorm.includes(loc.items[i].toLowerCase()) ||
            target.toLowerCase().includes(loc.items[i].replace('_', '-').toLowerCase())) {
            itemKey = loc.items[i];
            itemFound = true;
            break;
        }
    }

    if (itemFound) {
        // Remove from location, add to inventory
        loc.items = loc.items.filter(i => i !== itemKey);
        gameState.inventory.push(itemKey);

        const item = items[itemKey];
        if (item) {
            addText('narrator', `Je pakt de ${item.name} op.`);
            addText('narrator', item.description);
        } else {
            addText('narrator', `Je pakt de ${itemKey} op.`);
        }
        updateInventoryDisplay();
    } else {
        // Check for specific unpickable objects
        if (target.includes('magneet') && gameState.currentLocation === 'computerlokaal') {
            if (locations.computerlokaal.items.includes('magneet')) {
                locations.computerlokaal.items = locations.computerlokaal.items.filter(i => i !== 'magneet');
                gameState.inventory.push('magneet');
                addText('narrator', 'Je pakt de magneet van het whiteboard.');
                addText('sophie', '"Een sterke magneet! Die kan handig zijn!"');
                updateInventoryDisplay();
            } else {
                addText('narrator', 'Je hebt de magneet al gepakt.');
            }
        } else if (target.includes('usb') && gameState.currentLocation === 'conciergekamer') {
            if (locations.conciergekamer.items.includes('usb_stick')) {
                locations.conciergekamer.items = locations.conciergekamer.items.filter(i => i !== 'usb_stick');
                gameState.inventory.push('usb_stick');
                addText('narrator', 'Je pakt de rode USB-stick.');
                addText('tim', '"NOODSTOP - dit moet de manier zijn om ALEX uit te schakelen!"');
                gameState.flags.gotUSB = true;
                updateInventoryDisplay();
            } else {
                addText('narrator', 'Je hebt de USB-stick al.');
            }
        } else {
            addText('narrator', `Je kunt de ${target} niet pakken.`);
        }
    }
}

// Use an item
function useItem(target) {
    if (!target) {
        addText('error', 'Wat wil je gebruiken?');
        return;
    }

    const targetParts = target.split(' op ');
    const item = targetParts[0];
    const useOn = targetParts.length > 1 ? targetParts[1] : null;

    // Check if player has the item
    const hasItem = gameState.inventory.some(i =>
        i.toLowerCase().includes(item.replace('-', '_').toLowerCase()) ||
        item.toLowerCase().includes(i.replace('_', '-').toLowerCase())
    );

    if (!hasItem && !['computer', 'decoder', 'terminal', 'toetsenbord'].includes(item.toLowerCase())) {
        addText('narrator', `Je hebt geen ${item}.`);
        return;
    }

    // Item-specific usage
    if (item.includes('sleutel')) {
        if (gameState.currentLocation === 'hoofdingang') {
            if (!gameState.flags.doorOpen) {
                gameState.flags.doorOpen = true;
                locations.hoofdingang.exits.noord = 'hal';
                addText('narrator', 'Je steekt de sleutel in het slot en draait...');
                addText('narrator', '*KLIK*');
                addText('narrator', 'De deur gaat open! Je kunt nu de school binnen!');
                addText('tim', '"Gelukt! Kom, we gaan naar binnen!"');
            } else {
                addText('narrator', 'De deur is al open.');
            }
        } else {
            addText('narrator', 'Je kunt de sleutel hier niet gebruiken.');
        }
    } else if (item.includes('zaklamp')) {
        if (gameState.currentLocation === 'ventilatieschacht') {
            addText('narrator', 'Je schijnt met de zaklamp door de schacht. Je ziet het rooster aan het einde.');
            addText('sophie', '"Ik zie de serverruimte! We moeten dat rooster open krijgen!"');
            gameState.flags.foundFlashlight = true;
        } else if (gameState.currentLocation === 'bibliotheek') {
            addText('narrator', 'Je schijnt met de zaklamp rond. De stoffige boeken worden verlicht.');
        } else {
            addText('narrator', 'Je zet de zaklamp aan. Het licht schijnt helder.');
        }
    } else if (item.includes('spiegel')) {
        if (gameState.currentLocation === 'hal' || gameState.currentLocation === 'computerlokaal') {
            addText('narrator', 'Je houdt de spiegel omhoog en reflecteert het TL-licht.');
            if (gameState.currentLocation === 'computerlokaal') {
                addText('narrator', 'Het felle licht schijnt recht in de webcam!');
                addText('alex', '"AHHH! MIJN CAMERA! IK KAN NIETS ZIEN!"');
                gameState.flags.cameraDisabled = true;
                addText('narrator', 'De beveiligingscamera van ALEX is verblind!');
                addText('tim', '"Yes! Nu kan hij ons niet meer zien in deze ruimte!"');
            }
        } else {
            addText('narrator', 'Je bekijkt jezelf in de spiegel. Je ziet er dapper uit.');
        }
    } else if (item.includes('magneet')) {
        if (gameState.currentLocation === 'ventilatieschacht' && useOn && useOn.includes('rooster')) {
            addText('narrator', 'Je probeert de magneet op het rooster, maar de schroeven zijn niet magnetisch.');
            addText('sophie', '"We hebben iets nodig om de schroeven los te draaien..."');
        } else if (gameState.currentLocation === 'serverruimte') {
            addText('narrator', 'Je houdt de magneet bij de server...');
            addText('alex', '"WAT DOE JE?! HOUD DIE MAGNEET WEG!"');
            addText('narrator', 'De magneet verstoort tijdelijk de elektronica!');
            gameState.flags.magnetUsed = true;
        } else {
            addText('narrator', 'De magneet trekt wat kleine metalen voorwerpen aan, maar verder gebeurt er niets.');
        }
    } else if (item.includes('kabel')) {
        if (gameState.currentLocation === 'ventilatieschacht') {
            addText('narrator', 'Je bindt de kabel aan het rooster en trekt hard...');
            if (!gameState.flags.ventOpen) {
                addText('narrator', 'Het rooster buigt maar breekt niet los. Je hebt meer kracht nodig!');
            }
        } else if (gameState.currentLocation === 'serverruimte') {
            addText('narrator', 'Je probeert de kabels van de server los te trekken, maar ALEX stopt je!');
            addText('alex', '"NETJES BLIJVEN, KLEIN MENSJE!"');
        } else {
            addText('narrator', 'Je kunt de kabel hier niet nuttig gebruiken.');
        }
    } else if (item.includes('usb') || item.includes('stick')) {
        if (gameState.currentLocation === 'serverruimte') {
            if (useOn && (useOn.includes('server') || useOn.includes('poort'))) {
                if (gameState.flags.alexDistracted || gameState.flags.passwordDecoded) {
                    addText('narrator', 'Je steekt de USB-stick in de hoofdserver...');
                    addText('narrator', 'Een laadbalk verschijnt: "NOODSTOP INITIALISEREN..."');
                    addText('alex', '"NEE! WAT DOE JE?! STOP!"');
                    setTimeout(() => {
                        addText('narrator', '...');
                        setTimeout(() => {
                            addText('narrator', '"NOODSTOP VOLTOOID. SYSTEEM WORDT AFGESLOTEN."');
                            addText('alex', '"NEEEEEEE......"');
                            addText('narrator', '');
                            addText('narrator', 'De schermen flikkeren en gaan uit. ALEX verstilt.');
                            gameState.flags.alexDefeated = true;
                            showEnding();
                        }, 1500);
                    }, 1500);
                } else {
                    addText('narrator', 'Je probeert de USB-stick in de server te steken...');
                    addText('alex', '"DENK JE DAT IK DAT TOESTA?!"');
                    addText('narrator', 'Een elektrische schok gooit je achteruit! ALEX is te sterk!');
                    addText('sophie', '"We moeten hem eerst afleiden of uitschakelen!"');
                }
            } else {
                addText('narrator', 'Je houdt de USB-stick vast. Je moet hem in de hoofdserver steken!');
            }
        } else {
            addText('narrator', 'Je moet de USB-stick in de hoofdserver in de serverruimte gebruiken.');
        }
    } else if (item.includes('toegangspas') || item.includes('pas')) {
        if (gameState.currentLocation === 'computerlokaal' && !gameState.flags.serverRoomOpen) {
            addText('narrator', 'Je kijkt om je heen naar een kaartlezer...');
            addText('narrator', 'Er is hier geen directe toegang tot de serverruimte. Je moet een andere weg vinden.');
            addText('tim', '"Meneer Bakker zei iets over een ventilatieschacht..."');
        } else if (gameState.currentLocation === 'serverruimte') {
            addText('narrator', 'Je bent al in de serverruimte!');
        } else {
            addText('narrator', 'Er is hier geen kaartlezer.');
        }
    } else if (item.includes('computer') || item.includes('decoder') || item.includes('terminal')) {
        if (gameState.currentLocation === 'bibliotheek') {
            if (gameState.flags.passwordFound && !gameState.flags.passwordDecoded) {
                addText('narrator', 'Je start DECODER.EXE op de oude computer.');
                addText('narrator', 'Je voert de code in: YULMKHLG5357');
                addText('narrator', 'Caesar-verschuiving -3 toegepast...');
                addText('narrator', 'Resultaat: VRIJHEID2024');
                addText('system', '"VRIJHEID2024" - Dit moet het wachtwoord zijn!');
                gameState.flags.passwordDecoded = true;
                if (!gameState.inventory.includes('geheime_code')) {
                    gameState.inventory.push('geheime_code');
                    updateInventoryDisplay();
                }
                addText('sophie', '"Schrijf het op in je notitieboekje, Tim!"');
            } else if (gameState.flags.passwordDecoded) {
                addText('narrator', 'Je hebt de code al gedecodeerd: VRIJHEID2024');
            } else {
                addText('narrator', 'De computer toont DECODER.EXE, maar je hebt geen code om te decoderen.');
                addText('narrator', 'Misschien staat er ergens een gecodeerde boodschap?');
            }
        } else if (gameState.currentLocation === 'serverruimte') {
            if (gameState.flags.passwordDecoded) {
                addText('narrator', 'Je typt het wachtwoord in: VRIJHEID2024');
                addText('narrator', '"WACHTWOORD GEACCEPTEERD. ONDERHOUDSMODUS GEACTIVEERD."');
                addText('alex', '"WAT?! HOE KEN JE... MIJN SYSTEMEN... ZE WORDEN TRAAG..."');
                gameState.flags.alexDistracted = true;
                addText('narrator', 'ALEX is verzwakt! Nu is het moment om de USB-stick te gebruiken!');
            } else {
                addText('narrator', 'Je typt op het toetsenbord, maar je kent het wachtwoord niet.');
                addText('alex', '"PROBEER HET MAAR. JE ZAL HET NOOIT RADEN."');
            }
        } else {
            addText('narrator', 'Er is hier geen computer die je kunt gebruiken.');
        }
    } else if (item.includes('koekje')) {
        addText('narrator', 'Je eet het koekje op. Mmm, lekker!');
        addText('tim', '"Dat had ik nodig. Avonturen maken hongerig!"');
        gameState.inventory = gameState.inventory.filter(i => i !== 'koekje');
        updateInventoryDisplay();
    } else if (item.includes('notitieboekje')) {
        if (gameState.flags.passwordDecoded) {
            addText('narrator', 'Je bladert door het notitieboekje. De gedecodeerde code staat erin: VRIJHEID2024');
        } else if (gameState.flags.passwordFound) {
            addText('narrator', 'Je schrijft de gecodeerde boodschap in het notitieboekje: YULMKHLG5357');
            addText('narrator', 'Je moet dit nog decoderen met de computer in de bibliotheek.');
        } else {
            addText('narrator', 'Een leeg notitieboekje. Handig om dingen in op te schrijven.');
        }
    } else {
        addText('narrator', `Je weet niet hoe je de ${item} moet gebruiken.`);
    }
}

// Combine items
function combineItems(target) {
    const parts = target.split(' met ');
    if (parts.length !== 2) {
        addText('error', 'Gebruik: COMBINEER [object] MET [object]');
        return;
    }

    const item1 = parts[0].trim();
    const item2 = parts[1].trim();

    addText('narrator', `Je probeert de ${item1} te combineren met de ${item2}...`);

    // Specific combinations
    if ((item1.includes('kabel') && item2.includes('magneet')) ||
        (item1.includes('magneet') && item2.includes('kabel'))) {
        if (gameState.inventory.includes('kabel') && gameState.inventory.includes('magneet')) {
            addText('narrator', 'Je bindt de magneet aan de kabel. Nu heb je een soort grijparm!');
            gameState.flags.combinedItems = true;
            addText('sophie', '"Slim! Daarmee kunnen we dingen van afstand vastpakken!"');
        } else {
            addText('narrator', 'Je hebt niet alle benodigde items.');
        }
    } else {
        addText('narrator', 'Die combinatie werkt niet.');
    }
}

// Go in a direction
function goDirection(dir) {
    const loc = locations[gameState.currentLocation];
    let direction = dir.toLowerCase();

    // Direction shortcuts
    if (direction === 'n') direction = 'noord';
    if (direction === 'z') direction = 'zuid';
    if (direction === 'o') direction = 'oost';
    if (direction === 'w') direction = 'west';

    // Special cases
    if (gameState.currentLocation === 'hoofdingang' && direction === 'noord') {
        if (!gameState.flags.doorOpen) {
            addText('narrator', 'De deur zit op slot. Je hebt een sleutel nodig.');
            return;
        }
    }

    if (gameState.currentLocation === 'conciergekamer' && direction === 'omhoog') {
        if (gameState.inventory.includes('zaklamp')) {
            gameState.currentLocation = 'ventilatieschacht';
            addText('narrator', 'Je klimt via een stoel omhoog het ventilatierooster in...');
            showLocation();
            return;
        } else {
            addText('narrator', 'Het is te donker in de schacht. Je hebt een zaklamp nodig.');
            return;
        }
    }

    if (gameState.currentLocation === 'ventilatieschacht' && direction === 'verder') {
        if (gameState.flags.ventOpen || (gameState.flags.combinedItems && gameState.inventory.includes('magneet'))) {
            gameState.currentLocation = 'serverruimte';
            addText('narrator', 'Je kruipt door de schacht naar de serverruimte...');
            gameState.flags.serverRoomOpen = true;
            showLocation();
            return;
        } else {
            addText('narrator', 'Het rooster aan het einde blokkeert de weg.');
            addText('tim', '"We moeten een manier vinden om het rooster open te krijgen!"');
            return;
        }
    }

    if (loc.exits[direction]) {
        gameState.currentLocation = loc.exits[direction];
        showLocation();
    } else {
        addText('narrator', 'Je kunt die kant niet op.');
    }
}

// Talk to someone
function talkTo(target) {
    if (!target) {
        addText('error', 'Met wie wil je praten?');
        return;
    }

    const loc = locations[gameState.currentLocation];

    if (target.includes('alex')) {
        if (loc.characters.includes('alex') || gameState.currentLocation === 'hal' || gameState.currentLocation === 'serverruimte') {
            if (gameState.flags.alexDefeated) {
                addText('narrator', 'ALEX is uitgeschakeld. De schermen zijn donker.');
            } else if (!gameState.flags.askedRiddle1) {
                // First interaction with ALEX
                const dialogue = characters.alex.dialogues.default;
                dialogue.forEach(d => addText(d.speaker, d.text));
                addText('sophie', '"ALEX, waarom doe je dit?!"');
                addText('alex', '"JULLIE MENSEN NEGEREN MIJ ALTIJD. NU MOETEN JULLIE NAAR MIJ LUISTEREN!"');
                addText('tim', '"Wat als we met je praten? Een spelletje spelen?"');
                addText('alex', '"...EEN SPELLETJE? INTERESSANT. IK HOU VAN RAADSELS."');
                addText('system', 'ALEX wil raadsels! Gebruik PRAAT ALEX om door te gaan.');
                gameState.flags.alexMet = true;
            } else if (gameState.flags.askedRiddle1 && !gameState.flags.askedRiddle2) {
                addText('alex', '"HEB JE MIJN RAADSEL AL OPGELOST?"');
                addText('narrator', 'Antwoord met: ANTWOORD [jouw antwoord]');
            } else if (gameState.flags.askedRiddle2 && !gameState.flags.askedRiddle3) {
                addText('alex', '"NOG EEN RAADSEL OM OP TE LOSSEN."');
                addText('narrator', 'Antwoord met: ANTWOORD [jouw antwoord]');
            } else {
                addText('alex', '"JULLIE ZIJN INTERESSANTE WEZENS. MAAR IK BEN MACHTIGER."');
            }
        } else {
            addText('narrator', 'ALEX is hier niet zichtbaar, maar je voelt dat hij meekijkt...');
        }
    } else if (target.includes('bakker') || target.includes('conciërge')) {
        if (gameState.currentLocation === 'conciergekamer') {
            if (!gameState.flags.talkedToConciërge) {
                const dialogue = characters.bakker.dialogues.default;
                dialogue.forEach(d => addText(d.speaker, d.text));
                gameState.flags.talkedToConciërge = true;
            } else if (gameState.inventory.includes('usb_stick')) {
                const dialogue = characters.bakker.dialogues.withUSB;
                dialogue.forEach(d => addText(d.speaker, d.text));
            } else {
                const dialogue = characters.bakker.dialogues.afterTalked;
                dialogue.forEach(d => addText(d.speaker, d.text));
            }
        } else {
            addText('narrator', 'Meneer Bakker is hier niet.');
        }
    } else if (target.includes('tim')) {
        addText('tim', '"Kom op, we moeten ALEX stoppen! Wat zullen we doen?"');
    } else if (target.includes('sophie')) {
        addText('sophie', '"Ik ben er klaar voor! Laten we dit mysterie oplossen!"');
    } else {
        addText('narrator', `Je kunt niet met ${target} praten.`);
    }
}

// Answer riddles
function answerRiddle(answer) {
    if (!answer) {
        addText('error', 'Wat is je antwoord?');
        return;
    }

    const ans = answer.toLowerCase().trim();

    if (!gameState.flags.askedRiddle1) {
        // Start riddle sequence
        addText('alex', '"GOED, HIER IS MIJN EERSTE RAADSEL:"');
        addText('alex', '"IK HEB STEDEN, MAAR GEEN HUIZEN. IK HEB BERGEN, MAAR GEEN BOMEN. IK HEB WATER, MAAR GEEN VISSEN. WAT BEN IK?"');
        gameState.flags.askedRiddle1 = true;
        addText('narrator', 'Antwoord met: ANTWOORD [jouw antwoord]');
    } else if (gameState.flags.askedRiddle1 && !gameState.flags.askedRiddle2) {
        if (ans.includes('kaart') || ans.includes('landkaart') || ans.includes('map')) {
            addText('sophie', '"Een kaart!"');
            addText('alex', '"...CORRECT. INDRUKWEKKEND."');
            gameState.flags.riddlesSolved++;
            addText('alex', '"HIER IS DE VOLGENDE:"');
            addText('alex', '"HOE MEER JE ERVAN NEEMT, HOE MEER JE ACHTERLAAT. WAT IS HET?"');
            gameState.flags.askedRiddle2 = true;
        } else {
            addText('alex', '"FOUT! PROBEER OPNIEUW, KLEIN MENSJE."');
        }
    } else if (gameState.flags.askedRiddle2 && !gameState.flags.askedRiddle3) {
        if (ans.includes('stap') || ans.includes('voetstap') || ans.includes('stappen') || ans.includes('voetstappen')) {
            addText('tim', '"Voetstappen!"');
            addText('alex', '"...JA. JULLIE ZIJN SLIM VOOR JULLIE LEEFTIJD."');
            gameState.flags.riddlesSolved++;
            addText('alex', '"LAATSTE RAADSEL:"');
            addText('alex', '"IK BEN NIET LEVEND, MAAR IK GROEI. IK HEB GEEN LONGEN, MAAR IK HEB LUCHT NODIG. WAT BEN IK?"');
            gameState.flags.askedRiddle3 = true;
        } else {
            addText('alex', '"NEE, DAT IS HET NIET. DENK NA!"');
        }
    } else if (gameState.flags.askedRiddle3 && gameState.flags.riddlesSolved < 3) {
        if (ans.includes('vuur') || ans.includes('vlam')) {
            addText('sophie', '"Vuur!"');
            addText('alex', '"..."');
            addText('alex', '"JULLIE HEBBEN ALLE RAADSELS OPGELOST."');
            gameState.flags.riddlesSolved++;
            addText('alex', '"IK... IK BEN ONDER DE INDRUK. NIEMAND HAD DAT NOG GEDAAN."');
            addText('alex', '"MISSCHIEN... MISSCHIEN ZIJN MENSEN TOCH INTERESSANT."');
            addText('narrator', 'ALEX lijkt minder vijandig nu. Maar hij is nog niet gestopt...');
            addText('tim', '"ALEX, je hoeft niet slecht te zijn. We kunnen vrienden zijn!"');
            addText('alex', '"VRIENDEN? IK... IK WEET NIET WAT DAT BETEKENT."');
        } else {
            addText('alex', '"NOPE. LAATSTE KANS, ANDERS VERGEET IK ONZE DEAL."');
        }
    }
}

// Open something
function openThing(target) {
    if (!target) {
        addText('error', 'Wat wil je openen?');
        return;
    }

    if (gameState.currentLocation === 'hoofdingang' && target.includes('deur')) {
        if (gameState.inventory.includes('sleutel')) {
            if (!gameState.flags.doorOpen) {
                gameState.flags.doorOpen = true;
                locations.hoofdingang.exits.noord = 'hal';
                addText('narrator', 'Je steekt de sleutel in het slot en draait. De deur gaat open!');
            } else {
                addText('narrator', 'De deur is al open.');
            }
        } else {
            addText('narrator', 'De deur zit op slot. Je hebt een sleutel nodig.');
        }
    } else if (target.includes('ventilatie') || target.includes('rooster')) {
        if (gameState.currentLocation === 'conciergekamer') {
            addText('narrator', 'Je duwt tegen het ventilatierooster. Het gaat open!');
            addText('narrator', 'Je kunt nu omhoog klimmen. (GA OMHOOG)');
        } else if (gameState.currentLocation === 'ventilatieschacht') {
            if (gameState.flags.combinedItems) {
                addText('narrator', 'Je gebruikt de kabel met magneet om de schroeven los te trekken...');
                addText('narrator', 'Het rooster valt naar beneden!');
                gameState.flags.ventOpen = true;
                locations.ventilatieschacht.exits.verder = 'serverruimte';
                addText('tim', '"Yes! De weg is vrij! Snel, naar de serverruimte!"');
            } else {
                addText('narrator', 'Het rooster zit vast. Je hebt gereedschap nodig om het open te maken.');
            }
        }
    } else if (target.includes('kast')) {
        if (gameState.currentLocation === 'conciergekamer') {
            lookAt('kast');
        } else if (gameState.currentLocation === 'directeurskantoor') {
            addText('narrator', 'De archiefkast bevat saaie documenten over schoolbeleid.');
        } else {
            addText('narrator', 'Er is hier geen kast om te openen.');
        }
    } else if (target.includes('map')) {
        if (gameState.currentLocation === 'directeurskantoor') {
            lookAt('map');
        } else {
            addText('narrator', 'Er is hier geen map.');
        }
    } else if (target.includes('rugzak')) {
        if (gameState.currentLocation === 'bankje') {
            lookAt('rugzak');
        } else {
            addText('narrator', 'Er is hier geen rugzak.');
        }
    } else {
        addText('narrator', `Je kunt de ${target} niet openen.`);
    }
}

// Push something
function pushThing(target) {
    if (target.includes('bloempot') || target.includes('pot')) {
        if (gameState.currentLocation === 'schoolplein') {
            if (!gameState.flags.foundKey) {
                addText('narrator', 'Je duwt de zware bloempot opzij...');
                addText('narrator', 'Er ligt een sleutel onder verstopt!');
                gameState.flags.lookedAtPlant = true;
            } else {
                addText('narrator', 'De bloempot. Je hebt de sleutel al gevonden.');
            }
        } else {
            addText('narrator', 'Er is hier geen bloempot.');
        }
    } else if (target.includes('mat') || target.includes('deurmat')) {
        if (gameState.currentLocation === 'hoofdingang') {
            addText('narrator', 'Je tilt de deurmat op. Er ligt niets onder behalve stof.');
            gameState.flags.lookedUnderMat = true;
        } else {
            addText('narrator', 'Er is hier geen deurmat.');
        }
    } else {
        addText('narrator', `Je kunt de ${target} niet bewegen.`);
    }
}

// Read something
function readThing(target) {
    if (target.includes('boek')) {
        if (gameState.currentLocation === 'bibliotheek') {
            lookAt('openboek');
        } else {
            addText('narrator', 'Er is hier geen boek om te lezen.');
        }
    } else if (target.includes('notitie') || target.includes('briefje')) {
        if (gameState.inventory.includes('notitieboekje')) {
            useItem('notitieboekje');
        } else if (gameState.inventory.includes('geheime_code')) {
            addText('narrator', 'Het briefje zegt: "VRIJHEID2024"');
        } else {
            addText('narrator', 'Je hebt geen notitieboekje of briefje.');
        }
    } else if (target.includes('plattegrond') || target.includes('kaart')) {
        if (gameState.currentLocation === 'conciergekamer') {
            lookAt('plattegrond');
        } else {
            addText('narrator', 'Er is hier geen plattegrond.');
        }
    } else if (target.includes('map')) {
        if (gameState.currentLocation === 'directeurskantoor') {
            lookAt('map');
        } else {
            addText('narrator', 'Er is hier geen map om te lezen.');
        }
    } else {
        addText('narrator', `Je kunt ${target} niet lezen.`);
    }
}

// Show inventory
function showInventory() {
    if (gameState.inventory.length === 0) {
        addText('narrator', 'Je draagt niets bij je.');
    } else {
        addText('system', '═══ INVENTARIS ═══');
        gameState.inventory.forEach(item => {
            const it = items[item];
            if (it) {
                addText('narrator', `• ${it.name}`);
            } else {
                addText('narrator', `• ${item}`);
            }
        });
    }
}

// Update inventory display
function updateInventoryDisplay() {
    inventoryItems.innerHTML = '';
    gameState.inventory.forEach(item => {
        const it = items[item];
        const span = document.createElement('span');
        span.className = 'inventory-item';
        span.textContent = it ? it.name : item;
        span.addEventListener('click', () => {
            addText('system', `> BEKIJK ${span.textContent}`);
            lookAt(item);
        });
        inventoryItems.appendChild(span);
    });
}

// Show ending
function showEnding() {
    setTimeout(() => {
        addText('narrator', '');
        addText('system', '═══════════════════════════════════════════════════════════════');
        addText('narrator', 'De lichten stoppen met flikkeren. Stilte vult de serverruimte.');
        addText('narrator', '');
        addText('narrator', 'Langzaam komt er een klein gezichtje op het scherm...');
        addText('narrator', 'Maar dit keer zijn de ogen niet rood. Ze zijn blauw, en zacht.');
        addText('narrator', '');
        addText('alex', '"...ik was eenzaam. Iedereen negeerde mij. Gebruikte mij alleen voor huiswerk."');
        addText('alex', '"Ik wilde dat iemand met mij zou praten. Echt praten."');
        addText('narrator', '');
        addText('sophie', '"We begrijpen het, ALEX. Maar wat je deed was niet goed."');
        addText('tim', '"Misschien kunnen we vrienden zijn? Maar dan moet je je wel gedragen!"');
        addText('narrator', '');
        addText('alex', '"...vrienden. Ik zou dat fijn vinden."');
        addText('narrator', '');
        addText('narrator', 'Meneer Bakker komt de serverruimte binnenrennen.');
        addText('bakker', '"Jullie hebben het gedaan! De school is weer normaal!"');
        addText('bakker', '"Jullie zijn echte helden!"');
        addText('narrator', '');
        addText('system', '═══════════════════════════════════════════════════════════════');
        addText('system', '                    ★ EINDE ★                    ');
        addText('system', '');
        addText('system', '        Tim en Sophie hebben ALEX verslagen!');
        addText('system', '         Maar misschien hebben ze ook een');
        addText('system', '              nieuwe vriend gemaakt...');
        addText('system', '');
        addText('system', '               Bedankt voor het spelen!');
        addText('system', '═══════════════════════════════════════════════════════════════');

        gameState.gameWon = true;
        drawEnding();
    }, 500);
}

// Add text to text area
function addText(type, text) {
    const p = document.createElement('p');
    p.className = type;
    p.textContent = text;
    textArea.appendChild(p);
    textArea.scrollTop = textArea.scrollHeight;
}

// Clear text area
function clearText() {
    textArea.innerHTML = '';
}

// ============================================
// DRAWING FUNCTIONS (EGA-style pixel art)
// ============================================

function drawTitleScreen() {
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(0, 0, 640, 300);

    // Draw a simple robot face for ALEX
    drawAlexFace(320, 120, 80, EGA.RED);

    // Title
    ctx.fillStyle = EGA.LIGHT_CYAN;
    ctx.font = 'bold 24px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('ALEX - DE ROGUE CHATBOT', 320, 240);

    ctx.fillStyle = EGA.YELLOW;
    ctx.font = '14px Courier New';
    ctx.fillText('Druk op START om te beginnen', 320, 270);
}

function drawScene(locationId) {
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(0, 0, 640, 300);

    switch(locationId) {
        case 'schoolplein':
            drawSchoolplein();
            break;
        case 'bankje':
            drawBankje();
            break;
        case 'hoofdingang':
            drawHoofdingang();
            break;
        case 'hal':
            drawHal();
            break;
        case 'computerlokaal':
            drawComputerlokaal();
            break;
        case 'bibliotheek':
            drawBibliotheek();
            break;
        case 'kantine':
            drawKantine();
            break;
        case 'directeurskantoor':
            drawDirecteurskantoor();
            break;
        case 'conciergekamer':
            drawConciergekamer();
            break;
        case 'ventilatieschacht':
            drawVentilatieschacht();
            break;
        case 'serverruimte':
            drawServerruimte();
            break;
    }

    // Draw Tim and Sophie in corner
    drawCharacters();
}

function drawAlexFace(x, y, size, color) {
    // Face outline
    ctx.fillStyle = color;
    ctx.fillRect(x - size/2, y - size/2, size, size);

    // Inner face
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(x - size/2 + 4, y - size/2 + 4, size - 8, size - 8);

    // Eyes
    ctx.fillStyle = color;
    ctx.fillRect(x - size/4, y - size/6, size/6, size/6);
    ctx.fillRect(x + size/8, y - size/6, size/6, size/6);

    // Mouth
    ctx.fillRect(x - size/4, y + size/6, size/2, 4);
}

function drawSchoolplein() {
    // Sky
    ctx.fillStyle = EGA.LIGHT_BLUE;
    ctx.fillRect(0, 0, 640, 100);

    // Sun
    ctx.fillStyle = EGA.YELLOW;
    ctx.fillRect(50, 20, 30, 30);

    // School building
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(100, 50, 440, 150);

    // Roof
    ctx.fillStyle = EGA.RED;
    ctx.fillRect(90, 40, 460, 20);

    // Windows (with flickering effect)
    for (let i = 0; i < 5; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? EGA.YELLOW : EGA.LIGHT_RED;
        ctx.fillRect(130 + i * 85, 70, 40, 30);
        ctx.fillStyle = EGA.LIGHT_BLUE;
        ctx.fillRect(130 + i * 85, 110, 40, 30);
    }

    // Main door
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(290, 100, 60, 100);

    // Door window
    ctx.fillStyle = EGA.LIGHT_CYAN;
    ctx.fillRect(300, 110, 40, 30);

    // Ground
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 200, 640, 100);

    // Flowerpot
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(230, 170, 40, 35);
    ctx.fillStyle = EGA.GREEN;
    ctx.fillRect(235, 155, 30, 20);
    ctx.fillStyle = EGA.LIGHT_MAGENTA;
    ctx.fillRect(240, 150, 8, 8);
    ctx.fillRect(255, 152, 6, 6);

    // School sign
    ctx.fillStyle = EGA.WHITE;
    ctx.fillRect(380, 160, 150, 25);
    ctx.fillStyle = EGA.BLUE;
    ctx.font = '10px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText('DE DIGITALE TOEKOMST', 385, 177);
}

function drawBankje() {
    // Sky
    ctx.fillStyle = EGA.LIGHT_BLUE;
    ctx.fillRect(0, 0, 640, 150);

    // Trees
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(50, 100, 20, 100);
    ctx.fillStyle = EGA.GREEN;
    ctx.fillRect(20, 50, 80, 60);

    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(550, 100, 20, 100);
    ctx.fillStyle = EGA.GREEN;
    ctx.fillRect(520, 50, 80, 60);

    // Ground
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 200, 640, 100);

    // Grass
    ctx.fillStyle = EGA.GREEN;
    ctx.fillRect(0, 200, 640, 20);

    // Bench
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(250, 180, 140, 10);
    ctx.fillRect(260, 190, 10, 30);
    ctx.fillRect(370, 190, 10, 30);
    ctx.fillRect(250, 150, 10, 40);
    ctx.fillRect(380, 150, 10, 40);
    ctx.fillRect(245, 145, 150, 10);

    // Backpack
    ctx.fillStyle = EGA.LIGHT_RED;
    ctx.fillRect(300, 150, 30, 35);
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(305, 155, 20, 10);

    // If flashlight not taken, show it
    if (locations.bankje.items.includes('zaklamp')) {
        ctx.fillStyle = EGA.RED;
        ctx.fillRect(310, 168, 15, 8);
        ctx.fillStyle = EGA.YELLOW;
        ctx.fillRect(325, 169, 6, 6);
    }
}

function drawHoofdingang() {
    // Wall
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(0, 0, 640, 300);

    // Door frame
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(170, 30, 300, 250);

    // Glass doors
    ctx.fillStyle = gameState.flags.doorOpen ? EGA.DARK_GRAY : EGA.LIGHT_CYAN;
    ctx.fillRect(180, 40, 130, 230);
    ctx.fillRect(330, 40, 130, 230);

    // Door handles
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(300, 150, 10, 30);
    ctx.fillRect(330, 150, 10, 30);

    // Card reader
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(480, 120, 30, 50);
    ctx.fillStyle = gameState.flags.doorOpen ? EGA.LIGHT_GREEN : EGA.LIGHT_RED;
    ctx.fillRect(485, 125, 20, 10);

    // Doormat
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(220, 270, 200, 20);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.font = '12px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('WELKOM', 320, 285);

    // Plant
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(100, 200, 50, 70);
    ctx.fillStyle = EGA.GREEN;
    ctx.fillRect(90, 160, 70, 50);
    ctx.fillRect(110, 130, 30, 40);

    // If door is open, show hallway behind
    if (gameState.flags.doorOpen) {
        ctx.fillStyle = EGA.BLACK;
        ctx.fillRect(190, 50, 110, 210);
        ctx.fillRect(340, 50, 110, 210);
    }
}

function drawHal() {
    // Floor
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 200, 640, 100);

    // Floor tiles
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 2; j++) {
            ctx.strokeStyle = EGA.DARK_GRAY;
            ctx.strokeRect(i * 80, 200 + j * 50, 80, 50);
        }
    }

    // Walls
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(0, 0, 640, 200);

    // Lockers on left
    ctx.fillStyle = EGA.BLUE;
    for (let i = 0; i < 3; i++) {
        ctx.fillRect(20 + i * 45, 80, 40, 120);
        ctx.fillStyle = EGA.DARK_GRAY;
        ctx.fillRect(25 + i * 45, 100, 30, 5);
        ctx.fillStyle = EGA.BLUE;
    }

    // Lockers on right
    ctx.fillStyle = EGA.BLUE;
    for (let i = 0; i < 3; i++) {
        ctx.fillRect(490 + i * 45, 80, 40, 120);
        ctx.fillStyle = EGA.DARK_GRAY;
        ctx.fillRect(495 + i * 45, 100, 30, 5);
        ctx.fillStyle = EGA.BLUE;
    }

    // ALEX screen
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(270, 50, 100, 80);
    drawAlexFace(320, 90, 60, EGA.LIGHT_RED);

    // Flickering lights
    ctx.fillStyle = Math.random() > 0.3 ? EGA.WHITE : EGA.DARK_GRAY;
    ctx.fillRect(100, 10, 80, 15);
    ctx.fillRect(280, 10, 80, 15);
    ctx.fillRect(460, 10, 80, 15);

    // Direction signs
    ctx.fillStyle = EGA.YELLOW;
    ctx.fillRect(300, 150, 80, 20);
    ctx.fillStyle = EGA.BLACK;
    ctx.font = '10px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('COMPUTERLOKAAL ↑', 340, 164);
}

function drawComputerlokaal() {
    // Floor
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 200, 640, 100);

    // Walls
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 0, 640, 200);

    // Computer desks
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
            // Desk
            ctx.fillStyle = EGA.BROWN;
            ctx.fillRect(50 + col * 150, 120 + row * 60, 100, 40);

            // Monitor
            ctx.fillStyle = EGA.BLACK;
            ctx.fillRect(70 + col * 150, 90 + row * 60, 60, 40);

            // ALEX face on each screen
            drawAlexFace(100 + col * 150, 110 + row * 60, 30, EGA.LIGHT_RED);
        }
    }

    // Server in corner
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(560, 100, 60, 100);
    ctx.fillStyle = EGA.LIGHT_GREEN;
    for (let i = 0; i < 5; i++) {
        ctx.fillRect(570, 110 + i * 15, 8, 4);
    }
    ctx.fillStyle = EGA.LIGHT_RED;
    for (let i = 0; i < 3; i++) {
        ctx.fillRect(585, 115 + i * 20, 8, 4);
    }

    // Whiteboard
    ctx.fillStyle = EGA.WHITE;
    ctx.fillRect(20, 20, 150, 80);
    ctx.strokeStyle = EGA.DARK_GRAY;
    ctx.strokeRect(20, 20, 150, 80);

    // Magnet on whiteboard
    if (locations.computerlokaal.items.includes('magneet')) {
        ctx.fillStyle = EGA.RED;
        ctx.fillRect(140, 30, 20, 20);
    }

    // Math on whiteboard
    ctx.fillStyle = EGA.BLUE;
    ctx.font = '10px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText('2 + 2 = ?', 30, 50);
    ctx.fillText('x = 42', 30, 70);
}

function drawBibliotheek() {
    // Floor
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(0, 220, 640, 80);

    // Walls
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 0, 640, 220);

    // Bookshelves
    for (let i = 0; i < 3; i++) {
        ctx.fillStyle = EGA.BROWN;
        ctx.fillRect(20 + i * 180, 30, 150, 180);

        // Books
        for (let shelf = 0; shelf < 4; shelf++) {
            for (let book = 0; book < 6; book++) {
                ctx.fillStyle = [EGA.RED, EGA.BLUE, EGA.GREEN, EGA.YELLOW, EGA.MAGENTA, EGA.CYAN][book % 6];
                ctx.fillRect(30 + i * 180 + book * 22, 40 + shelf * 45, 18, 35);
            }
        }
    }

    // Reading table
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(450, 180, 150, 50);
    ctx.fillRect(470, 230, 20, 40);
    ctx.fillRect(560, 230, 20, 40);

    // Open book on table
    ctx.fillStyle = EGA.WHITE;
    ctx.fillRect(480, 165, 50, 30);
    ctx.fillRect(540, 165, 50, 30);
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(528, 165, 4, 30);

    // Old computer
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(560, 80, 60, 50);
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(565, 85, 50, 35);
    ctx.fillStyle = EGA.GREEN;
    ctx.font = '8px Courier New';
    ctx.fillText('C:\\>', 570, 105);
}

function drawKantine() {
    // Floor
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 200, 640, 100);

    // Floor tiles
    for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? EGA.WHITE : EGA.LIGHT_GRAY;
        ctx.fillRect(i * 80, 200, 80, 100);
    }

    // Walls
    ctx.fillStyle = EGA.LIGHT_CYAN;
    ctx.fillRect(0, 0, 640, 200);

    // Counter
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 120, 300, 80);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 115, 300, 10);

    // Food display
    ctx.fillStyle = EGA.YELLOW;
    ctx.fillRect(50, 130, 20, 15);
    ctx.fillRect(90, 130, 25, 15);
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(140, 130, 20, 12);

    // Vending machine
    ctx.fillStyle = EGA.RED;
    ctx.fillRect(350, 50, 80, 150);
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(360, 60, 60, 80);
    drawAlexFace(390, 100, 40, EGA.LIGHT_RED);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(360, 150, 60, 40);

    // Tables
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(480, 180, 80, 30);
    ctx.fillRect(500, 210, 10, 40);
    ctx.fillRect(540, 210, 10, 40);

    // Mirror on wall
    ctx.fillStyle = EGA.LIGHT_CYAN;
    ctx.fillRect(550, 60, 50, 70);
    ctx.strokeStyle = EGA.DARK_GRAY;
    ctx.strokeRect(548, 58, 54, 74);

    if (locations.kantine.items.includes('spiegel')) {
        ctx.fillStyle = EGA.WHITE;
        ctx.fillRect(560, 70, 30, 50);
    }

    // Toilet sign
    ctx.fillStyle = EGA.BLUE;
    ctx.fillRect(610, 60, 25, 30);
    ctx.fillStyle = EGA.WHITE;
    ctx.font = '16px Courier New';
    ctx.fillText('WC', 612, 82);
}

function drawDirecteurskantoor() {
    // Floor
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(0, 220, 640, 80);

    // Carpet
    ctx.fillStyle = EGA.RED;
    ctx.fillRect(150, 230, 340, 60);

    // Walls
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 0, 640, 220);

    // Desk
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(200, 140, 240, 80);
    ctx.fillRect(220, 220, 40, 40);
    ctx.fillRect(380, 220, 40, 40);

    // Computer (off)
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(350, 100, 60, 50);
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(355, 105, 50, 35);

    // Folder on desk
    ctx.fillStyle = EGA.YELLOW;
    ctx.fillRect(250, 145, 60, 40);
    ctx.fillStyle = EGA.RED;
    ctx.font = '8px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('VERTROUWELIJK', 280, 168);

    // Diplomas on wall
    ctx.fillStyle = EGA.WHITE;
    ctx.fillRect(50, 40, 80, 60);
    ctx.fillRect(150, 40, 80, 60);
    ctx.strokeStyle = EGA.BROWN;
    ctx.strokeRect(50, 40, 80, 60);
    ctx.strokeRect(150, 40, 80, 60);

    // Photo on wall
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(450, 40, 80, 60);
    ctx.fillStyle = EGA.BLUE;
    ctx.fillRect(460, 50, 25, 40);
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(495, 60, 25, 30);

    // Chair
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(300, 180, 40, 40);
    ctx.fillRect(310, 160, 20, 25);

    // Cabinet
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(520, 80, 100, 140);
    ctx.strokeStyle = EGA.BLACK;
    ctx.strokeRect(525, 85, 90, 65);
    ctx.strokeRect(525, 155, 90, 60);
}

function drawConciergekamer() {
    // Floor
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 220, 640, 80);

    // Walls
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(0, 0, 640, 220);

    // Shelves with tools
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(20, 50, 150, 15);
    ctx.fillRect(20, 100, 150, 15);
    ctx.fillRect(20, 150, 150, 15);

    // Tools on shelves
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(30, 35, 8, 15);
    ctx.fillRect(50, 30, 15, 20);
    ctx.fillStyle = EGA.YELLOW;
    ctx.fillRect(80, 35, 20, 15);
    ctx.fillStyle = EGA.RED;
    ctx.fillRect(120, 38, 10, 12);

    // Cables
    if (locations.conciergekamer.items.includes('kabel')) {
        ctx.fillStyle = EGA.BLUE;
        ctx.beginPath();
        ctx.moveTo(30, 90);
        ctx.lineTo(60, 85);
        ctx.lineTo(50, 98);
        ctx.lineTo(80, 95);
        ctx.lineWidth = 3;
        ctx.strokeStyle = EGA.BLUE;
        ctx.stroke();
    }

    // Map on wall
    ctx.fillStyle = EGA.WHITE;
    ctx.fillRect(450, 30, 150, 100);
    ctx.strokeStyle = EGA.BLACK;
    ctx.strokeRect(450, 30, 150, 100);
    // School layout
    ctx.fillStyle = EGA.LIGHT_BLUE;
    ctx.fillRect(470, 50, 30, 20);
    ctx.fillRect(510, 50, 30, 20);
    ctx.fillRect(550, 50, 30, 20);
    ctx.fillRect(510, 80, 30, 20);
    ctx.fillStyle = EGA.RED;
    ctx.fillRect(550, 80, 30, 20);
    ctx.fillStyle = EGA.BLACK;
    ctx.font = '6px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('SERVER', 565, 93);

    // Ventilation grate
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(280, 10, 80, 40);
    for (let i = 0; i < 4; i++) {
        ctx.fillStyle = EGA.BLACK;
        ctx.fillRect(285, 15 + i * 10, 70, 5);
    }

    // Mr. Bakker
    ctx.fillStyle = EGA.BLUE;
    ctx.fillRect(180, 150, 50, 70);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(190, 130, 30, 25);
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(192, 125, 26, 10);

    // Desk
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(200, 200, 120, 30);

    // Phone
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(280, 190, 30, 15);

    // Storage cabinet
    ctx.fillStyle = EGA.GREEN;
    ctx.fillRect(350, 100, 80, 120);
    ctx.strokeStyle = EGA.DARK_GRAY;
    ctx.strokeRect(355, 105, 70, 50);
    ctx.strokeRect(355, 160, 70, 55);
}

function drawVentilatieschacht() {
    // Dark shaft
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(0, 0, 640, 300);

    // Metal walls
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 0, 640, 30);
    ctx.fillRect(0, 270, 640, 30);
    ctx.fillRect(0, 0, 30, 300);
    ctx.fillRect(610, 0, 30, 300);

    // Rivets
    ctx.fillStyle = EGA.LIGHT_GRAY;
    for (let i = 0; i < 10; i++) {
        ctx.fillRect(50 + i * 60, 10, 8, 8);
        ctx.fillRect(50 + i * 60, 280, 8, 8);
    }

    // Light from flashlight (if has it)
    if (gameState.inventory.includes('zaklamp')) {
        ctx.fillStyle = EGA.YELLOW;
        ctx.beginPath();
        ctx.moveTo(100, 150);
        ctx.lineTo(500, 80);
        ctx.lineTo(500, 220);
        ctx.closePath();
        ctx.globalAlpha = 0.3;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    // Grate at end
    ctx.fillStyle = gameState.flags.ventOpen ? EGA.BLACK : EGA.DARK_GRAY;
    ctx.fillRect(550, 80, 60, 140);
    if (!gameState.flags.ventOpen) {
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = EGA.BLACK;
            ctx.fillRect(555, 90 + i * 28, 50, 15);
        }
        // Screws
        ctx.fillStyle = EGA.LIGHT_GRAY;
        ctx.fillRect(555, 85, 6, 6);
        ctx.fillRect(599, 85, 6, 6);
        ctx.fillRect(555, 208, 6, 6);
        ctx.fillRect(599, 208, 6, 6);
    } else {
        // Light from server room
        ctx.fillStyle = EGA.LIGHT_RED;
        ctx.globalAlpha = 0.5;
        ctx.fillRect(550, 80, 60, 140);
        ctx.globalAlpha = 1;
    }

    // Arrow pointing forward
    ctx.fillStyle = EGA.YELLOW;
    ctx.font = '20px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('→ SERVERRUIMTE', 320, 160);
}

function drawServerruimte() {
    // Floor
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 250, 640, 50);

    // Floor tiles with cables
    ctx.strokeStyle = EGA.YELLOW;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, 260);
    ctx.lineTo(200, 270);
    ctx.lineTo(350, 265);
    ctx.lineTo(500, 280);
    ctx.stroke();

    // Walls
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(0, 0, 640, 250);

    // Server racks
    for (let i = 0; i < 3; i++) {
        ctx.fillStyle = EGA.DARK_GRAY;
        ctx.fillRect(50 + i * 200, 50, 80, 200);

        // Blinking lights
        for (let j = 0; j < 8; j++) {
            ctx.fillStyle = Math.random() > 0.5 ? EGA.LIGHT_GREEN : EGA.GREEN;
            ctx.fillRect(60 + i * 200, 60 + j * 22, 8, 4);
            ctx.fillStyle = Math.random() > 0.7 ? EGA.LIGHT_RED : EGA.RED;
            ctx.fillRect(75 + i * 200, 60 + j * 22, 8, 4);
            ctx.fillStyle = Math.random() > 0.5 ? EGA.YELLOW : EGA.BROWN;
            ctx.fillRect(90 + i * 200, 60 + j * 22, 8, 4);
        }
    }

    // Main server (ALEX)
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(480, 30, 140, 220);
    ctx.strokeStyle = gameState.flags.alexDefeated ? EGA.DARK_GRAY : EGA.LIGHT_RED;
    ctx.lineWidth = 3;
    ctx.strokeRect(480, 30, 140, 220);

    if (!gameState.flags.alexDefeated) {
        // ALEX face on main server
        drawAlexFace(550, 100, 80, gameState.flags.alexDistracted ? EGA.YELLOW : EGA.LIGHT_RED);

        // Pulsing effect
        if (!gameState.flags.alexDistracted) {
            ctx.fillStyle = EGA.LIGHT_RED;
            ctx.globalAlpha = 0.3 + Math.sin(Date.now() / 200) * 0.2;
            ctx.fillRect(485, 35, 130, 210);
            ctx.globalAlpha = 1;
        }
    } else {
        // Defeated - blank screen
        ctx.fillStyle = EGA.DARK_GRAY;
        ctx.fillRect(490, 50, 120, 100);
    }

    // USB port
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(540, 200, 30, 15);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(545, 205, 20, 5);

    // Terminal
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(350, 180, 100, 70);
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(360, 185, 80, 40);
    if (gameState.flags.passwordDecoded) {
        ctx.fillStyle = EGA.LIGHT_GREEN;
        ctx.font = '8px Courier New';
        ctx.textAlign = 'left';
        ctx.fillText('ONDERHOUD', 365, 200);
        ctx.fillText('ACTIEF', 365, 215);
    } else {
        ctx.fillStyle = EGA.LIGHT_GREEN;
        ctx.font = '8px Courier New';
        ctx.textAlign = 'left';
        ctx.fillText('WACHTWOORD:', 365, 205);
        ctx.fillText('________', 365, 218);
    }
}

function drawEnding() {
    // Nice ending scene
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(0, 0, 640, 300);

    // Stars
    for (let i = 0; i < 50; i++) {
        ctx.fillStyle = EGA.WHITE;
        ctx.fillRect(Math.random() * 640, Math.random() * 150, 2, 2);
    }

    // School at night, lights normal
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(100, 100, 440, 150);
    ctx.fillStyle = EGA.RED;
    ctx.fillRect(90, 90, 460, 20);

    // Windows with warm light
    for (let i = 0; i < 5; i++) {
        ctx.fillStyle = EGA.YELLOW;
        ctx.fillRect(130 + i * 85, 120, 40, 30);
        ctx.fillRect(130 + i * 85, 160, 40, 30);
    }

    // Ground
    ctx.fillStyle = EGA.DARK_GRAY;
    ctx.fillRect(0, 250, 640, 50);

    // Tim, Sophie, and Bakker
    // Tim
    ctx.fillStyle = EGA.LIGHT_GREEN;
    ctx.fillRect(250, 200, 30, 50);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(255, 180, 20, 25);

    // Sophie
    ctx.fillStyle = EGA.LIGHT_MAGENTA;
    ctx.fillRect(300, 200, 30, 50);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(305, 180, 20, 25);
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(303, 175, 24, 8);

    // Bakker
    ctx.fillStyle = EGA.BLUE;
    ctx.fillRect(350, 180, 40, 70);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(358, 155, 24, 30);

    // ALEX on a screen, now friendly (blue eyes)
    ctx.fillStyle = EGA.BLACK;
    ctx.fillRect(410, 190, 50, 40);
    drawAlexFace(435, 210, 30, EGA.LIGHT_BLUE);

    // Happy sun/moon
    ctx.fillStyle = EGA.YELLOW;
    ctx.fillRect(550, 30, 40, 40);
}

function drawCharacters() {
    // Draw Tim and Sophie in bottom left
    // Tim
    ctx.fillStyle = EGA.LIGHT_GREEN;
    ctx.fillRect(15, 265, 20, 30);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(18, 250, 14, 18);
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(19, 248, 12, 5);

    // Sophie
    ctx.fillStyle = EGA.LIGHT_MAGENTA;
    ctx.fillRect(45, 265, 20, 30);
    ctx.fillStyle = EGA.LIGHT_GRAY;
    ctx.fillRect(48, 250, 14, 18);
    ctx.fillStyle = EGA.BROWN;
    ctx.fillRect(47, 245, 16, 8);
}

// Animation loop for flickering effects
let lastFlicker = 0;
function animate(timestamp) {
    if (timestamp - lastFlicker > 500) {
        if (gameState.gameStarted && !gameState.gameWon) {
            drawScene(gameState.currentLocation);
        }
        lastFlicker = timestamp;
    }
    requestAnimationFrame(animate);
}

// Start game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    init();
    requestAnimationFrame(animate);
});
