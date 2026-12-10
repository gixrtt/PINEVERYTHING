(function () {
      'use strict';

      // =========================================================================
      // 1. I18N DICTIONARY (PT-BR & EN)
      // =========================================================================
      const I18N = {
        pt: {
          docTitle: 'PINEVERTHING — Geografia, História e Coleção no Mapa',
          terrain: 'Relevo',
          satellite: 'Satélite',
          clean: 'Clean',
          openmaps: 'OpenMaps',
          openmapsBlocked: 'OpenMaps (OpenStreetMap) carrega normalmente no GitHub Pages ou navegador local.',
          collection: 'Coleção',
          streakShort: 'Seq.',
          p1Short: 'J1',
          p2Short: 'J2',
          player1: 'Jogador 1',
          player2: 'Jogador 2',
          startSubtitle: 'Marque eventos históricos, monumentos, museus, parques e cidades no mapa sem rótulos.',
          choosePack: 'Escolha uma Coleção',
          dailyMode: 'Desafio Diário',
          fiveRounds: '5 rodadas',
          survivalMode: 'Sobrevivência',
          blitzSub: 'Contra o relógio',
          duelMode: '⚔️ Duelo 2P',
          duelSub: '2 jogadores local',
          freeMode: 'Jogo Livre',
          startCollection: '★ Coleção',
          dailyWord: 'Diário',
          dailyDone: 'Você já concluiu o desafio de hoje!',
          bestSurvivalPrefix: 'Recorde Sobrev.:',
          lightMode: 'Claro',
          darkMode: 'Escuro',
          passportTitle: 'Passaporte PINEVERTHING',
          passportSub: 'Acerte a ≤ 1.000 km para colecionar · 🥇 ≤ 80 km · 🥈 ≤ 300 km · 🥉 ≤ 1.000 km',
          emptyCollection: 'Nenhum destino colecionado neste filtro ainda. Jogue para desbloquear!',
          mapBtn: 'Mapa',
          unlockReq: 'Acerte a ≤ 1.000 km',
          bestLabel: 'Melhor:',
          dropPin: 'Solte seu pino no mapa.',
          dropPinP1: 'Jogador 1: solte seu pino sem o Jogador 2 ver.',
          dropPinP2: 'Jogador 2: solte seu pino no mapa para comparar!',
          adjustPin: 'Clique em outro ponto para ajustar ou confirme seu palpite.',
          adjustPinDuel: (n) => `Jogador ${n}: ajuste clicando em outro ponto ou confirme.`,
          confirmGuess: 'Confirmar palpite',
          confirmP1: 'Confirmar Jogador 1',
          confirmP2: 'Confirmar Jogador 2',
          turnP1: 'Vez do Jogador 1',
          turnP2: 'Vez do Jogador 2',
          p1SavedToast: 'Pino do Jogador 1 salvo! Vez do Jogador 2.',
          radarActive: 'Radar ativo',
          radarLabel: 'Radar',
          noHints: 'Sem dicas',
          radarMsg: (reg) => `📡 Radar ativo · Região: ${reg}`,
          distFromTarget: (d) => `A <strong class="text-slate-900 font-semibold">${d}</strong> do local`,
          timeoutNoPin: '<strong class="text-rose-500 font-semibold">Tempo esgotado (50s)</strong> sem pino',
          timeoutAutoToast: 'Tempo esgotado! Palpite confirmado automaticamente.',
          hpRemain: (hp, seq) => `Restam ${hp} / 1.000 HP · Sequência: ${seq}`,
          hpZero: 'Seu HP chegou a 0! Fim da expedição.',
          nextRound: 'Próxima rodada',
          nextDest: 'Próximo destino',
          nextBlitz: 'Próximo destino ⚡',
          seeFinal: 'Ver resultado final',
          seeDuelFinal: 'Ver placar final',
          seeSurvSummary: 'Ver resumo da sobrevivência',
          viewSummary: 'Ver resumo final',
          playAgain: 'Jogar novamente',
          copyResult: 'Copiar resultado',
          viewOnMap: 'Ver no mapa',
          copiedToast: 'Resultado copiado!',
          copyFailToast: 'Não foi possível copiar automaticamente.',
          tryAgain: 'Tentar novamente',
          newBlitz: 'Novo Blitz 90s',
          rematch2p: 'Revanche 2P',
          playFree: 'Jogar Livre',
          yourPin: 'Seu palpite',
          p1WonRound: 'J1 venceu a rodada!',
          p2WonRound: 'J2 venceu a rodada!',
          tieRound: 'Empate na rodada!',
          p1Champ: 'Vitória do Jogador 1!',
          p2Champ: 'Vitória do Jogador 2!',
          tieChamp: 'Empate Épico!',
          survivedOne: 'rodada sobrevivida',
          survivedMany: 'rodadas sobrevividas',
          blitzRank: (n) => `${n} destinos marcados em 90s`,
          statRecord: 'Recorde',
          statBlitzRecord: 'Recorde Blitz',
          statAvgDist: 'Dist. média',
          statBestShot: 'Melhor tiro',
          timeoutSub: (hp) => `Tempo esgotado · ${hp} HP`,
          roundShort: (i, t) => `Rodada ${i}/${t}`,
          duelShort: (i, t) => `Duelo ${i}/${t}`,
          survShort: (i) => `Sobrevivência #${i}`,
          blitzShort: (i) => `Blitz #${i}`,
          newUnlock: (name, m) => `★ Novo na coleção: ${name} (${m})!`,
          upgradeUnlock: (name, m) => `⬆ Selo melhorado: ${name} agora é ${m}!`,
          medals: { gold: 'Ouro', silver: 'Prata', bronze: 'Bronze' },
          acc: { bullseye: 'Na mosca!', great: 'Excelente!', close: 'Muito perto', good: 'Bom palpite', far: 'Longe do alvo' },
          hit: { dead: 'Eliminado!', timeout: 'Tempo esgotado!', intactHeal: 'Intacto! +75 HP', intact: 'Intacto!', scratch: 'Arranhão', mod: 'Golpe moderado', heavy: 'Dano pesado', crit: 'Golpe crítico!' },
          ranks: ['Cartógrafo Lendário', 'Mestre da Geografia', 'Explorador Experiente', 'Viajante Curioso', 'Turista de Primeira Viagem'],
          survRanks: ['Lenda dos Sete Mares', 'Sobrevivente Global', 'Navegador Resiliente', 'Explorador em Campo', 'Primeira Expedição'],
          searchPlaceholder: 'Buscar lugar, evento ou país...',
          showingCount: (n) => `Mostrando ${n} ${n === 1 ? 'destino' : 'destinos'}`,
          playThisCollection: 'Jogar esta coleção',
          regionOpts: { all: 'Todas regiões', americas: 'Américas', europe: 'Europa', asia_oceania: 'Ásia & Oceania', africa: 'África' },
          statusOpts: { all: 'Todos', unlocked: 'Colecionados', locked: 'Bloqueados', gold: '🥇 Só Ouro' },
          sortOpts: { default: 'Padrão', az: 'A → Z', best: 'Mais precisos', unlocked: 'Desbloqueados' },
          packs: { all: 'Tudo (86)', history: '📜 Eventos Históricos', monuments: '🏛️ Monumentos & Prédios', museums: '🖼️ Museus', parks: '🌿 Parques', cities: '🏙️ Cidades', americas: 'Américas', europe: 'Europa', asia_oceania: 'Ásia & Oceania', africa: 'África' },
          packClean: { all: 'Tudo', history: 'História', monuments: 'Monumentos', museums: 'Museus', parks: 'Parques', cities: 'Cidades', americas: 'Américas', europe: 'Europa', asia_oceania: 'Ásia & Oceania', africa: 'África' },
          colFilters: { all: 'Todos', unlocked: 'Colecionados', history: '📜 História', monuments: '🏛️ Monumentos', museums: '🖼️ Museus', parks: '🌿 Parques', cities: '🏙️ Cidades' },
          months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
          catLabels: { history: '📜 Evento Histórico', monuments: '🏛️ Monumento', building: '🏢 Prédio Histórico', museums: '🖼️ Museu', parks: '🌿 Parque', cities: '🏙️ Cidade', region: '🏙️ Localidade' },
          regions: { europe: 'Europa', asia: 'Ásia', oceania: 'Oceania', namerica: 'América do Norte', samerica: 'América do Sul', camerica: 'América Central', caribbean: 'Caribe', africa: 'África' }
        },
        en: {
          docTitle: 'PINEVERTHING — World Geography, History & Map Collection',
          terrain: 'Terrain',
          satellite: 'Satellite',
          clean: 'Clean',
          openmaps: 'OpenMaps',
          openmapsBlocked: 'OpenMaps (OpenStreetMap) loads natively on GitHub Pages or in a standard browser.',
          collection: 'Collection',
          streakShort: 'Streak',
          p1Short: 'P1',
          p2Short: 'P2',
          player1: 'Player 1',
          player2: 'Player 2',
          startSubtitle: 'Pin historical events, monuments, museums, parks & world cities on a label-free map.',
          choosePack: 'Choose a Collection',
          dailyMode: 'Daily Challenge',
          fiveRounds: '5 rounds',
          survivalMode: 'Survival Mode',
          blitzSub: 'Race the clock',
          duelMode: '⚔️ 2P Duel',
          duelSub: 'Local pass & play',
          freeMode: 'Free Play',
          startCollection: '★ Collection',
          dailyWord: 'Daily',
          dailyDone: "You've already completed today's challenge!",
          bestSurvivalPrefix: 'Best Survival:',
          lightMode: 'Light',
          darkMode: 'Dark',
          passportTitle: 'PINEVERTHING Passport',
          passportSub: 'Pin within 1,000 km to collect · 🥇 ≤ 80 km · 🥈 ≤ 300 km · 🥉 ≤ 1,000 km',
          emptyCollection: 'No places collected in this filter yet. Play to unlock!',
          mapBtn: 'Map',
          unlockReq: 'Pin within 1,000 km',
          bestLabel: 'Best:',
          dropPin: 'Drop your pin on the map.',
          dropPinP1: 'Player 1: drop your pin while Player 2 looks away.',
          dropPinP2: 'Player 2: drop your pin on the map to compare!',
          adjustPin: 'Click elsewhere to adjust or confirm your guess.',
          adjustPinDuel: (n) => `Player ${n}: click elsewhere to adjust or confirm.`,
          confirmGuess: 'Confirm guess',
          confirmP1: 'Confirm Player 1',
          confirmP2: 'Confirm Player 2',
          turnP1: "Player 1's Turn",
          turnP2: "Player 2's Turn",
          p1SavedToast: "Player 1's pin locked! Player 2's turn.",
          radarActive: 'Radar active',
          radarLabel: 'Radar',
          noHints: 'No hints',
          radarMsg: (reg) => `📡 Radar active · Region: ${reg}`,
          distFromTarget: (d) => `<strong class="text-slate-900 font-semibold">${d}</strong> away from target`,
          timeoutNoPin: '<strong class="text-rose-500 font-semibold">Time up (50s)</strong> — no pin dropped',
          timeoutAutoToast: 'Time up! Pin automatically confirmed.',
          hpRemain: (hp, seq) => `${hp} / 1,000 HP left · Streak: ${seq}`,
          hpZero: 'Your HP hit 0! Expedition over.',
          nextRound: 'Next round',
          nextDest: 'Next destination',
          nextBlitz: 'Next destination ⚡',
          seeFinal: 'See final results',
          seeDuelFinal: 'See final scoreboard',
          seeSurvSummary: 'See survival summary',
          viewSummary: 'View final summary',
          playAgain: 'Play again',
          copyResult: 'Copy result',
          viewOnMap: 'View on map',
          copiedToast: 'Result copied!',
          copyFailToast: 'Could not copy automatically.',
          tryAgain: 'Try again',
          newBlitz: 'New Blitz 90s',
          rematch2p: '2P Rematch',
          playFree: 'Free Play',
          yourPin: 'Your guess',
          p1WonRound: 'P1 won the round!',
          p2WonRound: 'P2 won the round!',
          tieRound: 'Round tied!',
          p1Champ: 'Player 1 Wins!',
          p2Champ: 'Player 2 Wins!',
          tieChamp: 'Epic Draw!',
          survivedOne: 'round survived',
          survivedMany: 'rounds survived',
          blitzRank: (n) => `${n} places pinned in 90s`,
          statRecord: 'Best Streak',
          statBlitzRecord: 'Blitz Best',
          statAvgDist: 'Avg. dist.',
          statBestShot: 'Best pin',
          timeoutSub: (hp) => `Time up · ${hp} HP`,
          roundShort: (i, t) => `Round ${i}/${t}`,
          duelShort: (i, t) => `Duel ${i}/${t}`,
          survShort: (i) => `Survival #${i}`,
          blitzShort: (i) => `Blitz #${i}`,
          newUnlock: (name, m) => `★ Collected: ${name} (${m})!`,
          upgradeUnlock: (name, m) => `⬆ Upgraded: ${name} is now ${m}!`,
          medals: { gold: 'Gold', silver: 'Silver', bronze: 'Bronze' },
          acc: { bullseye: 'Bullseye!', great: 'Excellent!', close: 'Very close', good: 'Good guess', far: 'Far away' },
          hit: { dead: 'Eliminated!', timeout: 'Time up!', intactHeal: 'No damage! +75 HP', intact: 'No damage!', scratch: 'Scratch', mod: 'Moderate hit', heavy: 'Heavy hit', crit: 'Critical hit!' },
          ranks: ['Legendary Cartographer', 'Geography Master', 'Seasoned Explorer', 'Curious Traveler', 'First-Time Tourist'],
          survRanks: ['Legend of the Seven Seas', 'Global Survivor', 'Resilient Navigator', 'Field Explorer', 'First Expedition'],
          searchPlaceholder: 'Search place, event, or country...',
          showingCount: (n) => `Showing ${n} ${n === 1 ? 'destination' : 'destinations'}`,
          playThisCollection: 'Play this collection',
          regionOpts: { all: 'All regions', americas: 'Americas', europe: 'Europe', asia_oceania: 'Asia & Oceania', africa: 'Africa' },
          statusOpts: { all: 'All', unlocked: 'Collected', locked: 'Locked', gold: '🥇 Gold only' },
          sortOpts: { default: 'Default', az: 'A → Z', best: 'Most accurate', unlocked: 'Collected first' },
          packs: { all: 'All (86)', history: '📜 Historical Events', monuments: '🏛️ Monuments & Landmarks', museums: '🖼️ Museums', parks: '🌿 Parks', cities: '🏙️ Cities', americas: 'Americas', europe: 'Europe', asia_oceania: 'Asia & Oceania', africa: 'Africa' },
          packClean: { all: 'All', history: 'History', monuments: 'Monuments', museums: 'Museums', parks: 'Parks', cities: 'Cities', americas: 'Americas', europe: 'Europe', asia_oceania: 'Asia & Oceania', africa: 'Africa' },
          colFilters: { all: 'All', unlocked: 'Collected', history: '📜 History', monuments: '🏛️ Monuments', museums: '🖼️ Museums', parks: '🌿 Parks', cities: '🏙️ Cities' },
          months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          catLabels: { history: '📜 Historical Event', monuments: '🏛️ Monument', building: '🏢 Landmark Building', museums: '🖼️ Museum', parks: '🌿 Park', cities: '🏙️ City', region: '🏙️ Location' },
          regions: { europe: 'Europe', asia: 'Asia', oceania: 'Oceania', namerica: 'North America', samerica: 'South America', camerica: 'Central America', caribbean: 'Caribbean', africa: 'Africa' }
        }
      };

      // =========================================================================
      // 2. VERIFIED BILINGUAL PLACES COLLECTION (62 places)
      // =========================================================================
      const PLACES = [
        // --- HISTORICAL EVENTS (10) ---
        { id: 'hist_bastilha', namePt: 'Revolução Francesa — Queda da Bastilha (1789)', nameEn: 'French Revolution — Storming of the Bastille (1789)', detailPt: 'Place de la Bastille, Paris, França', detailEn: 'Place de la Bastille, Paris, France', lat: 48.8531, lng: 2.3692, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_comuna', namePt: 'Comuna de Paris (1871)', nameEn: 'Paris Commune (1871)', detailPt: 'Hôtel de Ville, Paris, França', detailEn: 'Hôtel de Ville, Paris, France', lat: 48.8564, lng: 2.3525, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history', 'monuments'] },
        { id: 'hist_bartolomeu', namePt: 'Noite de São Bartolomeu (1572)', nameEn: "St. Bartholomew's Day Massacre (1572)", detailPt: "Igreja Saint-Germain-l'Auxerrois, Paris, França", detailEn: "Saint-Germain-l'Auxerrois Church, Paris, France", lat: 48.8594, lng: 2.3411, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_putsch', namePt: 'Putsch da Cervejaria (1923)', nameEn: 'Beer Hall Putsch (1923)', detailPt: 'Bürgerbräukeller, Munique, Alemanha', detailEn: 'Bürgerbräukeller, Munich, Germany', lat: 48.1311, lng: 11.5939, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_waterloo', namePt: 'Batalha de Waterloo (1815)', nameEn: 'Battle of Waterloo (1815)', detailPt: 'Waterloo, Bélgica', detailEn: 'Waterloo, Belgium', lat: 50.6781, lng: 4.4122, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_diad', namePt: 'Dia D — Praia de Omaha (1944)', nameEn: 'D-Day — Omaha Beach (1944)', detailPt: 'Normandia, França', detailEn: 'Normandy, France', lat: 49.3689, lng: -0.8686, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_versalhes', namePt: 'Tratado de Versalhes (1919)', nameEn: 'Treaty of Versailles (1919)', detailPt: 'Palácio de Versalhes, França', detailEn: 'Palace of Versailles, France', lat: 48.8047, lng: 2.1203, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history', 'monuments'] },
        { id: 'hist_muro', namePt: 'Queda do Muro de Berlim (1989)', nameEn: 'Fall of the Berlin Wall (1989)', detailPt: 'Portão de Brandemburgo, Berlim, Alemanha', detailEn: 'Brandenburg Gate, Berlin, Germany', lat: 52.5163, lng: 13.3777, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history', 'monuments'] },
        { id: 'hist_inverno', namePt: 'Revolução Russa — Palácio de Inverno (1917)', nameEn: 'Russian Revolution — Winter Palace (1917)', detailPt: 'Palácio de Inverno / Hermitage, São Petersburgo, Rússia', detailEn: 'Winter Palace / Hermitage, Saint Petersburg, Russia', lat: 59.9405, lng: 30.3152, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history', 'monuments', 'museums'] },
        { id: 'hist_ipiranga', namePt: 'Independência do Brasil (1822)', nameEn: 'Independence of Brazil (1822)', detailPt: 'Museu do Ipiranga, São Paulo, Brasil', detailEn: 'Ipiranga Museum, São Paulo, Brazil', lat: -23.5856, lng: -46.6097, region: 'americas', regKey: 'samerica', category: 'history', catKey: 'history', tags: ['history', 'museums', 'monuments'] },

        // --- MONUMENTS & LANDMARK BUILDINGS (8) ---
        { id: 'mon_coliseu', namePt: 'Coliseu', nameEn: 'Colosseum', detailPt: 'Anfiteatro Flaviano, Roma, Itália', detailEn: 'Flavian Amphitheatre, Rome, Italy', lat: 41.8903, lng: 12.4922, region: 'europe', regKey: 'europe', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_tajmahal', namePt: 'Taj Mahal', nameEn: 'Taj Mahal', detailPt: 'Agra, Uttar Pradesh, Índia', detailEn: 'Agra, Uttar Pradesh, India', lat: 27.1750, lng: 78.0419, region: 'asia_oceania', regKey: 'asia', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_liberdade', namePt: 'Estátua da Liberdade', nameEn: 'Statue of Liberty', detailPt: 'Liberty Island, Nova York, EUA', detailEn: 'Liberty Island, New York, USA', lat: 40.6892, lng: -74.0444, region: 'americas', regKey: 'namerica', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_cristo', namePt: 'Cristo Redentor', nameEn: 'Christ the Redeemer', detailPt: 'Morro do Corcovado, Rio de Janeiro, Brasil', detailEn: 'Mount Corcovado, Rio de Janeiro, Brazil', lat: -22.9519, lng: -43.2106, region: 'americas', regKey: 'samerica', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_gize', namePt: 'Grande Pirâmide de Gizé', nameEn: 'Great Pyramid of Giza', detailPt: 'Planalto de Gizé, Egito', detailEn: 'Giza Plateau, Egypt', lat: 29.9792, lng: 31.1342, region: 'africa', regKey: 'africa', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_burj', namePt: 'Burj Khalifa', nameEn: 'Burj Khalifa', detailPt: 'Prédio mais alto do mundo, Dubai, Emirados Árabes', detailEn: "World's tallest building, Dubai, UAE", lat: 25.1971, lng: 55.2741, region: 'asia_oceania', regKey: 'asia', category: 'monuments', catKey: 'building', tags: ['monuments'] },
        { id: 'mon_sagrada', namePt: 'Basílica da Sagrada Família', nameEn: 'Sagrada Família Basilica', detailPt: 'Obra de Antoni Gaudí, Barcelona, Espanha', detailEn: 'Antoni Gaudí masterpiece, Barcelona, Spain', lat: 41.4037, lng: 2.1743, region: 'europe', regKey: 'europe', category: 'monuments', catKey: 'building', tags: ['monuments'] },
        { id: 'machupicchu', namePt: 'Machu Picchu', nameEn: 'Machu Picchu', detailPt: 'Cidadela Inca, Cusco, Peru', detailEn: 'Inca Citadel, Cusco, Peru', lat: -13.1548, lng: -72.5253, region: 'americas', regKey: 'samerica', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },

        // --- MUSEUMS (4) ---
        { id: 'mus_louvre', namePt: 'Museu do Louvre', nameEn: 'Louvre Museum', detailPt: 'Palácio do Louvre, Paris, França', detailEn: 'Louvre Palace, Paris, France', lat: 48.8600, lng: 2.3406, region: 'europe', regKey: 'europe', category: 'museums', catKey: 'museums', tags: ['museums', 'monuments'] },
        { id: 'mus_britanico', namePt: 'Museu Britânico', nameEn: 'British Museum', detailPt: 'Bloomsbury, Londres, Reino Unido', detailEn: 'Bloomsbury, London, United Kingdom', lat: 51.5194, lng: -0.1269, region: 'europe', regKey: 'europe', category: 'museums', catKey: 'museums', tags: ['museums'] },
        { id: 'mus_prado', namePt: 'Museu do Prado', nameEn: 'Museo del Prado', detailPt: 'Paseo del Prado, Madri, Espanha', detailEn: 'Paseo del Prado, Madrid, Spain', lat: 40.4137, lng: -3.6924, region: 'europe', regKey: 'europe', category: 'museums', catKey: 'museums', tags: ['museums'] },
        { id: 'mus_masp', namePt: 'MASP — Museu de Arte de São Paulo', nameEn: 'MASP — São Paulo Museum of Art', detailPt: 'Avenida Paulista, São Paulo, Brasil', detailEn: 'Paulista Avenue, São Paulo, Brazil', lat: -23.5611, lng: -46.6558, region: 'americas', regKey: 'samerica', category: 'museums', catKey: 'museums', tags: ['museums', 'monuments'] },

        // --- PARKS (4) ---
        { id: 'prk_central', namePt: 'Central Park', nameEn: 'Central Park', detailPt: 'Manhattan, Nova York, EUA', detailEn: 'Manhattan, New York City, USA', lat: 40.7822, lng: -73.9653, region: 'americas', regKey: 'namerica', category: 'parks', catKey: 'parks', tags: ['parks'] },
        { id: 'prk_ibirapuera', namePt: 'Parque Ibirapuera', nameEn: 'Ibirapuera Park', detailPt: 'São Paulo, Brasil', detailEn: 'São Paulo, Brazil', lat: -23.5883, lng: -46.6589, region: 'americas', regKey: 'samerica', category: 'parks', catKey: 'parks', tags: ['parks'] },
        { id: 'prk_yellowstone', namePt: 'Parque Nacional de Yellowstone', nameEn: 'Yellowstone National Park', detailPt: 'Wyoming / Montana / Idaho, EUA', detailEn: 'Wyoming / Montana / Idaho, USA', lat: 44.6000, lng: -110.5000, region: 'americas', regKey: 'namerica', category: 'parks', catKey: 'parks', tags: ['parks'] },
        { id: 'prk_serengeti', namePt: 'Parque Nacional Serengeti', nameEn: 'Serengeti National Park', detailPt: 'Norte da Tanzânia, África Oriental', detailEn: 'Northern Tanzania, East Africa', lat: -2.4000, lng: 34.6000, region: 'africa', regKey: 'africa', category: 'parks', catKey: 'parks', tags: ['parks'] },

        // --- WORLD CITIES & REGIONS (36) ---
        { id: 'sicily', namePt: 'Sicília, Itália', nameEn: 'Sicily, Italy', detailPt: 'Maior ilha do Mediterrâneo, Itália', detailEn: 'Largest island in the Mediterranean, Italy', lat: 37.6000, lng: 14.0154, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'region', tags: ['cities'] },
        { id: 'tokyo', namePt: 'Tóquio, Japão', nameEn: 'Tokyo, Japan', detailPt: 'Capital do Japão', detailEn: 'Capital of Japan', lat: 35.6762, lng: 139.6503, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'paris', namePt: 'Paris, França', nameEn: 'Paris, France', detailPt: 'Capital da França', detailEn: 'Capital of France', lat: 48.8566, lng: 2.3522, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'london', namePt: 'Londres, Reino Unido', nameEn: 'London, United Kingdom', detailPt: 'Capital do Reino Unido', detailEn: 'Capital of the United Kingdom', lat: 51.5074, lng: -0.1278, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'newyork', namePt: 'Nova York, EUA', nameEn: 'New York, USA', detailPt: 'Estado de Nova York, Estados Unidos', detailEn: 'New York State, United States', lat: 40.7128, lng: -74.0060, region: 'americas', regKey: 'namerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'sydney', namePt: 'Sydney, Austrália', nameEn: 'Sydney, Australia', detailPt: 'Nova Gales do Sul, Austrália', detailEn: 'New South Wales, Australia', lat: -33.8688, lng: 151.2093, region: 'asia_oceania', regKey: 'oceania', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'saopaulo', namePt: 'São Paulo, Brasil', nameEn: 'São Paulo, Brazil', detailPt: 'Região Sudeste, Brasil', detailEn: 'Southeast Brazil', lat: -23.5505, lng: -46.6333, region: 'americas', regKey: 'samerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'dubai', namePt: 'Dubai, Emirados Árabes', nameEn: 'Dubai, UAE', detailPt: 'Golfo Pérsico, Emirados Árabes Unidos', detailEn: 'Persian Gulf, United Arab Emirates', lat: 25.2048, lng: 55.2708, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'berlin', namePt: 'Berlim, Alemanha', nameEn: 'Berlin, Germany', detailPt: 'Capital da Alemanha', detailEn: 'Capital of Germany', lat: 52.5200, lng: 13.4050, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'toronto', namePt: 'Toronto, Canadá', nameEn: 'Toronto, Canada', detailPt: 'Ontário, Canadá', detailEn: 'Ontario, Canada', lat: 43.6532, lng: -79.3832, region: 'americas', regKey: 'namerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'mumbai', namePt: 'Mumbai, Índia', nameEn: 'Mumbai, India', detailPt: 'Maharashtra, costa oeste da Índia', detailEn: 'Maharashtra, western coast of India', lat: 19.0760, lng: 72.8777, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'mexicocity', namePt: 'Cidade do México, México', nameEn: 'Mexico City, Mexico', detailPt: 'Capital do México', detailEn: 'Capital of Mexico', lat: 19.4326, lng: -99.1332, region: 'americas', regKey: 'namerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'rome', namePt: 'Roma, Itália', nameEn: 'Rome, Italy', detailPt: 'Capital da Itália', detailEn: 'Capital of Italy', lat: 41.9028, lng: 12.4964, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'singapore', namePt: 'Singapura', nameEn: 'Singapore', detailPt: 'Cidade-Estado do Sudeste Asiático', detailEn: 'City-state in Southeast Asia', lat: 1.3521, lng: 103.8198, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'nairobi', namePt: 'Nairóbi, Quênia', nameEn: 'Nairobi, Kenya', detailPt: 'Capital do Quênia', detailEn: 'Capital of Kenya', lat: -1.2921, lng: 36.8219, region: 'africa', regKey: 'africa', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'bangkok', namePt: 'Bangkok, Tailândia', nameEn: 'Bangkok, Thailand', detailPt: 'Capital da Tailândia', detailEn: 'Capital of Thailand', lat: 13.7560, lng: 100.5020, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'reykjavik', namePt: 'Reykjavik, Islândia', nameEn: 'Reykjavik, Iceland', detailPt: 'Capital mais ao norte do mundo, Islândia', detailEn: "World's northernmost capital, Iceland", lat: 64.1000, lng: -21.9000, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'capetown', namePt: 'Cidade do Cabo, África do Sul', nameEn: 'Cape Town, South Africa', detailPt: 'Extremo sul da África', detailEn: 'Southern tip of Africa', lat: -33.9167, lng: 18.3667, region: 'africa', regKey: 'africa', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'cairo', namePt: 'Cairo, Egito', nameEn: 'Cairo, Egypt', detailPt: 'Capital do Egito, rio Nilo', detailEn: 'Capital of Egypt, Nile River', lat: 30.0392, lng: 31.2394, region: 'africa', regKey: 'africa', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'buenosaires', namePt: 'Buenos Aires, Argentina', nameEn: 'Buenos Aires, Argentina', detailPt: 'Capital da Argentina', detailEn: 'Capital of Argentina', lat: -34.5833, lng: -58.3667, region: 'americas', regKey: 'samerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'oslo', namePt: 'Oslo, Noruega', nameEn: 'Oslo, Norway', detailPt: 'Capital da Noruega', detailEn: 'Capital of Norway', lat: 59.9500, lng: 10.7000, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'stockholm', namePt: 'Estocolmo, Suécia', nameEn: 'Stockholm, Sweden', detailPt: 'Capital da Suécia', detailEn: 'Capital of Sweden', lat: 59.2833, lng: 18.0500, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'venice', namePt: 'Veneza, Itália', nameEn: 'Venice, Italy', detailPt: 'Lagoa de Veneza, Vêneto, Itália', detailEn: 'Venetian Lagoon, Veneto, Italy', lat: 45.4333, lng: 12.3333, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'budapest', namePt: 'Budapeste, Hungria', nameEn: 'Budapest, Hungary', detailPt: 'Capital da Hungria, rio Danúbio', detailEn: 'Capital of Hungary, Danube River', lat: 47.5000, lng: 19.0833, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'bucharest', namePt: 'Bucareste, Romênia', nameEn: 'Bucharest, Romania', detailPt: 'Capital da Romênia', detailEn: 'Capital of Romania', lat: 44.4167, lng: 26.1167, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'panama', namePt: 'Cidade do Panamá, Panamá', nameEn: 'Panama City, Panama', detailPt: 'Canal do Panamá, América Central', detailEn: 'Panama Canal, Central America', lat: 8.9667, lng: -79.5333, region: 'americas', regKey: 'camerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'perth', namePt: 'Perth, Austrália', nameEn: 'Perth, Australia', detailPt: 'Austrália Ocidental', detailEn: 'Western Australia', lat: -31.9500, lng: 115.8667, region: 'asia_oceania', regKey: 'oceania', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'lima', namePt: 'Lima, Peru', nameEn: 'Lima, Peru', detailPt: 'Capital do Peru, costa do Pacífico', detailEn: 'Capital of Peru, Pacific Coast', lat: -12.0500, lng: -77.0500, region: 'americas', regKey: 'samerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'beijing', namePt: 'Pequim, China', nameEn: 'Beijing, China', detailPt: 'Capital da China', detailEn: 'Capital of China', lat: 39.9289, lng: 116.3883, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'shanghai', namePt: 'Xangai, China', nameEn: 'Shanghai, China', detailPt: 'Delta do rio Yangtzé, China', detailEn: 'Yangtze River Delta, China', lat: 31.0456, lng: 121.3997, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'jakarta', namePt: 'Jacarta, Indonésia', nameEn: 'Jakarta, Indonesia', detailPt: 'Ilha de Java, Indonésia', detailEn: 'Java Island, Indonesia', lat: -6.1744, lng: 106.8294, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'montevideo', namePt: 'Montevidéu, Uruguai', nameEn: 'Montevideo, Uruguay', detailPt: 'Capital do Uruguai, Rio da Prata', detailEn: 'Capital of Uruguay, Río de la Plata', lat: -34.8581, lng: -56.1708, region: 'americas', regKey: 'samerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'kinshasa', namePt: 'Kinshasa, RD Congo', nameEn: 'Kinshasa, DR Congo', detailPt: 'Capital da RD Congo', detailEn: 'Capital of DR Congo', lat: -4.3000, lng: 15.3000, region: 'africa', regKey: 'africa', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'caracas', namePt: 'Caracas, Venezuela', nameEn: 'Caracas, Venezuela', detailPt: 'Capital da Venezuela', detailEn: 'Capital of Venezuela', lat: 10.5000, lng: -66.9666, region: 'americas', regKey: 'samerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'antananarivo', namePt: 'Antananarivo, Madagascar', nameEn: 'Antananarivo, Madagascar', detailPt: 'Capital de Madagascar', detailEn: 'Capital of Madagascar', lat: -18.8333, lng: 47.5500, region: 'africa', regKey: 'africa', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'tehran', namePt: 'Teerã, Irã', nameEn: 'Tehran, Iran', detailPt: 'Capital do Irã', detailEn: 'Capital of Iran', lat: 35.7500, lng: 51.7500, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },
        // --- MORE HISTORICAL EVENTS (+6 -> 16 total) ---
        { id: 'hist_stalingrado', namePt: 'Batalha de Stalingrado (1942–43)', nameEn: 'Battle of Stalingrad (1942–43)', detailPt: 'Mamayev Kurgan, Volgogrado, Rússia', detailEn: 'Mamayev Kurgan, Volgograd, Russia', lat: 48.7413, lng: 44.5354, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history', 'monuments'] },
        { id: 'hist_pearlharbor', namePt: 'Ataque a Pearl Harbor (1941)', nameEn: 'Attack on Pearl Harbor (1941)', detailPt: 'Oʻahu, Havaí, EUA', detailEn: 'Oʻahu, Hawaii, USA', lat: 21.3679, lng: -157.9771, region: 'americas', regKey: 'namerica', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_pompeia', namePt: 'Erupção do Vesúvio — Pompeia (79 d.C.)', nameEn: 'Eruption of Vesuvius — Pompeii (79 AD)', detailPt: 'Pompeia, Campânia, Itália', detailEn: 'Pompeii, Campania, Italy', lat: 40.7500, lng: 14.4861, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history', 'monuments'] },
        { id: 'hist_gettysburg', namePt: 'Batalha de Gettysburg (1863)', nameEn: 'Battle of Gettysburg (1863)', detailPt: 'Gettysburg, Pensilvânia, EUA', detailEn: 'Gettysburg, Pennsylvania, USA', lat: 39.8114, lng: -77.2258, region: 'americas', regKey: 'namerica', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_termopilas', namePt: 'Batalha das Termópilas (480 a.C.)', nameEn: 'Battle of Thermopylae (480 BC)', detailPt: 'Termópilas, Grécia Central', detailEn: 'Thermopylae, Central Greece', lat: 38.7958, lng: 22.5369, region: 'europe', regKey: 'europe', category: 'history', catKey: 'history', tags: ['history'] },
        { id: 'hist_hiroshima', namePt: 'Bombardeio de Hiroshima (1945)', nameEn: 'Atomic Bombing of Hiroshima (1945)', detailPt: 'Cúpula da Bomba Atômica, Hiroshima, Japão', detailEn: 'Atomic Bomb Dome, Hiroshima, Japan', lat: 34.3956, lng: 132.4536, region: 'asia_oceania', regKey: 'asia', category: 'history', catKey: 'history', tags: ['history', 'monuments'] },

        // --- MORE MONUMENTS & BUILDINGS (+6) ---
        { id: 'mon_eiffel', namePt: 'Torre Eiffel', nameEn: 'Eiffel Tower', detailPt: 'Champ de Mars, Paris, França', detailEn: 'Champ de Mars, Paris, France', lat: 48.8582, lng: 2.2945, region: 'europe', regKey: 'europe', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_partenon', namePt: 'Partenon (Acrópole)', nameEn: 'Parthenon (Acropolis)', detailPt: 'Atenas, Grécia', detailEn: 'Athens, Greece', lat: 37.9715, lng: 23.7266, region: 'europe', regKey: 'europe', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_angkor', namePt: 'Angkor Wat', nameEn: 'Angkor Wat', detailPt: 'Siem Reap, Camboja', detailEn: 'Siem Reap, Cambodia', lat: 13.4125, lng: 103.8667, region: 'asia_oceania', regKey: 'asia', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_petra', namePt: 'Petra', nameEn: 'Petra', detailPt: "Ma'an, Jordânia", detailEn: "Ma'an, Jordan", lat: 30.3286, lng: 35.4419, region: 'asia_oceania', regKey: 'asia', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },
        { id: 'mon_opera', namePt: 'Sydney Opera House', nameEn: 'Sydney Opera House', detailPt: 'Bennelong Point, Sydney, Austrália', detailEn: 'Bennelong Point, Sydney, Australia', lat: -33.8568, lng: 151.2151, region: 'asia_oceania', regKey: 'oceania', category: 'monuments', catKey: 'building', tags: ['monuments'] },
        { id: 'mon_stonehenge', namePt: 'Stonehenge', nameEn: 'Stonehenge', detailPt: 'Salisbury Plain, Wiltshire, Reino Unido', detailEn: 'Salisbury Plain, Wiltshire, United Kingdom', lat: 51.1789, lng: -1.8261, region: 'europe', regKey: 'europe', category: 'monuments', catKey: 'monuments', tags: ['monuments'] },

        // --- MORE MUSEUMS (+4) ---
        { id: 'mus_met', namePt: 'Metropolitan Museum of Art (The Met)', nameEn: 'The Metropolitan Museum of Art (The Met)', detailPt: 'Quinta Avenida, Nova York, EUA', detailEn: 'Fifth Avenue, New York City, USA', lat: 40.7794, lng: -73.9631, region: 'americas', regKey: 'namerica', category: 'museums', catKey: 'museums', tags: ['museums'] },
        { id: 'mus_uffizi', namePt: 'Galeria Uffizi', nameEn: 'Uffizi Gallery', detailPt: 'Florença, Toscana, Itália', detailEn: 'Florence, Tuscany, Italy', lat: 43.7683, lng: 11.2553, region: 'europe', regKey: 'europe', category: 'museums', catKey: 'museums', tags: ['museums'] },
        { id: 'mus_vangogh', namePt: 'Museu Van Gogh', nameEn: 'Van Gogh Museum', detailPt: 'Museumplein, Amsterdã, Países Baixos', detailEn: 'Museumplein, Amsterdam, Netherlands', lat: 52.3583, lng: 4.8811, region: 'europe', regKey: 'europe', category: 'museums', catKey: 'museums', tags: ['museums'] },
        { id: 'mus_amanha', namePt: 'Museu do Amanhã', nameEn: 'Museum of Tomorrow', detailPt: 'Praça Mauá, Rio de Janeiro, Brasil', detailEn: 'Praça Mauá, Rio de Janeiro, Brazil', lat: -22.8939, lng: -43.1792, region: 'americas', regKey: 'samerica', category: 'museums', catKey: 'museums', tags: ['museums', 'monuments'] },

        // --- MORE PARKS (+4) ---
        { id: 'prk_banff', namePt: 'Parque Nacional Banff', nameEn: 'Banff National Park', detailPt: 'Montanhas Rochosas, Alberta, Canadá', detailEn: 'Rocky Mountains, Alberta, Canada', lat: 51.5000, lng: -116.0000, region: 'americas', regKey: 'namerica', category: 'parks', catKey: 'parks', tags: ['parks'] },
        { id: 'prk_iguacu', namePt: 'Parque Nacional do Iguaçu', nameEn: 'Iguaçu National Park', detailPt: 'Foz do Iguaçu, Paraná, Brasil', detailEn: 'Foz do Iguaçu, Paraná, Brazil', lat: -25.6830, lng: -54.4330, region: 'americas', regKey: 'samerica', category: 'parks', catKey: 'parks', tags: ['parks'] },
        { id: 'prk_kruger', namePt: 'Parque Nacional Kruger', nameEn: 'Kruger National Park', detailPt: 'Limpopo & Mpumalanga, África do Sul', detailEn: 'Limpopo & Mpumalanga, South Africa', lat: -24.0000, lng: 31.5000, region: 'africa', regKey: 'africa', category: 'parks', catKey: 'parks', tags: ['parks'] },
        { id: 'prk_paine', namePt: 'Parque Nacional Torres del Paine', nameEn: 'Torres del Paine National Park', detailPt: 'Patagônia, Magallanes, Chile', detailEn: 'Patagonia, Magallanes, Chile', lat: -51.0000, lng: -73.0000, region: 'americas', regKey: 'samerica', category: 'parks', catKey: 'parks', tags: ['parks'] },

        // --- MORE CITIES (+4) ---
        { id: 'rio', namePt: 'Rio de Janeiro, Brasil', nameEn: 'Rio de Janeiro, Brazil', detailPt: 'Costa sudeste, Brasil', detailEn: 'Southeast coast, Brazil', lat: -22.9333, lng: -43.3333, region: 'americas', regKey: 'samerica', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'stpetersburg', namePt: 'São Petersburgo, Rússia', nameEn: 'Saint Petersburg, Russia', detailPt: 'Golfo da Finlândia, Rússia', detailEn: 'Gulf of Finland, Russia', lat: 59.8944, lng: 30.2642, region: 'europe', regKey: 'europe', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'santodomingo', namePt: 'Santo Domingo, Rep. Dominicana', nameEn: 'Santo Domingo, Dominican Republic', detailPt: 'Capital da República Dominicana', detailEn: 'Capital of the Dominican Republic', lat: 18.4667, lng: -69.9000, region: 'americas', regKey: 'caribbean', category: 'cities', catKey: 'cities', tags: ['cities'] },
        { id: 'kolkata', namePt: 'Calcutá, Índia', nameEn: 'Kolkata, India', detailPt: 'Bengala Ocidental, Índia', detailEn: 'West Bengal, India', lat: 22.5697, lng: 88.3697, region: 'asia_oceania', regKey: 'asia', category: 'cities', catKey: 'cities', tags: ['cities'] },

      ];

      const PACK_KEYS = ['all', 'history', 'monuments', 'museums', 'parks', 'cities', 'americas', 'europe', 'asia_oceania', 'africa'];
      const COL_FILTER_KEYS = ['all', 'history', 'monuments', 'museums', 'parks', 'cities'];

      const ROUNDS_PER_GAME = 5;
      const MAX_ROUND_POINTS = 1000;
      const MAX_HP = 1000;
      const SAFE_RADIUS_KM = 50;
      const SURVIVAL_HEAL_HP = 75;
      const SURVIVAL_ROUND_SECONDS = 50;
      const SURVIVAL_TIMEOUT_DAMAGE = 350;
      const DAMAGE_PER_KM = 0.22;
      const BLITZ_TOTAL_SECONDS = 90;
      const BLITZ_BONUS_SECONDS = 5;

      function T() {
        return I18N[state.lang] || I18N.pt;
      }

      function pName(p) {
        return state.lang === 'en' ? p.nameEn : p.namePt;
      }

      function pDetail(p) {
        return state.lang === 'en' ? p.detailEn : p.detailPt;
      }

      function pRegion(p) {
        return T().regions[p.regKey] || '';
      }

      function pCatLabel(p) {
        return T().catLabels[p.catKey] || '';
      }

      function fmtNum(n) {
        return Number(n).toLocaleString(state.lang === 'en' ? 'en-US' : 'pt-BR');
      }

      function getPackPlaces(packKey) {
        if (packKey === 'history') return PLACES.filter((p) => p.tags.includes('history'));
        if (packKey === 'monuments') return PLACES.filter((p) => p.tags.includes('monuments'));
        if (packKey === 'museums') return PLACES.filter((p) => p.tags.includes('museums'));
        if (packKey === 'parks') return PLACES.filter((p) => p.tags.includes('parks'));
        if (packKey === 'cities') return PLACES.filter((p) => p.tags.includes('cities'));
        if (packKey === 'americas') return PLACES.filter((p) => p.region === 'americas');
        if (packKey === 'europe') return PLACES.filter((p) => p.region === 'europe');
        if (packKey === 'asia_oceania') return PLACES.filter((p) => p.region === 'asia_oceania');
        if (packKey === 'africa') return PLACES.filter((p) => p.region === 'africa');
        return PLACES.slice();
      }

      // =========================================================================
      // 3. AUDIO SYNTHESIS
      // =========================================================================
      const AudioFX = {
        ctx: null,
        muted: false,
        ensure() {
          if (this.muted) return null;
          if (!this.ctx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) this.ctx = new Ctx();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
          return this.ctx;
        },
        playPinDrop() {
          const ctx = this.ensure();
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(280, now + 0.08);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.1);
        },
        playTick(urgent) {
          const ctx = this.ensure();
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(urgent ? 880 : 660, now);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.055);
        },
        playRadar() {
          const ctx = this.ensure();
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.24);
        },
        playReveal(score) {
          const ctx = this.ensure();
          if (!ctx) return;
          const now = ctx.currentTime;
          const notes = score >= 850 ? [523.25, 659.25, 783.99]
                      : score >= 550 ? [440, 554.37]
                      : [330, 293.66];
          notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            const t = now + i * 0.085;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.12, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.3);
          });
        },
        playDamage(damage, isDead) {
          const ctx = this.ensure();
          if (!ctx) return;
          const now = ctx.currentTime;
          if (damage === 0) {
            this.playReveal(950);
            return;
          }
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = isDead ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(isDead ? 200 : 260, now);
          osc.frequency.exponentialRampToValueAtTime(isDead ? 68 : 110, now + (isDead ? 0.42 : 0.2));
          gain.gain.setValueAtTime(isDead ? 0.15 : 0.13, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + (isDead ? 0.45 : 0.22));
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + (isDead ? 0.46 : 0.24));
        },
        playFinish() {
          const ctx = this.ensure();
          if (!ctx) return;
          const now = ctx.currentTime;
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            const t = now + i * 0.09;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.11, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.36);
          });
        }
      };

      // =========================================================================
      // 4. DAILY SEED & GEO MATH
      // =========================================================================
      function getDailyMeta() {
        const now = new Date();
        const anchor = Date.UTC(2026, 11, 3);
        const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        const diffDays = Math.floor((todayUtc - anchor) / 86400000);
        const edition = Math.max(1, 115 + diffDays);
        const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        return { edition, day: now.getDate(), monthIdx: now.getMonth(), key };
      }

      function formatDailyDate() {
        const m = T().months[dailyMeta.monthIdx];
        return state.lang === 'en' ? `${m} ${dailyMeta.day}` : `${dailyMeta.day} ${m}`;
      }

      function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
          a |= 0;
          a = (a + 0x6D2B79F5) | 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function shuffleArray(arr, rng) {
        const copy = arr.slice();
        const rand = rng || Math.random;
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      }

      function pickDailyPlaces(edition) {
        const rng = mulberry32(edition * 7919 + 1337);
        const hist = shuffleArray(PLACES.filter((p) => p.category === 'history'), rng);
        const cultural = shuffleArray(PLACES.filter((p) => ['monuments', 'museums', 'parks'].includes(p.category)), rng);
        const cities = shuffleArray(PLACES.filter((p) => p.category === 'cities'), rng);
        return shuffleArray([hist[0], cultural[0], hist[1], cities[0], cities[1]], rng);
      }

      function haversineKm(lat1, lng1, lat2, lng2) {
        const toRad = (deg) => (deg * Math.PI) / 180;
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLng = toRad(lng2 - lng1);
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
          Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      }

      function calculateScore(distKm) {
        if (distKm <= 25) return MAX_ROUND_POINTS;
        return Math.max(0, Math.round(MAX_ROUND_POINTS * Math.exp(-distKm / 1800)));
      }

      function calculateSurvivalDamage(distKm) {
        if (distKm <= SAFE_RADIUS_KM) return 0;
        return Math.min(MAX_HP, Math.round((distKm - SAFE_RADIUS_KM) * DAMAGE_PER_KM));
      }

      function getMedalTier(distKm) {
        const m = T().medals;
        if (distKm <= 80) return { tier: 3, key: 'gold', emoji: '🥇', label: m.gold };
        if (distKm <= 300) return { tier: 2, key: 'silver', emoji: '🥈', label: m.silver };
        if (distKm <= 1000) return { tier: 1, key: 'bronze', emoji: '🥉', label: m.bronze };
        return null;
      }

      function getAccuracyInfo(score) {
        const a = T().acc;
        if (score >= 950) return { label: a.bullseye, emoji: '🟩', bg: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-500' };
        if (score >= 800) return { label: a.great, emoji: '🟩', bg: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-500' };
        if (score >= 550) return { label: a.close, emoji: '🟨', bg: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500' };
        if (score >= 300) return { label: a.good, emoji: '🟧', bg: 'bg-orange-100 text-orange-800', bar: 'bg-orange-500' };
        return { label: a.far, emoji: '🟥', bg: 'bg-rose-100 text-rose-800', bar: 'bg-rose-500' };
      }

      function getSurvivalHitInfo(damage, hpAfter, timedOut, healed) {
        const h = T().hit;
        if (hpAfter <= 0) return { label: timedOut ? h.timeout : h.dead, emoji: '💀', bg: 'bg-rose-100 text-rose-800' };
        if (timedOut) return { label: h.timeout, emoji: '⏱️', bg: 'bg-rose-100 text-rose-800' };
        if (damage === 0) return { label: healed > 0 ? h.intactHeal : h.intact, emoji: '🛡️', bg: 'bg-emerald-100 text-emerald-800' };
        if (damage <= 120) return { label: h.scratch, emoji: '🟩', bg: 'bg-emerald-100 text-emerald-800' };
        if (damage <= 280) return { label: h.mod, emoji: '🟨', bg: 'bg-amber-100 text-amber-800' };
        if (damage <= 500) return { label: h.heavy, emoji: '🟧', bg: 'bg-orange-100 text-orange-800' };
        return { label: h.crit, emoji: '🟥', bg: 'bg-rose-100 text-rose-800' };
      }

      function getRankTitle(totalScore) {
        const r = T().ranks;
        if (totalScore >= 4600) return r[0];
        if (totalScore >= 4000) return r[1];
        if (totalScore >= 3200) return r[2];
        if (totalScore >= 2200) return r[3];
        return r[4];
      }

      function getSurvivalRank(survived) {
        const r = T().survRanks;
        if (survived >= 15) return r[0];
        if (survived >= 10) return r[1];
        if (survived >= 6) return r[2];
        if (survived >= 3) return r[3];
        return r[4];
      }

      function formatDistance(km, unit) {
        if (unit === 'mi') {
          const mi = km * 0.621371;
          return mi < 10 ? `${mi.toFixed(1)} mi` : `${fmtNum(Math.round(mi))} mi`;
        }
        return km < 10 ? `${km.toFixed(1)} km` : `${fmtNum(Math.round(km))} km`;
      }

      function normalizeLng(lng) {
        return ((((lng + 180) % 360) + 360) % 360) - 180;
      }

      function interpolateGreatCircle(lat1, lng1, lat2, lng2, steps) {
        const toRad = Math.PI / 180;
        const toDeg = 180 / Math.PI;
        const p1 = lat1 * toRad;
        const l1 = lng1 * toRad;
        const p2 = lat2 * toRad;
        const l2 = lng2 * toRad;

        const d = 2 * Math.asin(Math.sqrt(
          Math.pow(Math.sin((p2 - p1) / 2), 2) +
          Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin((l2 - l1) / 2), 2)
        ));

        if (d < 1e-6) return [[lat1, lng1], [lat2, lng2]];

        const points = [];
        let prevLng = null;
        for (let i = 0; i <= steps; i++) {
          const f = i / steps;
          const A = Math.sin((1 - f) * d) / Math.sin(d);
          const B = Math.sin(f * d) / Math.sin(d);
          const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
          const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
          const z = A * Math.sin(p1) + B * Math.sin(p2);
          const lat = Math.atan2(z, Math.sqrt(x * x + y * y)) * toDeg;
          let lng = Math.atan2(y, x) * toDeg;
          if (prevLng !== null) {
            while (lng - prevLng > 180) lng -= 360;
            while (lng - prevLng < -180) lng += 360;
          }
          prevLng = lng;
          points.push([lat, lng]);
        }
        return points;
      }

      // =========================================================================
      // 5. STATE & STORAGE
      // =========================================================================
      const dailyMeta = getDailyMeta();
      const DAILY_STORAGE_KEY = `pineverthing_daily_${dailyMeta.key}`;
      const SURVIVAL_BEST_KEY = 'pineverthing_survival_best';
      const BLITZ_BEST_KEY = 'pineverthing_blitz_best';
      const COLLECTION_KEY = 'pineverthing_collection_v1';
      const PREFS_KEY = 'pineverthing_prefs_v1';

      const state = {
        lang: 'pt', // 'pt' | 'en'
        darkMode: true,
        mode: 'daily',
        pack: 'all',
        phase: 'start',
        unit: 'km',
        layerStyle: 'terrain',
        rounds: [],
        endlessDeck: [],
        currentIndex: 0,
        guess: null,
        results: [],
        totalScore: 0,
        displayedScore: 0,
        hp: MAX_HP,
        displayedHp: MAX_HP,
        survivedCount: 0,
        bestSurvival: 0,
        bestBlitz: 0,
        combo: 0,
        timerInterval: null,
        survivalTimeLeft: SURVIVAL_ROUND_SECONDS,
        blitzTimeLeft: BLITZ_TOTAL_SECONDS,
        hintUsedThisRound: false,
        freeHintsLeft: 2,
        radarCircleData: null,
        duelTurn: 1,
        duelP1Guess: null,
        duelP1Score: 0,
        duelP2Score: 0,
        collection: {},
        colFilter: 'all',
        colSearch: '',
        colRegion: 'all',
        colStatus: 'all',
        colSort: 'default'
      };

      function safeReadJSON(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
          return fallback;
        }
      }

      function safeWriteJSON(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
          // Ignore storage errors
        }
      }

      function savePrefs() {
        safeWriteJSON(PREFS_KEY, { lang: state.lang, darkMode: state.darkMode, unit: state.unit });
      }

      function recordCollectionProgress(place, distKm) {
        const medal = getMedalTier(distKm);
        if (!medal) return null;
        const prev = state.collection[place.id];
        const isNew = !prev;
        const upgraded = prev && medal.tier > prev.tier;
        state.collection[place.id] = {
          bestDistKm: prev ? Math.min(prev.bestDistKm, distKm) : distKm,
          tier: prev ? Math.max(prev.tier, medal.tier) : medal.tier,
          count: prev ? prev.count + 1 : 1
        };
        safeWriteJSON(COLLECTION_KEY, state.collection);
        updateCollectionCounters();
        const shortN = shortPlaceLabel(place);
        if (isNew) return T().newUnlock(shortN, `${medal.emoji} ${medal.label}`);
        if (upgraded) return T().upgradeUnlock(shortN, `${medal.emoji} ${medal.label}`);
        return null;
      }

      // =========================================================================
      // 6. DOM REFERENCES
      // =========================================================================
      const els = {
        map: document.getElementById('map'),
        btnHome: document.getElementById('btn-home'),
        hudEdition: document.getElementById('hud-edition'),
        layerTerrain: document.getElementById('layer-terrain'),
        layerSatellite: document.getElementById('layer-satellite'),
        layerClean: document.getElementById('layer-clean'),
        layerOpenmaps: document.getElementById('layer-openmaps'),
        btnOpenCollection: document.getElementById('btn-open-collection'),
        hudCollectionLabel: document.getElementById('hud-collection-label'),
        hudCollectionCount: document.getElementById('hud-collection-count'),
        btnLang: document.getElementById('btn-lang'),
        btnTheme: document.getElementById('btn-theme'),
        iconSun: document.getElementById('icon-sun'),
        iconMoon: document.getElementById('icon-moon'),
        btnUnit: document.getElementById('btn-unit'),
        btnSound: document.getElementById('btn-sound'),
        iconSoundOn: document.getElementById('icon-sound-on'),
        iconSoundOff: document.getElementById('icon-sound-off'),
        hudComboPill: document.getElementById('hud-combo-pill'),
        hudComboText: document.getElementById('hud-combo-text'),
        hudScoreBox: document.getElementById('hud-score-box'),
        roundDots: document.getElementById('round-dots'),
        hudScore: document.getElementById('hud-score'),
        hudSurvivalBox: document.getElementById('hud-survival-box'),
        hudHpBar: document.getElementById('hud-hp-bar'),
        hudHpText: document.getElementById('hud-hp-text'),
        hudSurvivalTimerWrap: document.getElementById('hud-survival-timer-wrap'),
        hudSurvivalTimer: document.getElementById('hud-survival-timer'),
        hudStreakLabel: document.getElementById('hud-streak-label'),
        hudStreak: document.getElementById('hud-streak'),
        hudBlitzBox: document.getElementById('hud-blitz-box'),
        hudBlitzTimerWrap: document.getElementById('hud-blitz-timer-wrap'),
        hudBlitzTimer: document.getElementById('hud-blitz-timer'),
        hudBlitzScore: document.getElementById('hud-blitz-score'),
        hudDuelBox: document.getElementById('hud-duel-box'),
        hudDuelP1Lbl: document.getElementById('hud-duel-p1-lbl'),
        hudDuelP1: document.getElementById('hud-duel-p1'),
        hudDuelP2Lbl: document.getElementById('hud-duel-p2-lbl'),
        hudDuelP2: document.getElementById('hud-duel-p2'),
        btnZoomIn: document.getElementById('btn-zoom-in'),
        btnZoomOut: document.getElementById('btn-zoom-out'),
        btnZoomReset: document.getElementById('btn-zoom-reset'),
        gameCard: document.getElementById('game-card'),
        cardTimerTrack: document.getElementById('card-timer-track'),
        cardTimerFill: document.getElementById('card-timer-fill'),
        roundLabel: document.getElementById('round-label'),
        categoryPill: document.getElementById('category-pill'),
        duelTurnBadge: document.getElementById('duel-turn-badge'),
        resultBadge: document.getElementById('result-badge'),
        placeName: document.getElementById('place-name'),
        placeDetailReveal: document.getElementById('place-detail-reveal'),
        btnRadarHint: document.getElementById('btn-radar-hint'),
        radarHintLabel: document.getElementById('radar-hint-label'),
        hintFeedback: document.getElementById('hint-feedback'),
        placingControls: document.getElementById('placing-controls'),
        pinHint: document.getElementById('pin-hint'),
        btnConfirm: document.getElementById('btn-confirm'),
        revealedControls: document.getElementById('revealed-controls'),
        singleRevealRow: document.getElementById('single-reveal-row'),
        distanceText: document.getElementById('distance-text'),
        roundPointsText: document.getElementById('round-points-text'),
        duelRevealGrid: document.getElementById('duel-reveal-grid'),
        duelP1Title: document.getElementById('duel-p1-title'),
        duelP1Dist: document.getElementById('duel-p1-dist'),
        duelP1Pts: document.getElementById('duel-p1-pts'),
        duelP2Title: document.getElementById('duel-p2-title'),
        duelP2Dist: document.getElementById('duel-p2-dist'),
        duelP2Pts: document.getElementById('duel-p2-pts'),
        scoreBarTrack: document.getElementById('score-bar-track'),
        roundScoreBar: document.getElementById('round-score-bar'),
        survivalHpSub: document.getElementById('survival-hp-sub'),
        collectionUnlockNote: document.getElementById('collection-unlock-note'),
        btnNext: document.getElementById('btn-next'),
        exploreBar: document.getElementById('explore-bar'),
        btnShowSummary: document.getElementById('btn-show-summary'),
        btnExploreAgain: document.getElementById('btn-explore-again'),
        startModal: document.getElementById('start-modal'),
        startLangPt: document.getElementById('start-lang-pt'),
        startLangEn: document.getElementById('start-lang-en'),
        startThemeToggle: document.getElementById('start-theme-toggle'),
        startThemeIcon: document.getElementById('start-theme-icon'),
        startThemeLabel: document.getElementById('start-theme-label'),
        startSubtitle: document.getElementById('start-subtitle'),
        startPackTitle: document.getElementById('start-pack-title'),
        packSelector: document.getElementById('pack-selector'),
        btnStartDaily: document.getElementById('btn-start-daily'),
        lblModeDaily: document.getElementById('lbl-mode-daily'),
        lblModeDailySub: document.getElementById('lbl-mode-daily-sub'),
        btnStartSurvival: document.getElementById('btn-start-survival'),
        lblModeSurvival: document.getElementById('lbl-mode-survival'),
        btnStartBlitz: document.getElementById('btn-start-blitz'),
        lblModeBlitzSub: document.getElementById('lbl-mode-blitz-sub'),
        btnStartDuel: document.getElementById('btn-start-duel'),
        lblModeDuel: document.getElementById('lbl-mode-duel'),
        lblModeDuelSub: document.getElementById('lbl-mode-duel-sub'),
        btnStartFree: document.getElementById('btn-start-free'),
        btnStartCollection: document.getElementById('btn-start-collection'),
        lblStartCollection: document.getElementById('lbl-start-collection'),
        startCollectionBadge: document.getElementById('start-collection-badge'),
        metaDailyWord: document.getElementById('meta-daily-word'),
        metaEdition: document.getElementById('meta-edition'),
        metaDate: document.getElementById('meta-date'),
        bestSurvivalMeta: document.getElementById('best-survival-meta'),
        bestSurvivalText: document.getElementById('best-survival-text'),
        dailySavedNote: document.getElementById('daily-saved-note'),
        collectionModal: document.getElementById('collection-modal'),
        colModalTitle: document.getElementById('col-modal-title'),
        colModalSub: document.getElementById('col-modal-sub'),
        btnCloseCollection: document.getElementById('btn-close-collection'),
        colProgressPill: document.getElementById('col-progress-pill'),
        colProgressBar: document.getElementById('col-progress-bar'),
        colFilterTabs: document.getElementById('col-filter-tabs'),
        colMedalCounts: document.getElementById('col-medal-counts'),
        colSearchInput: document.getElementById('col-search-input'),
        colRegionSelect: document.getElementById('col-region-select'),
        colStatusSelect: document.getElementById('col-status-select'),
        colSortSelect: document.getElementById('col-sort-select'),
        colResultCount: document.getElementById('col-result-count'),
        btnPlayFilteredPack: document.getElementById('btn-play-filtered-pack'),
        lblPlayFilteredPack: document.getElementById('lbl-play-filtered-pack'),
        collectionGrid: document.getElementById('collection-grid'),
        summaryModal: document.getElementById('summary-modal'),
        summarySubtitle: document.getElementById('summary-subtitle'),
        summaryTotal: document.getElementById('summary-total'),
        summaryDenom: document.getElementById('summary-denom'),
        summaryRank: document.getElementById('summary-rank'),
        summaryEmojis: document.getElementById('summary-emojis'),
        extraStatsRow: document.getElementById('extra-stats-row'),
        stat1Label: document.getElementById('stat-1-label'),
        stat1Val: document.getElementById('stat-1-val'),
        stat2Label: document.getElementById('stat-2-label'),
        stat2Val: document.getElementById('stat-2-val'),
        stat3Label: document.getElementById('stat-3-label'),
        stat3Val: document.getElementById('stat-3-val'),
        summaryList: document.getElementById('summary-list'),
        btnCopyResult: document.getElementById('btn-copy-result'),
        lblCopyResult: document.getElementById('lbl-copy-result'),
        btnExploreMap: document.getElementById('btn-explore-map'),
        btnPlayAgain: document.getElementById('btn-play-again'),
        toast: document.getElementById('toast')
      };

      // =========================================================================
      // 7. LEAFLET MAP SETUP (Light + Dark Keyless ArcGIS Label-Free Basemaps)
      // =========================================================================
      let map = null;
      let activeTileLayer = null;
      let overlayGroup = null;

      function getTileConfig(styleKey) {
        if (styleKey === 'clean') {
          return state.darkMode
            ? {
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
                maxZoom: 16,
                attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
              }
            : {
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
                maxZoom: 16,
                attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
              };
        }
        if (styleKey === 'satellite') {
          return {
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            maxZoom: 18,
            attribution: 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics'
          };
        }
        if (styleKey === 'openmaps') {
          return {
            url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
          };
        }
        return {
          url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}',
          maxZoom: 13,
          attribution: 'Tiles &copy; Esri &mdash; USGS, NOAA'
        };
      }

      function syncMapHeight() {
        els.map.style.height = `${window.innerHeight}px`;
        if (map) map.invalidateSize();
      }

      function initMap() {
        syncMapHeight();
        map = L.map('map', {
          center: [18, 12],
          zoom: 2,
          minZoom: 2,
          maxZoom: 16,
          zoomControl: false,
          worldCopyJump: true,
          maxBounds: [[-85, -220], [85, 220]],
          maxBoundsViscosity: 0.7
        });

        overlayGroup = L.layerGroup().addTo(map);
        setMapLayer(state.layerStyle);

        map.on('click', (e) => {
          if (state.phase !== 'placing') return;
          const lat = Math.max(-85, Math.min(85, e.latlng.lat));
          const lng = normalizeLng(e.latlng.lng);
          placeGuessPin(lat, lng);
        });
      }

      function setMapLayer(styleKey) {
        if (!map) return;
        state.layerStyle = styleKey;
        els.map.classList.remove('layer-terrain', 'layer-satellite', 'layer-clean', 'layer-openmaps');
        els.map.classList.add(`layer-${styleKey}`);

        const cfg = getTileConfig(styleKey);
        if (activeTileLayer) map.removeLayer(activeTileLayer);
        activeTileLayer = L.tileLayer(cfg.url, {
          maxZoom: cfg.maxZoom,
          attribution: cfg.attribution,
          noWrap: false
        }).addTo(map);
        if (styleKey === 'openmaps') {
          let osmWarned = false;
          activeTileLayer.on('tileerror', () => {
            if (!osmWarned) {
              osmWarned = true;
              showToast(T().openmapsBlocked);
            }
          });
        }
        map.setMaxZoom(cfg.maxZoom);
        if (map.getZoom() > cfg.maxZoom) map.setZoom(cfg.maxZoom);

        const activeCls = 'px-2.5 py-1.5 rounded-full bg-slate-900 text-white transition';
        const idleCls = 'px-2.5 py-1.5 rounded-full text-slate-600 hover:text-slate-900 transition';
        els.layerTerrain.className = styleKey === 'terrain' ? activeCls : idleCls;
        els.layerSatellite.className = styleKey === 'satellite' ? activeCls : idleCls;
        els.layerClean.className = (styleKey === 'clean' ? activeCls : idleCls) + ' hidden sm:inline-block';
        els.layerOpenmaps.className = styleKey === 'openmaps' ? activeCls : idleCls;
      }

      function applyTheme(isDark) {
        state.darkMode = isDark;
        document.body.classList.toggle('dark', isDark);
        els.iconSun.classList.toggle('hidden', !isDark);
        els.iconMoon.classList.toggle('hidden', isDark);
        els.startThemeIcon.textContent = isDark ? '☀️' : '🌙';
        els.startThemeLabel.textContent = isDark ? T().lightMode : T().darkMode;
        if (map) {
          setMapLayer(state.layerStyle);
          redrawOverlays();
        }
        savePrefs();
      }

      function renderPackSelector() {
        els.packSelector.innerHTML = '';
        const packs = T().packs;
        PACK_KEYS.forEach((key) => {
          const btn = document.createElement('button');
          btn.setAttribute('data-pack', key);
          const active = key === state.pack;
          if (active) {
            btn.className = 'pack-chip px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white transition';
          } else if (key === 'history') {
            btn.className = 'pack-chip px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition';
          } else {
            btn.className = 'pack-chip px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
          }
          btn.textContent = packs[key];
          els.packSelector.appendChild(btn);
        });
      }

      function renderColFilterTabs() {
        els.colFilterTabs.innerHTML = '';
        const t = T();
        const icons = { all: '🌍', history: '📜', monuments: '🏛️', museums: '🖼️', parks: '🌿', cities: '🏙️' };
        COL_FILTER_KEYS.forEach((key) => {
          const subset = getPackPlaces(key);
          const unlocked = subset.filter((p) => !!state.collection[p.id]).length;
          const btn = document.createElement('button');
          btn.setAttribute('data-colfilter', key);
          const active = key === state.colFilter;
          btn.className = active
            ? 'col-filter-btn rounded-xl px-2 py-2 text-center bg-slate-900 text-white transition shadow-sm flex flex-col items-center justify-center'
            : 'col-filter-btn rounded-xl px-2 py-2 text-center bg-slate-100 text-slate-700 hover:bg-slate-200 transition flex flex-col items-center justify-center';
          btn.innerHTML = `
            <span class="text-xs font-bold leading-tight">${icons[key]} ${t.packClean[key]}</span>
            <span class="text-[10px] opacity-75 tabular-nums mt-0.5">${unlocked}/${subset.length}</span>
          `;
          els.colFilterTabs.appendChild(btn);
        });
      }

      function populateCollectionSelects() {
        const t = T();
        els.colSearchInput.placeholder = t.searchPlaceholder;
        els.lblPlayFilteredPack.textContent = t.playThisCollection;

        const fillSelect = (el, optsObj, currentVal) => {
          el.innerHTML = '';
          Object.entries(optsObj).forEach(([val, lbl]) => {
            const opt = document.createElement('option');
            opt.value = val;
            opt.textContent = lbl;
            if (val === currentVal) opt.selected = true;
            el.appendChild(opt);
          });
        };
        fillSelect(els.colRegionSelect, t.regionOpts, state.colRegion);
        fillSelect(els.colStatusSelect, t.statusOpts, state.colStatus);
        fillSelect(els.colSortSelect, t.sortOpts, state.colSort);
      }

      function applyLanguage(lang) {
        state.lang = lang === 'en' ? 'en' : 'pt';
        document.documentElement.lang = state.lang === 'en' ? 'en' : 'pt-BR';
        const t = T();
        document.title = t.docTitle;

        // Top HUD
        els.layerTerrain.textContent = t.terrain;
        els.layerSatellite.textContent = t.satellite;
        els.layerClean.textContent = t.clean;
        els.layerOpenmaps.textContent = t.openmaps;
        els.hudCollectionLabel.textContent = t.collection;
        els.btnLang.textContent = state.lang.toUpperCase();
        els.hudStreakLabel.textContent = t.streakShort;
        els.hudDuelP1Lbl.textContent = t.p1Short;
        els.hudDuelP2Lbl.textContent = t.p2Short;

        // Start Modal
        els.startLangPt.className = state.lang === 'pt'
          ? 'px-2.5 py-1 rounded-full bg-slate-900 text-white transition'
          : 'px-2.5 py-1 rounded-full text-slate-600 hover:text-slate-900 transition';
        els.startLangEn.className = state.lang === 'en'
          ? 'px-2.5 py-1 rounded-full bg-slate-900 text-white transition'
          : 'px-2.5 py-1 rounded-full text-slate-600 hover:text-slate-900 transition';
        els.startThemeLabel.textContent = state.darkMode ? t.lightMode : t.darkMode;
        els.startSubtitle.textContent = t.startSubtitle;
        els.startPackTitle.textContent = t.choosePack;
        els.lblModeDaily.textContent = t.dailyMode;
        els.lblModeDailySub.textContent = t.fiveRounds;
        els.lblModeSurvival.textContent = t.survivalMode;
        els.lblModeBlitzSub.textContent = t.blitzSub;
        els.lblModeDuel.textContent = t.duelMode;
        els.lblModeDuelSub.textContent = t.duelSub;
        els.btnStartFree.textContent = t.freeMode;
        els.lblStartCollection.textContent = t.startCollection;
        els.metaDailyWord.textContent = t.dailyWord;
        els.metaDate.textContent = formatDailyDate();
        els.dailySavedNote.textContent = t.dailyDone;

        // Explore bar & Summary static buttons
        els.btnShowSummary.textContent = t.viewSummary;
        els.btnExploreAgain.textContent = t.playAgain;
        els.lblCopyResult.textContent = t.copyResult;
        els.btnExploreMap.textContent = t.viewOnMap;
        els.duelP1Title.textContent = t.player1;
        els.duelP2Title.textContent = t.player2;

        // Collection modal static
        els.colModalTitle.textContent = t.passportTitle;
        els.colModalSub.textContent = t.passportSub;

        renderPackSelector();
        renderColFilterTabs();
        populateCollectionSelects();
        updateStartBestBadge();
        updateHudEditionLabel();

        // Refresh active view if mid-game or open modal
        if (!els.collectionModal.classList.contains('hidden')) renderCollectionModal();
        if (state.phase === 'placing' || state.phase === 'revealed') {
          refreshActiveCardText();
          redrawOverlays();
        } else if (state.phase === 'summary') {
          openSummary();
        }
        savePrefs();
      }

      function updateHudEditionLabel() {
        const t = T();
        const pk = t.packClean[state.pack];
        if (state.mode === 'survival') els.hudEdition.textContent = `${t.survivalMode.split(' ')[0]} · ${pk}`;
        else if (state.mode === 'blitz') els.hudEdition.textContent = `Blitz 90s · ${pk}`;
        else if (state.mode === 'duel') els.hudEdition.textContent = `${t.duelMode.replace('⚔️ ', '')} · ${pk}`;
        else if (state.mode === 'free') els.hudEdition.textContent = `${t.freeMode} · ${pk}`;
        else els.hudEdition.textContent = `#${dailyMeta.edition}`;
      }

      function refreshActiveCardText() {
        const place = state.rounds[state.currentIndex];
        if (!place) return;
        const t = T();
        els.placeName.textContent = pName(place);
        els.categoryPill.textContent = pCatLabel(place);
        if (state.mode === 'survival') els.roundLabel.textContent = t.survShort(state.currentIndex + 1);
        else if (state.mode === 'blitz') els.roundLabel.textContent = t.blitzShort(state.currentIndex + 1);
        else if (state.mode === 'duel') els.roundLabel.textContent = t.duelShort(state.currentIndex + 1, state.rounds.length);
        else els.roundLabel.textContent = t.roundShort(state.currentIndex + 1, state.rounds.length);

        if (state.phase === 'placing') {
          if (state.mode === 'duel') {
            els.duelTurnBadge.textContent = state.duelTurn === 1 ? t.turnP1 : t.turnP2;
            els.btnConfirm.textContent = state.duelTurn === 1 ? t.confirmP1 : t.confirmP2;
            els.pinHint.textContent = state.guess ? t.adjustPinDuel(state.duelTurn) : (state.duelTurn === 1 ? t.dropPinP1 : t.dropPinP2);
          } else {
            els.btnConfirm.textContent = t.confirmGuess;
            els.pinHint.textContent = state.guess ? t.adjustPin : t.dropPin;
          }
          if (state.hintUsedThisRound) {
            els.hintFeedback.textContent = t.radarMsg(pRegion(place));
          }
          updateRadarButtonUI();
        } else if (state.phase === 'revealed') {
          els.placeDetailReveal.textContent = `📍 ${pDetail(place)}`;
          const r = state.results[state.results.length - 1];
          if (r && state.mode !== 'duel') {
            if (r.timedOut) {
              els.distanceText.innerHTML = t.timeoutNoPin;
            } else {
              els.distanceText.innerHTML = t.distFromTarget(formatDistance(r.distKm, state.unit));
            }
            if (state.mode === 'survival') {
              const hit = getSurvivalHitInfo(r.damage, r.hpAfter, r.timedOut, r.healed);
              els.resultBadge.textContent = hit.label;
              els.survivalHpSub.textContent = r.hpAfter > 0 ? t.hpRemain(fmtNum(r.hpAfter), state.survivedCount) : t.hpZero;
              els.btnNext.textContent = r.hpAfter > 0 ? t.nextDest : t.seeSurvSummary;
            } else if (state.mode === 'blitz') {
              els.btnNext.textContent = t.nextBlitz;
            } else {
              const isLast = state.currentIndex === state.rounds.length - 1;
              els.btnNext.textContent = isLast ? t.seeFinal : t.nextRound;
            }
          }
        }
      }

      function makePinIcon(type, labelText) {
        const color = type === 'target' ? '#059669' : type === 'p2' ? '#4f46e5' : '#e11d48';
        const pulse = type === 'target' ? '<span class="target-pulse-ring"></span>' : '';
        const badge = labelText
          ? `<div style="position:absolute;bottom:34px;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(15,23,42,0.92);color:#fff;font-size:10px;font-weight:600;padding:2px 8px;border-radius:9999px;border:1.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${labelText}</div>`
          : '';
        const html = `
          <div class="pin-marker-wrap" style="position:relative;width:28px;height:34px;">
            ${pulse}
            ${badge}
            <svg width="28" height="34" viewBox="0 0 28 34" fill="none" style="display:block;filter:drop-shadow(0 3px 4px rgba(15,23,42,0.35));">
              <path d="M14 33C9 25 2 19.5 2 12.5C2 5.87 7.37 0.5 14 0.5C20.63 0.5 26 5.87 26 12.5C26 19.5 19 25 14 33Z" fill="${color}" stroke="#ffffff" stroke-width="2.2"/>
              <circle cx="14" cy="12.5" r="4.2" fill="#ffffff"/>
            </svg>
          </div>
        `;
        return L.divIcon({ html, className: '', iconSize: [28, 34], iconAnchor: [14, 34] });
      }

      function shortPlaceLabel(place) {
        return pName(place).split('—')[0].split(',')[0].trim();
      }

      function drawArcAndPins(guess, target, pinType, guessLabel, targetLabel, drawTarget) {
        const pts = interpolateGreatCircle(guess.lat, guess.lng, target.lat, target.lng, 60);
        const startPt = pts[0];
        const endPt = pts[pts.length - 1];

        const lineColor = pinType === 'p2'
          ? '#818cf8'
          : (state.darkMode || state.layerStyle === 'satellite' ? '#fbbf24' : '#0f172a');

        L.polyline(pts, {
          color: state.darkMode ? '#0f172a' : '#ffffff',
          weight: 5,
          opacity: 0.75,
          lineCap: 'round'
        }).addTo(overlayGroup);

        L.polyline(pts, {
          color: lineColor,
          weight: 2.6,
          opacity: 0.95,
          dashArray: '7, 6',
          lineCap: 'round'
        }).addTo(overlayGroup);

        L.marker(startPt, { icon: makePinIcon(pinType, guessLabel), interactive: false }).addTo(overlayGroup);
        if (drawTarget) {
          L.marker(endPt, { icon: makePinIcon('target', targetLabel), interactive: false }).addTo(overlayGroup);
        }
        return L.latLngBounds([startPt, endPt]);
      }

      function redrawOverlays() {
        if (!overlayGroup) return;
        overlayGroup.clearLayers();
        const t = T();

        if (state.phase === 'placing') {
          if (state.radarCircleData) {
            L.circle([state.radarCircleData.lat, state.radarCircleData.lng], {
              radius: state.radarCircleData.radiusM,
              color: state.darkMode ? '#818cf8' : '#4f46e5',
              weight: 2,
              dashArray: '6, 6',
              fillColor: '#6366f1',
              fillOpacity: state.darkMode ? 0.22 : 0.14,
              interactive: false
            }).addTo(overlayGroup);
          }
          if (state.guess) {
            const pType = state.mode === 'duel' && state.duelTurn === 2 ? 'p2' : 'guess';
            const lbl = state.mode === 'duel' ? (state.duelTurn === 1 ? t.p1Short : t.p2Short) : null;
            L.marker([state.guess.lat, state.guess.lng], {
              icon: makePinIcon(pType, lbl),
              interactive: false
            }).addTo(overlayGroup);
          }
        } else if (state.phase === 'revealed') {
          const r = state.results[state.results.length - 1];
          if (!r) return;
          if (state.mode === 'duel') {
            const b1 = drawArcAndPins(r.p1Guess, r.place, 'guess', t.p1Short, shortPlaceLabel(r.place), true);
            const b2 = drawArcAndPins(r.p2Guess, r.place, 'p2', t.p2Short, null, false);
            b1.extend(b2);
            map.flyToBounds(b1, { paddingTopLeft: [48, 86], paddingBottomRight: [48, 250], maxZoom: 7, duration: 0.75 });
          } else if (r.guess) {
            const bounds = drawArcAndPins(r.guess, r.place, 'guess', t.yourPin, shortPlaceLabel(r.place), true);
            map.flyToBounds(bounds, { paddingTopLeft: [48, 86], paddingBottomRight: [48, 235], maxZoom: 7, duration: 0.75 });
          } else {
            L.marker([r.place.lat, r.place.lng], {
              icon: makePinIcon('target', shortPlaceLabel(r.place)),
              interactive: false
            }).addTo(overlayGroup);
            map.flyTo([r.place.lat, r.place.lng], 5, { duration: 0.75 });
          }
        } else if (state.phase === 'summary' || state.phase === 'exploring') {
          state.results.forEach((r, idx) => {
            if (state.mode === 'duel') {
              drawArcAndPins(r.p1Guess, r.place, 'guess', `${t.p1Short} #${idx + 1}`, shortPlaceLabel(r.place), true);
              drawArcAndPins(r.p2Guess, r.place, 'p2', `${t.p2Short} #${idx + 1}`, null, false);
            } else if (r.guess) {
              drawArcAndPins(r.guess, r.place, 'guess', `#${idx + 1}`, shortPlaceLabel(r.place), true);
            } else {
              L.marker([r.place.lat, r.place.lng], {
                icon: makePinIcon('target', shortPlaceLabel(r.place)),
                interactive: false
              }).addTo(overlayGroup);
            }
          });
        }
      }

      function resetCamera(animated) {
        if (!map) return;
        if (animated) map.flyTo([18, 12], 2, { duration: 0.65 });
        else map.setView([18, 12], 2);
      }

      // =========================================================================
      // 8. TIMERS (Survival 50s & Blitz 90s)
      // =========================================================================
      function stopTimers() {
        if (state.timerInterval) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
        }
      }

      function updateSurvivalTimerUI() {
        const sec = Math.max(0, Math.ceil(state.survivalTimeLeft));
        els.hudSurvivalTimer.textContent = `${sec}s`;
        const pct = Math.max(0, (state.survivalTimeLeft / SURVIVAL_ROUND_SECONDS) * 100);
        els.cardTimerFill.style.width = `${pct}%`;

        if (sec <= 10) {
          els.hudSurvivalTimerWrap.className = 'border-l border-slate-200 pl-2.5 flex items-center gap-1 text-xs sm:text-sm font-extrabold tabular-nums text-rose-500 timer-urgent';
          els.cardTimerFill.className = 'timer-bar-linear h-full bg-rose-500';
        } else if (sec <= 20) {
          els.hudSurvivalTimerWrap.className = 'border-l border-slate-200 pl-2.5 flex items-center gap-1 text-xs sm:text-sm font-bold tabular-nums text-amber-500';
          els.cardTimerFill.className = 'timer-bar-linear h-full bg-amber-500';
        } else {
          els.hudSurvivalTimerWrap.className = 'border-l border-slate-200 pl-2.5 flex items-center gap-1 text-xs sm:text-sm font-bold tabular-nums text-slate-900';
          els.cardTimerFill.className = 'timer-bar-linear h-full bg-indigo-500';
        }
      }

      function startSurvivalRoundTimer() {
        stopTimers();
        state.survivalTimeLeft = SURVIVAL_ROUND_SECONDS;
        els.cardTimerTrack.classList.remove('hidden');
        updateSurvivalTimerUI();

        let lastWhole = SURVIVAL_ROUND_SECONDS;
        state.timerInterval = setInterval(() => {
          if (state.phase !== 'placing' || state.mode !== 'survival') {
            stopTimers();
            return;
          }
          state.survivalTimeLeft = Math.max(0, state.survivalTimeLeft - 0.25);
          const whole = Math.ceil(state.survivalTimeLeft);
          if (whole < lastWhole && whole <= 10 && whole > 0) AudioFX.playTick(whole <= 5);
          lastWhole = whole;
          updateSurvivalTimerUI();

          if (state.survivalTimeLeft <= 0) {
            stopTimers();
            handleSurvivalTimeout();
          }
        }, 250);
      }

      function updateBlitzTimerUI() {
        const sec = Math.max(0, Math.ceil(state.blitzTimeLeft));
        els.hudBlitzTimer.textContent = `${sec}s`;
        const pct = Math.max(0, Math.min(100, (state.blitzTimeLeft / BLITZ_TOTAL_SECONDS) * 100));
        els.cardTimerFill.style.width = `${pct}%`;

        if (sec <= 15) {
          els.hudBlitzTimerWrap.className = 'flex items-center gap-1.5 text-sm font-extrabold tabular-nums text-rose-500 timer-urgent';
          els.cardTimerFill.className = 'timer-bar-linear h-full bg-rose-500';
        } else {
          els.hudBlitzTimerWrap.className = 'flex items-center gap-1.5 text-sm font-extrabold tabular-nums text-amber-500';
          els.cardTimerFill.className = 'timer-bar-linear h-full bg-amber-500';
        }
      }

      function startBlitzTimer() {
        stopTimers();
        els.cardTimerTrack.classList.remove('hidden');
        updateBlitzTimerUI();

        let lastWhole = Math.ceil(state.blitzTimeLeft);
        state.timerInterval = setInterval(() => {
          if (state.mode !== 'blitz' || (state.phase !== 'placing' && state.phase !== 'revealed')) {
            stopTimers();
            return;
          }
          if (state.phase === 'placing') {
            state.blitzTimeLeft = Math.max(0, state.blitzTimeLeft - 0.25);
            const whole = Math.ceil(state.blitzTimeLeft);
            if (whole < lastWhole && whole <= 10 && whole > 0) AudioFX.playTick(whole <= 5);
            lastWhole = whole;
            updateBlitzTimerUI();
            if (state.blitzTimeLeft <= 0) {
              stopTimers();
              AudioFX.playFinish();
              openSummary();
            }
          }
        }, 250);
      }

      // =========================================================================
      // 9. UI HELPERS & COLLECTION PASSPORT
      // =========================================================================
      function showToast(msg) {
        els.toast.textContent = msg;
        els.toast.classList.remove('opacity-0', '-translate-y-2');
        els.toast.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => {
          els.toast.classList.add('opacity-0', '-translate-y-2');
          els.toast.classList.remove('opacity-100', 'translate-y-0');
        }, 2200);
      }

      function animateScoreTo(targetScore) {
        const start = state.displayedScore;
        const diff = targetScore - start;
        const duration = 480;
        const startTime = performance.now();
        function step(now) {
          const p = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = Math.round(start + diff * eased);
          state.displayedScore = current;
          els.hudScore.textContent = fmtNum(current);
          els.hudBlitzScore.textContent = fmtNum(current);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      function getHpColorClass(hp) {
        const pct = hp / MAX_HP;
        if (pct > 0.5) return 'bg-emerald-500';
        if (pct > 0.25) return 'bg-amber-500';
        return 'bg-rose-600';
      }

      function animateHpTo(targetHp) {
        const start = state.displayedHp;
        const diff = targetHp - start;
        const duration = 540;
        const startTime = performance.now();
        els.hudHpBar.className = `smooth-bar h-full rounded-full ${getHpColorClass(targetHp)}`;
        els.hudHpBar.style.width = `${Math.max(0, (targetHp / MAX_HP) * 100)}%`;

        function step(now) {
          const p = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = Math.round(start + diff * eased);
          state.displayedHp = current;
          els.hudHpText.textContent = fmtNum(current);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      function updateComboUI() {
        if (state.combo >= 2 && state.mode !== 'duel') {
          els.hudComboText.textContent = `Combo x${state.combo}`;
          els.hudComboPill.classList.remove('hidden');
        } else {
          els.hudComboPill.classList.add('hidden');
        }
      }

      function updateRoundDots() {
        const dots = els.roundDots.children;
        for (let i = 0; i < dots.length; i++) {
          const dot = dots[i];
          dot.className = 'w-2 h-2 rounded-full transition-colors ';
          if (i < state.results.length) {
            const s = state.results[i].score;
            dot.className += s >= 800 ? 'bg-emerald-500' : s >= 500 ? 'bg-amber-400' : 'bg-rose-500';
          } else if (i === state.currentIndex && (state.phase === 'placing' || state.phase === 'revealed')) {
            dot.className += 'bg-indigo-500 ring-2 ring-indigo-500/30';
          } else {
            dot.className += 'bg-slate-200';
          }
        }
      }

      function updateCollectionCounters() {
        const unlocked = Object.keys(state.collection).length;
        const label = `${unlocked}/${PLACES.length}`;
        els.hudCollectionCount.textContent = label;
        els.startCollectionBadge.textContent = label;
      }

      function renderCollectionModal() {
        const t = T();
        const unlockedIds = Object.keys(state.collection);
        const total = PLACES.length;
        els.colProgressPill.textContent = `${unlockedIds.length} / ${total}`;
        els.colProgressBar.style.width = `${Math.round((unlockedIds.length / total) * 100)}%`;

        let gold = 0, silver = 0, bronze = 0;
        unlockedIds.forEach((id) => {
          const tier = state.collection[id].tier;
          if (tier === 3) gold++;
          else if (tier === 2) silver++;
          else if (tier === 1) bronze++;
        });
        els.colMedalCounts.innerHTML = `<span>🥇 ${gold}</span><span>🥈 ${silver}</span><span>🥉 ${bronze}</span>`;

        renderColFilterTabs();
        const q = (state.colSearch || '').trim().toLowerCase();
        let filtered = getPackPlaces(state.colFilter).filter((p) => {
          if (state.colRegion !== 'all' && p.region !== state.colRegion) return false;
          const rec = state.collection[p.id];
          if (state.colStatus === 'unlocked' && !rec) return false;
          if (state.colStatus === 'locked' && rec) return false;
          if (state.colStatus === 'gold' && (!rec || rec.tier < 3)) return false;
          if (q) {
            const hay = `${p.namePt} ${p.nameEn} ${p.detailPt} ${p.detailEn} ${pRegion(p)}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        if (state.colSort === 'az') {
          filtered = filtered.slice().sort((a, b) => pName(a).localeCompare(pName(b)));
        } else if (state.colSort === 'best') {
          filtered = filtered.slice().sort((a, b) => {
            const da = state.collection[a.id] ? state.collection[a.id].bestDistKm : Infinity;
            const db = state.collection[b.id] ? state.collection[b.id].bestDistKm : Infinity;
            return da - db;
          });
        } else if (state.colSort === 'unlocked') {
          filtered = filtered.slice().sort((a, b) => (state.collection[b.id] ? 1 : 0) - (state.collection[a.id] ? 1 : 0));
        }

        els.colResultCount.textContent = t.showingCount(filtered.length);
        els.collectionGrid.innerHTML = '';
        if (filtered.length === 0) {
          els.collectionGrid.innerHTML = `<p class="col-span-full text-center text-xs text-slate-400 py-8">${t.emptyCollection}</p>`;
          return;
        }

        filtered.forEach((p) => {
          const rec = state.collection[p.id];
          const card = document.createElement('div');
          if (rec) {
            const emoji = rec.tier === 3 ? '🥇' : rec.tier === 2 ? '🥈' : '🥉';
            card.className = 'rounded-2xl border border-slate-200 bg-white p-3 flex items-center justify-between gap-2 shadow-sm';
            card.innerHTML = `
              <div class="min-w-0">
                <p class="text-[11px] font-semibold text-indigo-500">${pCatLabel(p)}</p>
                <p class="text-sm font-bold text-slate-900 truncate">${emoji} ${pName(p)}</p>
                <p class="text-[11px] text-slate-500 truncate">${pDetail(p)} · <strong class="text-emerald-600">${formatDistance(rec.bestDistKm, state.unit)}</strong></p>
              </div>
              <button data-fly-id="${p.id}" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition">
                ${t.mapBtn}
              </button>
            `;
          } else {
            card.className = 'rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-3 flex items-center justify-between gap-2';
            card.innerHTML = `
              <div class="min-w-0">
                <p class="text-[10px] font-semibold text-slate-400">${pCatLabel(p)}</p>
                <p class="text-sm font-semibold text-slate-400 truncate">🔒 ${pName(p)}</p>
                <p class="text-[11px] text-slate-400 mt-0.5">${pRegion(p)} · ${t.unlockReq}</p>
              </div>
            `;
          }
          els.collectionGrid.appendChild(card);
        });
      }

      function openCollectionModal() {
        renderCollectionModal();
        els.collectionModal.classList.remove('hidden');
      }

      function updateStartBestBadge() {
        if (state.bestSurvival > 0) {
          els.bestSurvivalMeta.classList.remove('hidden');
          els.bestSurvivalText.classList.remove('hidden');
          els.bestSurvivalText.textContent = `${T().bestSurvivalPrefix} ${state.bestSurvival}`;
        }
      }

      function pullNextEndlessPlace() {
        const pool = getPackPlaces(state.pack);
        if (state.endlessDeck.length === 0) {
          const lastId = state.results.length ? state.results[state.results.length - 1].place.id : null;
          state.endlessDeck = shuffleArray(pool);
          if (lastId && state.endlessDeck[0].id === lastId && state.endlessDeck.length > 1) {
            state.endlessDeck.push(state.endlessDeck.shift());
          }
        }
        return state.endlessDeck.shift();
      }

      // =========================================================================
      // 10. RADAR HINT MECHANIC
      // =========================================================================
      function updateRadarButtonUI() {
        if (state.phase !== 'placing' || state.mode === 'duel') {
          els.btnRadarHint.classList.add('hidden');
          return;
        }
        const t = T();
        els.btnRadarHint.classList.remove('hidden');
        if (state.hintUsedThisRound) {
          els.btnRadarHint.disabled = true;
          els.btnRadarHint.className = 'shrink-0 mt-0.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-400 text-[11px] font-semibold cursor-not-allowed flex items-center gap-1';
          els.radarHintLabel.textContent = t.radarActive;
          return;
        }
        let label = t.radarLabel;
        let disabled = false;
        if (state.mode === 'survival') {
          label = `${t.radarLabel} (-60 HP)`;
          disabled = state.hp <= 60;
        } else if (state.mode === 'blitz') {
          label = `${t.radarLabel} (-5s)`;
          disabled = state.blitzTimeLeft <= 6;
        } else {
          label = state.freeHintsLeft > 0 ? `${t.radarLabel} (${state.freeHintsLeft})` : t.noHints;
          disabled = state.freeHintsLeft <= 0;
        }
        els.btnRadarHint.disabled = disabled;
        els.radarHintLabel.textContent = label;
        els.btnRadarHint.className = disabled
          ? 'shrink-0 mt-0.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-400 text-[11px] font-semibold cursor-not-allowed flex items-center gap-1'
          : 'shrink-0 mt-0.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-semibold hover:bg-indigo-100 transition flex items-center gap-1 cursor-pointer';
      }

      function activateRadarHint() {
        if (state.phase !== 'placing' || state.hintUsedThisRound || state.mode === 'duel') return;
        const place = state.rounds[state.currentIndex];
        if (!place) return;

        if (state.mode === 'survival') {
          if (state.hp <= 60) return;
          state.hp = Math.max(1, state.hp - 60);
          animateHpTo(state.hp);
        } else if (state.mode === 'blitz') {
          if (state.blitzTimeLeft <= 6) return;
          state.blitzTimeLeft = Math.max(1, state.blitzTimeLeft - 5);
          updateBlitzTimerUI();
        } else {
          if (state.freeHintsLeft <= 0) return;
          state.freeHintsLeft--;
        }

        state.hintUsedThisRound = true;
        AudioFX.playRadar();

        const angle = Math.random() * Math.PI * 2;
        const offsetDeg = 2.5 + Math.random() * 4.5;
        const cLat = Math.max(-80, Math.min(80, place.lat + Math.sin(angle) * offsetDeg));
        const cLng = normalizeLng(place.lng + Math.cos(angle) * offsetDeg);
        state.radarCircleData = { lat: cLat, lng: cLng, radiusM: 1150000 };

        els.hintFeedback.textContent = T().radarMsg(pRegion(place));
        els.hintFeedback.classList.remove('hidden');
        updateRadarButtonUI();
        redrawOverlays();
        map.flyTo([cLat, cLng], 3, { duration: 0.65 });
      }

      // =========================================================================
      // 11. GAME FLOW
      // =========================================================================
      function startGame(mode) {
        AudioFX.ensure();
        stopTimers();
        state.mode = mode;
        state.currentIndex = 0;
        state.guess = null;
        state.results = [];
        state.totalScore = 0;
        state.displayedScore = 0;
        state.hp = MAX_HP;
        state.displayedHp = MAX_HP;
        state.survivedCount = 0;
        state.combo = 0;
        state.freeHintsLeft = 2;
        state.duelTurn = 1;
        state.duelP1Guess = null;
        state.duelP1Score = 0;
        state.duelP2Score = 0;
        state.blitzTimeLeft = BLITZ_TOTAL_SECONDS;

        els.hudScore.textContent = '0';
        els.hudBlitzScore.textContent = '0';
        els.hudDuelP1.textContent = '0';
        els.hudDuelP2.textContent = '0';
        els.hudScoreBox.classList.add('hidden');
        els.hudSurvivalBox.classList.add('hidden');
        els.hudBlitzBox.classList.add('hidden');
        els.hudDuelBox.classList.add('hidden');
        els.cardTimerTrack.classList.add('hidden');
        updateComboUI();
        updateHudEditionLabel();

        const packPool = getPackPlaces(state.pack);
        const roundsToPlay = Math.min(ROUNDS_PER_GAME, packPool.length);

        if (mode === 'survival') {
          els.hudSurvivalBox.classList.remove('hidden');
          els.hudHpText.textContent = fmtNum(MAX_HP);
          els.hudHpBar.className = 'smooth-bar h-full rounded-full bg-emerald-500';
          els.hudHpBar.style.width = '100%';
          els.hudStreak.textContent = '0';
          state.endlessDeck = shuffleArray(packPool);
          state.rounds = [pullNextEndlessPlace()];
        } else if (mode === 'blitz') {
          els.hudBlitzBox.classList.remove('hidden');
          state.endlessDeck = shuffleArray(packPool);
          state.rounds = [pullNextEndlessPlace()];
          startBlitzTimer();
        } else if (mode === 'duel') {
          els.hudDuelBox.classList.remove('hidden');
          state.rounds = shuffleArray(packPool).slice(0, roundsToPlay);
        } else {
          els.hudScoreBox.classList.remove('hidden');
          if (mode === 'daily') {
            const saved = safeReadJSON(DAILY_STORAGE_KEY, null);
            if (saved && Array.isArray(saved.results) && saved.results.length === ROUNDS_PER_GAME) {
              // Re-hydrate places from PLACES by id so language switches work on saved daily runs
              state.results = saved.results.map((r) => ({
                ...r,
                place: PLACES.find((p) => p.id === (r.place && r.place.id)) || r.place
              }));
              state.totalScore = saved.totalScore;
              state.displayedScore = saved.totalScore;
              els.hudScore.textContent = fmtNum(saved.totalScore);
              els.startModal.classList.add('hidden');
              openSummary();
              return;
            }
            state.rounds = pickDailyPlaces(dailyMeta.edition);
          } else {
            state.rounds = shuffleArray(packPool).slice(0, roundsToPlay);
          }
        }

        els.startModal.classList.add('hidden');
        els.summaryModal.classList.add('hidden');
        els.exploreBar.classList.add('hidden');
        beginRound();
      }

      function beginRound() {
        const t = T();
        state.phase = 'placing';
        state.guess = null;
        state.hintUsedThisRound = false;
        state.radarCircleData = null;
        state.duelTurn = 1;
        state.duelP1Guess = null;

        els.map.classList.add('placing-cursor');
        const place = state.rounds[state.currentIndex];
        const totalInMatch = state.rounds.length;

        if (state.mode === 'survival') {
          els.roundLabel.textContent = t.survShort(state.currentIndex + 1);
          startSurvivalRoundTimer();
        } else if (state.mode === 'blitz') {
          els.roundLabel.textContent = t.blitzShort(state.currentIndex + 1);
          els.cardTimerTrack.classList.remove('hidden');
        } else if (state.mode === 'duel') {
          els.roundLabel.textContent = t.duelShort(state.currentIndex + 1, totalInMatch);
        } else {
          els.roundLabel.textContent = t.roundShort(state.currentIndex + 1, totalInMatch);
        }

        els.categoryPill.textContent = pCatLabel(place);
        els.categoryPill.className = place.category === 'history'
          ? 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 truncate'
          : place.category === 'parks'
            ? 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 truncate'
            : place.category === 'museums'
              ? 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 truncate'
              : 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 truncate';

        if (state.mode === 'duel') {
          els.duelTurnBadge.textContent = t.turnP1;
          els.duelTurnBadge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800';
        } else {
          els.duelTurnBadge.classList.add('hidden');
        }

        els.placeName.textContent = pName(place);
        els.placeDetailReveal.classList.add('hidden');
        els.placeDetailReveal.textContent = '';
        els.resultBadge.classList.add('hidden');
        els.hintFeedback.classList.add('hidden');
        els.collectionUnlockNote.classList.add('hidden');
        els.placingControls.classList.remove('hidden');
        els.revealedControls.classList.add('hidden');
        els.survivalHpSub.classList.add('hidden');
        els.pinHint.textContent = state.mode === 'duel' ? t.dropPinP1 : t.dropPin;
        els.btnConfirm.disabled = true;
        els.btnConfirm.textContent = state.mode === 'duel' ? t.confirmP1 : t.confirmGuess;
        els.btnConfirm.className = 'w-full py-2.5 sm:py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-150 bg-slate-200 text-slate-400 cursor-not-allowed';

        els.gameCard.classList.remove('hidden', 'shake-hit');
        if (state.mode === 'daily' || state.mode === 'free') updateRoundDots();
        updateRadarButtonUI();
        redrawOverlays();
        resetCamera(true);
      }

      function placeGuessPin(lat, lng) {
        const t = T();
        state.guess = { lat, lng };
        AudioFX.playPinDrop();
        els.pinHint.textContent = state.mode === 'duel' ? t.adjustPinDuel(state.duelTurn) : t.adjustPin;
        els.btnConfirm.disabled = false;
        els.btnConfirm.className = state.mode === 'duel' && state.duelTurn === 2
          ? 'w-full py-2.5 sm:py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-150 bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.99] cursor-pointer shadow-sm'
          : 'w-full py-2.5 sm:py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-150 bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.99] cursor-pointer shadow-sm';
        redrawOverlays();
      }

      function handleSurvivalTimeout() {
        if (state.phase !== 'placing' || state.mode !== 'survival') return;
        const t = T();
        if (state.guess) {
          showToast(t.timeoutAutoToast);
          confirmGuess();
          return;
        }
        const place = state.rounds[state.currentIndex];
        const damage = Math.min(state.hp, SURVIVAL_TIMEOUT_DAMAGE);
        const hpAfter = Math.max(0, state.hp - damage);
        state.hp = hpAfter;
        state.combo = 0;
        updateComboUI();
        if (hpAfter > 0) {
          state.survivedCount++;
          if (state.survivedCount > state.bestSurvival) {
            state.bestSurvival = state.survivedCount;
            safeWriteJSON(SURVIVAL_BEST_KEY, state.bestSurvival);
            updateStartBestBadge();
          }
        }
        state.phase = 'revealed';
        els.map.classList.remove('placing-cursor');
        state.results.push({ place, guess: null, distKm: 20000, score: 0, damage, hpAfter, timedOut: true, healed: 0 });
        els.hudStreak.textContent = String(state.survivedCount);
        animateHpTo(hpAfter);
        AudioFX.playDamage(damage, hpAfter <= 0);
        els.gameCard.classList.add('shake-hit');

        updateRadarButtonUI();
        redrawOverlays();

        els.placeDetailReveal.textContent = `📍 ${pDetail(place)}`;
        els.placeDetailReveal.classList.remove('hidden');

        const hit = getSurvivalHitInfo(damage, hpAfter, true, 0);
        els.placingControls.classList.add('hidden');
        els.revealedControls.classList.remove('hidden');
        els.singleRevealRow.classList.remove('hidden');
        els.duelRevealGrid.classList.add('hidden');
        els.scoreBarTrack.classList.remove('hidden');

        els.resultBadge.textContent = hit.label;
        els.resultBadge.className = `text-xs font-semibold px-2.5 py-0.5 rounded-full ${hit.bg}`;
        els.distanceText.innerHTML = t.timeoutNoPin;
        els.roundPointsText.textContent = `-${damage} HP`;
        els.roundPointsText.className = 'text-base font-bold tabular-nums text-rose-500';

        els.roundScoreBar.className = `smooth-bar h-full rounded-full ${getHpColorClass(hpAfter)}`;
        els.roundScoreBar.style.width = `${Math.max(0, (hpAfter / MAX_HP) * 100)}%`;

        els.survivalHpSub.classList.remove('hidden');
        els.survivalHpSub.textContent = hpAfter > 0 ? t.hpRemain(fmtNum(hpAfter), state.survivedCount) : t.hpZero;
        els.btnNext.textContent = hpAfter > 0 ? t.nextDest : t.seeSurvSummary;
      }

      function confirmGuess() {
        if (state.phase !== 'placing' || !state.guess) return;
        const t = T();

        if (state.mode === 'duel' && state.duelTurn === 1) {
          state.duelP1Guess = { ...state.guess };
          state.guess = null;
          state.duelTurn = 2;
          els.duelTurnBadge.textContent = t.turnP2;
          els.duelTurnBadge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800';
          els.pinHint.textContent = t.dropPinP2;
          els.btnConfirm.textContent = t.confirmP2;
          els.btnConfirm.disabled = true;
          els.btnConfirm.className = 'w-full py-2.5 sm:py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-150 bg-slate-200 text-slate-400 cursor-not-allowed';
          redrawOverlays();
          resetCamera(true);
          showToast(t.p1SavedToast);
          return;
        }

        if (state.mode === 'survival') stopTimers();

        const place = state.rounds[state.currentIndex];
        state.phase = 'revealed';
        els.map.classList.remove('placing-cursor');
        updateRadarButtonUI();

        els.placeDetailReveal.textContent = `📍 ${pDetail(place)}`;
        els.placeDetailReveal.classList.remove('hidden');

        if (state.mode === 'duel') {
          const p1Dist = haversineKm(state.duelP1Guess.lat, state.duelP1Guess.lng, place.lat, place.lng);
          const p2Dist = haversineKm(state.guess.lat, state.guess.lng, place.lat, place.lng);
          const p1Pts = calculateScore(p1Dist);
          const p2Pts = calculateScore(p2Dist);
          state.duelP1Score += p1Pts;
          state.duelP2Score += p2Pts;
          els.hudDuelP1.textContent = fmtNum(state.duelP1Score);
          els.hudDuelP2.textContent = fmtNum(state.duelP2Score);

          state.results.push({ place, p1Guess: { ...state.duelP1Guess }, p2Guess: { ...state.guess }, p1Dist, p2Dist, p1Pts, p2Pts });
          const unlockMsg = recordCollectionProgress(place, Math.min(p1Dist, p2Dist));

          AudioFX.playReveal(Math.max(p1Pts, p2Pts));
          redrawOverlays();

          els.duelTurnBadge.classList.add('hidden');
          els.placingControls.classList.add('hidden');
          els.revealedControls.classList.remove('hidden');
          els.singleRevealRow.classList.add('hidden');
          els.duelRevealGrid.classList.remove('hidden');
          els.scoreBarTrack.classList.add('hidden');

          els.duelP1Dist.textContent = formatDistance(p1Dist, state.unit);
          els.duelP1Pts.textContent = `+${fmtNum(p1Pts)} pts`;
          els.duelP2Dist.textContent = formatDistance(p2Dist, state.unit);
          els.duelP2Pts.textContent = `+${fmtNum(p2Pts)} pts`;

          const winner = p1Pts > p2Pts ? t.p1WonRound : p2Pts > p1Pts ? t.p2WonRound : t.tieRound;
          els.resultBadge.textContent = winner;
          els.resultBadge.className = `text-xs font-semibold px-2.5 py-0.5 rounded-full ${p1Pts >= p2Pts ? 'bg-rose-100 text-rose-800' : 'bg-indigo-100 text-indigo-800'}`;

          if (unlockMsg) {
            els.collectionUnlockNote.textContent = unlockMsg;
            els.collectionUnlockNote.classList.remove('hidden');
          }

          els.btnNext.textContent = state.currentIndex === state.rounds.length - 1 ? t.seeDuelFinal : t.nextRound;
          return;
        }

        const distKm = haversineKm(state.guess.lat, state.guess.lng, place.lat, place.lng);
        const score = calculateScore(distKm);
        const unlockMsg = recordCollectionProgress(place, distKm);

        if (distKm <= 400) state.combo++;
        else state.combo = 0;
        updateComboUI();

        els.singleRevealRow.classList.remove('hidden');
        els.duelRevealGrid.classList.add('hidden');
        els.scoreBarTrack.classList.remove('hidden');

        if (unlockMsg) {
          els.collectionUnlockNote.textContent = unlockMsg;
          els.collectionUnlockNote.classList.remove('hidden');
        }

        if (state.mode === 'survival') {
          const damage = calculateSurvivalDamage(distKm);
          let hpAfter = Math.max(0, state.hp - damage);
          let healed = 0;
          if (damage === 0 && state.hp < MAX_HP) {
            healed = Math.min(SURVIVAL_HEAL_HP, MAX_HP - state.hp);
            hpAfter = state.hp + healed;
          }
          state.hp = hpAfter;
          if (hpAfter > 0) {
            state.survivedCount++;
            if (state.survivedCount > state.bestSurvival) {
              state.bestSurvival = state.survivedCount;
              safeWriteJSON(SURVIVAL_BEST_KEY, state.bestSurvival);
              updateStartBestBadge();
            }
          }

          state.results.push({ place, guess: { ...state.guess }, distKm, score, damage, hpAfter, healed, timedOut: false });
          els.hudStreak.textContent = String(state.survivedCount);
          animateHpTo(hpAfter);
          AudioFX.playDamage(damage, hpAfter <= 0);

          if (damage >= 250) {
            els.gameCard.classList.remove('shake-hit');
            void els.gameCard.offsetWidth;
            els.gameCard.classList.add('shake-hit');
          }

          redrawOverlays();

          const hit = getSurvivalHitInfo(damage, hpAfter, false, healed);
          els.placingControls.classList.add('hidden');
          els.revealedControls.classList.remove('hidden');

          els.resultBadge.textContent = hit.label;
          els.resultBadge.className = `text-xs font-semibold px-2.5 py-0.5 rounded-full ${hit.bg}`;
          els.distanceText.innerHTML = t.distFromTarget(formatDistance(distKm, state.unit));

          if (damage === 0) {
            els.roundPointsText.textContent = healed > 0 ? `+${healed} HP` : '0 HP';
            els.roundPointsText.className = 'text-base font-bold tabular-nums text-emerald-500';
          } else {
            els.roundPointsText.textContent = `-${fmtNum(damage)} HP`;
            els.roundPointsText.className = 'text-base font-bold tabular-nums text-rose-500';
          }

          els.roundScoreBar.className = `smooth-bar h-full rounded-full ${getHpColorClass(hpAfter)}`;
          els.roundScoreBar.style.width = `${Math.max(0, (hpAfter / MAX_HP) * 100)}%`;

          els.survivalHpSub.classList.remove('hidden');
          els.survivalHpSub.textContent = hpAfter > 0 ? t.hpRemain(fmtNum(hpAfter), state.survivedCount) : t.hpZero;
          els.btnNext.textContent = hpAfter > 0 ? t.nextDest : t.seeSurvSummary;
          return;
        }

        if (state.mode === 'blitz') {
          let timeBonus = 0;
          if (distKm <= 500) {
            timeBonus = BLITZ_BONUS_SECONDS;
            state.blitzTimeLeft = Math.min(BLITZ_TOTAL_SECONDS, state.blitzTimeLeft + timeBonus);
            updateBlitzTimerUI();
          }
          const comboBonus = state.combo >= 2 ? Math.round(score * 0.1 * Math.min(3, state.combo - 1)) : 0;
          const totalRoundPts = score + comboBonus;
          state.results.push({ place, guess: { ...state.guess }, distKm, score: totalRoundPts });
          state.totalScore += totalRoundPts;
          if (state.totalScore > state.bestBlitz) {
            state.bestBlitz = state.totalScore;
            safeWriteJSON(BLITZ_BEST_KEY, state.bestBlitz);
          }

          AudioFX.playReveal(score);
          animateScoreTo(state.totalScore);
          redrawOverlays();

          const info = getAccuracyInfo(score);
          els.placingControls.classList.add('hidden');
          els.revealedControls.classList.remove('hidden');
          els.resultBadge.textContent = timeBonus > 0 ? `${info.label} +${timeBonus}s` : info.label;
          els.resultBadge.className = `text-xs font-semibold px-2.5 py-0.5 rounded-full ${info.bg}`;
          els.distanceText.innerHTML = t.distFromTarget(formatDistance(distKm, state.unit));
          els.roundPointsText.textContent = `+${fmtNum(totalRoundPts)} pts`;
          els.roundPointsText.className = 'text-base font-bold tabular-nums text-emerald-500';
          els.roundScoreBar.className = `smooth-bar h-full rounded-full ${info.bar}`;
          els.roundScoreBar.style.width = `${Math.max(4, Math.round((score / MAX_ROUND_POINTS) * 100))}%`;
          els.btnNext.textContent = t.nextBlitz;
          return;
        }

        const info = getAccuracyInfo(score);
        state.results.push({ place, guess: { ...state.guess }, distKm, score });
        state.totalScore += score;

        AudioFX.playReveal(score);
        animateScoreTo(state.totalScore);
        updateRoundDots();
        redrawOverlays();

        els.placingControls.classList.add('hidden');
        els.revealedControls.classList.remove('hidden');
        els.resultBadge.textContent = info.label;
        els.resultBadge.className = `text-xs font-semibold px-2.5 py-0.5 rounded-full ${info.bg}`;
        els.distanceText.innerHTML = t.distFromTarget(formatDistance(distKm, state.unit));
        els.roundPointsText.textContent = `+${fmtNum(score)} pts`;
        els.roundPointsText.className = 'text-base font-bold tabular-nums text-emerald-500';
        els.roundScoreBar.className = `smooth-bar h-full rounded-full ${info.bar}`;
        els.roundScoreBar.style.width = '0%';
        requestAnimationFrame(() => {
          els.roundScoreBar.style.width = `${Math.max(4, Math.round((score / MAX_ROUND_POINTS) * 100))}%`;
        });

        const isLast = state.currentIndex === state.rounds.length - 1;
        els.btnNext.textContent = isLast ? t.seeFinal : t.nextRound;

        if (isLast && state.mode === 'daily') {
          safeWriteJSON(DAILY_STORAGE_KEY, { edition: dailyMeta.edition, results: state.results, totalScore: state.totalScore });
          els.dailySavedNote.classList.remove('hidden');
        }
      }

      function nextStep() {
        if (state.phase !== 'revealed') return;

        if (state.mode === 'survival') {
          if (state.hp > 0) {
            state.currentIndex++;
            state.rounds.push(pullNextEndlessPlace());
            beginRound();
          } else {
            openSummary();
          }
          return;
        }

        if (state.mode === 'blitz') {
          if (state.blitzTimeLeft > 0) {
            state.currentIndex++;
            state.rounds.push(pullNextEndlessPlace());
            beginRound();
          } else {
            openSummary();
          }
          return;
        }

        if (state.currentIndex < state.rounds.length - 1) {
          state.currentIndex++;
          beginRound();
        } else {
          AudioFX.playFinish();
          openSummary();
        }
      }

      function openSummary() {
        stopTimers();
        const t = T();
        state.phase = 'summary';
        els.map.classList.remove('placing-cursor');
        els.gameCard.classList.add('hidden');
        els.exploreBar.classList.add('hidden');
        if (state.mode === 'daily' || state.mode === 'free') updateRoundDots();
        redrawOverlays();
        resetCamera(true);

        els.summaryList.innerHTML = '';

        if (state.mode === 'survival') {
          els.summarySubtitle.textContent = `PINEVERTHING · ${t.survivalMode} (${t.packClean[state.pack]})`;
          els.summaryTotal.textContent = String(state.survivedCount);
          els.summaryDenom.textContent = state.survivedCount === 1 ? t.survivedOne : t.survivedMany;
          els.summaryRank.textContent = getSurvivalRank(state.survivedCount);
          els.summaryRank.className = 'mt-1 text-sm font-medium text-rose-500';
          els.summaryEmojis.textContent = state.results.map((r) => getSurvivalHitInfo(r.damage, r.hpAfter, r.timedOut, r.healed).emoji).join(' ');

          const playedWithPin = state.results.filter((r) => r.guess);
          const avgDist = playedWithPin.length ? playedWithPin.reduce((a, r) => a + r.distKm, 0) / playedWithPin.length : 0;
          const bestDist = playedWithPin.length ? Math.min(...playedWithPin.map((r) => r.distKm)) : 0;

          els.extraStatsRow.classList.remove('hidden');
          els.stat1Label.textContent = t.statRecord;
          els.stat1Val.textContent = String(state.bestSurvival);
          els.stat2Label.textContent = t.statAvgDist;
          els.stat2Val.textContent = playedWithPin.length ? formatDistance(avgDist, state.unit) : '—';
          els.stat3Label.textContent = t.statBestShot;
          els.stat3Val.textContent = playedWithPin.length ? formatDistance(bestDist, state.unit) : '—';

          state.results.forEach((r, idx) => {
            const hit = getSurvivalHitInfo(r.damage, r.hpAfter, r.timedOut, r.healed);
            const row = document.createElement('div');
            row.className = 'py-2.5 flex items-center justify-between gap-3 text-sm';
            const dmgText = r.damage === 0 ? (r.healed ? `+${r.healed} HP` : '0 HP') : `-${fmtNum(r.damage)} HP`;
            const dmgColor = r.damage === 0 ? 'text-emerald-500' : 'text-rose-500';
            const sub = r.timedOut ? t.timeoutSub(r.hpAfter) : `${formatDistance(r.distKm, state.unit)} · ${r.hpAfter} HP`;
            row.innerHTML = `
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-base shrink-0">${hit.emoji}</span>
                <div class="min-w-0">
                  <p class="font-semibold text-slate-900 truncate">${idx + 1}. ${pName(r.place)}</p>
                  <p class="text-xs text-slate-500">${sub}</p>
                </div>
              </div>
              <span class="font-bold tabular-nums ${dmgColor} shrink-0">${dmgText}</span>
            `;
            els.summaryList.appendChild(row);
          });
          els.btnPlayAgain.textContent = t.tryAgain;
        } else if (state.mode === 'blitz') {
          els.summarySubtitle.textContent = `PINEVERTHING · Blitz 90s (${t.packClean[state.pack]})`;
          els.summaryTotal.textContent = fmtNum(state.totalScore);
          els.summaryDenom.textContent = 'pts';
          els.summaryRank.textContent = t.blitzRank(state.results.length);
          els.summaryRank.className = 'mt-1 text-sm font-medium text-amber-500';
          els.summaryEmojis.textContent = state.results.map((r) => getAccuracyInfo(Math.min(1000, r.score)).emoji).join(' ');

          const avgDist = state.results.length ? state.results.reduce((a, r) => a + r.distKm, 0) / state.results.length : 0;
          const bestDist = state.results.length ? Math.min(...state.results.map((r) => r.distKm)) : 0;

          els.extraStatsRow.classList.remove('hidden');
          els.stat1Label.textContent = t.statBlitzRecord;
          els.stat1Val.textContent = fmtNum(state.bestBlitz);
          els.stat2Label.textContent = t.statAvgDist;
          els.stat2Val.textContent = state.results.length ? formatDistance(avgDist, state.unit) : '—';
          els.stat3Label.textContent = t.statBestShot;
          els.stat3Val.textContent = state.results.length ? formatDistance(bestDist, state.unit) : '—';

          state.results.forEach((r, idx) => {
            const info = getAccuracyInfo(Math.min(1000, r.score));
            const row = document.createElement('div');
            row.className = 'py-2.5 flex items-center justify-between gap-3 text-sm';
            row.innerHTML = `
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-base shrink-0">${info.emoji}</span>
                <div class="min-w-0">
                  <p class="font-semibold text-slate-900 truncate">${idx + 1}. ${pName(r.place)}</p>
                  <p class="text-xs text-slate-500">${formatDistance(r.distKm, state.unit)}</p>
                </div>
              </div>
              <span class="font-bold tabular-nums text-slate-900 shrink-0">${fmtNum(r.score)}</span>
            `;
            els.summaryList.appendChild(row);
          });
          els.btnPlayAgain.textContent = t.newBlitz;
        } else if (state.mode === 'duel') {
          els.extraStatsRow.classList.add('hidden');
          els.summarySubtitle.textContent = `PINEVERTHING · ${t.duelMode.replace('⚔️ ', '')} (${t.packClean[state.pack]})`;
          const champ = state.duelP1Score > state.duelP2Score ? t.p1Champ : state.duelP2Score > state.duelP1Score ? t.p2Champ : t.tieChamp;
          els.summaryTotal.textContent = `${fmtNum(state.duelP1Score)} × ${fmtNum(state.duelP2Score)}`;
          els.summaryDenom.textContent = '';
          els.summaryRank.textContent = champ;
          els.summaryRank.className = `mt-1 text-sm font-bold ${state.duelP1Score >= state.duelP2Score ? 'text-rose-500' : 'text-indigo-400'}`;
          els.summaryEmojis.textContent = state.results.map((r) => (r.p1Pts > r.p2Pts ? '🔴' : r.p2Pts > r.p1Pts ? '🟣' : '🤝')).join(' ');

          state.results.forEach((r, idx) => {
            const row = document.createElement('div');
            row.className = 'py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm';
            row.innerHTML = `
              <div class="min-w-0">
                <p class="font-semibold text-slate-900 truncate">${idx + 1}. ${pName(r.place)}</p>
                <p class="text-[11px] text-slate-500">${t.p1Short}: ${formatDistance(r.p1Dist, state.unit)} · ${t.p2Short}: ${formatDistance(r.p2Dist, state.unit)}</p>
              </div>
              <div class="text-right font-bold tabular-nums shrink-0">
                <span class="text-rose-500">${r.p1Pts}</span>
                <span class="text-slate-400 mx-1">×</span>
                <span class="text-indigo-400">${r.p2Pts}</span>
              </div>
            `;
            els.summaryList.appendChild(row);
          });
          els.btnPlayAgain.textContent = t.rematch2p;
        } else {
          els.extraStatsRow.classList.add('hidden');
          const maxPts = state.results.length * MAX_ROUND_POINTS;
          els.summarySubtitle.textContent = state.mode === 'daily'
            ? `PINEVERTHING #${dailyMeta.edition} · ${formatDailyDate()}`
            : `PINEVERTHING · ${t.freeMode} (${t.packClean[state.pack]})`;
          els.summaryTotal.textContent = fmtNum(state.totalScore);
          els.summaryDenom.textContent = `/ ${fmtNum(maxPts)}`;
          els.summaryRank.textContent = getRankTitle(Math.round((state.totalScore / Math.max(1, maxPts)) * 5000));
          els.summaryRank.className = 'mt-1 text-sm font-medium text-emerald-500';
          els.summaryEmojis.textContent = state.results.map((r) => getAccuracyInfo(r.score).emoji).join(' ');

          state.results.forEach((r, idx) => {
            const info = getAccuracyInfo(r.score);
            const row = document.createElement('div');
            row.className = 'py-2.5 flex items-center justify-between gap-3 text-sm';
            row.innerHTML = `
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-base shrink-0">${info.emoji}</span>
                <div class="min-w-0">
                  <p class="font-semibold text-slate-900 truncate">${idx + 1}. ${pName(r.place)}</p>
                  <p class="text-xs text-slate-500">${formatDistance(r.distKm, state.unit)}</p>
                </div>
              </div>
              <span class="font-bold tabular-nums text-slate-900 shrink-0">${fmtNum(r.score)}</span>
            `;
            els.summaryList.appendChild(row);
          });
          els.btnPlayAgain.textContent = t.playFree;
        }

        els.summaryModal.classList.remove('hidden');
      }

      function copyShareText() {
        const t = T();
        let text = '';
        if (state.mode === 'survival') {
          const squares = state.results.map((r) => getSurvivalHitInfo(r.damage, r.hpAfter, r.timedOut, r.healed).emoji).join('');
          text = `PINEVERTHING (${t.survivalMode} 1000 HP · 50s) — ${state.survivedCount} ${state.survivedCount === 1 ? t.survivedOne : t.survivedMany}\n${squares}`;
        } else if (state.mode === 'blitz') {
          text = `PINEVERTHING (Blitz 90s) — ${fmtNum(state.totalScore)} pts (${state.results.length}) ⚡`;
        } else if (state.mode === 'duel') {
          text = `PINEVERTHING (2P Duel) — ${t.p1Short} ${fmtNum(state.duelP1Score)} × ${fmtNum(state.duelP2Score)} ${t.p2Short} ⚔️`;
        } else {
          const maxPts = state.results.length * MAX_ROUND_POINTS;
          const header = state.mode === 'daily'
            ? `PINEVERTHING #${dailyMeta.edition} — ${fmtNum(state.totalScore)}/${fmtNum(maxPts)}`
            : `PINEVERTHING (${t.packClean[state.pack]}) — ${fmtNum(state.totalScore)}/${fmtNum(maxPts)}`;
          const squares = state.results.map((r) => getAccuracyInfo(r.score).emoji).join('');
          text = `${header}\n${squares}`;
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text)
            .then(() => showToast(t.copiedToast))
            .catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      }

      function fallbackCopy(text) {
        const t = T();
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(t.copiedToast);
        } catch (e) {
          showToast(t.copyFailToast);
        }
        document.body.removeChild(ta);
      }

      function refreshUnitDisplays() {
        els.btnUnit.textContent = state.unit;
        savePrefs();
        if (state.phase === 'revealed' && state.results.length > 0 && state.mode !== 'duel') {
          const r = state.results[state.results.length - 1];
          if (r.guess) els.distanceText.innerHTML = T().distFromTarget(formatDistance(r.distKm, state.unit));
        } else if (state.phase === 'summary') {
          openSummary();
        }
        if (!els.collectionModal.classList.contains('hidden')) renderCollectionModal();
      }

      // =========================================================================
      // 12. EVENT LISTENERS
      // =========================================================================
      els.btnStartDaily.addEventListener('click', () => startGame('daily'));
      els.btnStartSurvival.addEventListener('click', () => startGame('survival'));
      els.btnStartBlitz.addEventListener('click', () => startGame('blitz'));
      els.btnStartDuel.addEventListener('click', () => startGame('duel'));
      els.btnStartFree.addEventListener('click', () => startGame('free'));
      els.btnStartCollection.addEventListener('click', openCollectionModal);
      els.btnOpenCollection.addEventListener('click', openCollectionModal);
      els.btnCloseCollection.addEventListener('click', () => els.collectionModal.classList.add('hidden'));

      els.btnLang.addEventListener('click', () => applyLanguage(state.lang === 'pt' ? 'en' : 'pt'));
      els.startLangPt.addEventListener('click', () => applyLanguage('pt'));
      els.startLangEn.addEventListener('click', () => applyLanguage('en'));

      els.btnTheme.addEventListener('click', () => applyTheme(!state.darkMode));
      els.startThemeToggle.addEventListener('click', () => applyTheme(!state.darkMode));

      els.packSelector.addEventListener('click', (e) => {
        const btn = e.target.closest('.pack-chip');
        if (!btn) return;
        state.pack = btn.getAttribute('data-pack') || 'all';
        renderPackSelector();
      });

      els.colFilterTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.col-filter-btn');
        if (!btn) return;
        state.colFilter = btn.getAttribute('data-colfilter') || 'all';
        renderCollectionModal();
      });

      els.colSearchInput.addEventListener('input', (e) => {
        state.colSearch = e.target.value;
        renderCollectionModal();
      });

      els.colRegionSelect.addEventListener('change', (e) => {
        state.colRegion = e.target.value;
        renderCollectionModal();
      });

      els.colStatusSelect.addEventListener('change', (e) => {
        state.colStatus = e.target.value;
        renderCollectionModal();
      });

      els.colSortSelect.addEventListener('change', (e) => {
        state.colSort = e.target.value;
        renderCollectionModal();
      });

      els.btnPlayFilteredPack.addEventListener('click', () => {
        state.pack = state.colFilter;
        renderPackSelector();
        els.collectionModal.classList.add('hidden');
        startGame('free');
      });

      els.collectionGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-fly-id]');
        if (!btn) return;
        const id = btn.getAttribute('data-fly-id');
        const place = PLACES.find((p) => p.id === id);
        if (!place || !map) return;
        els.collectionModal.classList.add('hidden');
        els.startModal.classList.add('hidden');
        els.gameCard.classList.add('hidden');
        els.exploreBar.classList.add('hidden');
        if (overlayGroup) {
          overlayGroup.clearLayers();
          L.marker([place.lat, place.lng], {
            icon: makePinIcon('target', shortPlaceLabel(place)),
            interactive: false
          }).addTo(overlayGroup);
        }
        map.flyTo([place.lat, place.lng], 7, { duration: 0.8 });
        showToast(`📍 ${pName(place)} — ${pDetail(place)}`);
      });

      els.btnRadarHint.addEventListener('click', activateRadarHint);
      els.btnConfirm.addEventListener('click', confirmGuess);
      els.btnNext.addEventListener('click', nextStep);
      els.btnCopyResult.addEventListener('click', copyShareText);

      els.btnPlayAgain.addEventListener('click', () => startGame(state.mode === 'daily' ? 'free' : state.mode));
      els.btnExploreAgain.addEventListener('click', () => startGame(state.mode === 'daily' ? 'free' : state.mode));

      els.btnExploreMap.addEventListener('click', () => {
        state.phase = 'exploring';
        els.summaryModal.classList.add('hidden');
        els.exploreBar.classList.remove('hidden');
      });

      els.btnShowSummary.addEventListener('click', () => {
        state.phase = 'summary';
        els.exploreBar.classList.add('hidden');
        els.summaryModal.classList.remove('hidden');
      });

      els.btnHome.addEventListener('click', () => {
        stopTimers();
        state.phase = 'start';
        els.map.classList.remove('placing-cursor');
        els.gameCard.classList.add('hidden');
        els.summaryModal.classList.add('hidden');
        els.collectionModal.classList.add('hidden');
        els.exploreBar.classList.add('hidden');
        els.hudComboPill.classList.add('hidden');
        els.startModal.classList.remove('hidden');
        if (overlayGroup) overlayGroup.clearLayers();
        resetCamera(true);
      });

      els.layerTerrain.addEventListener('click', () => { setMapLayer('terrain'); redrawOverlays(); });
      els.layerSatellite.addEventListener('click', () => { setMapLayer('satellite'); redrawOverlays(); });
      els.layerClean.addEventListener('click', () => { setMapLayer('clean'); redrawOverlays(); });
      els.layerOpenmaps.addEventListener('click', () => { setMapLayer('openmaps'); redrawOverlays(); });

      els.btnUnit.addEventListener('click', () => {
        state.unit = state.unit === 'km' ? 'mi' : 'km';
        refreshUnitDisplays();
      });

      els.btnSound.addEventListener('click', () => {
        AudioFX.muted = !AudioFX.muted;
        els.iconSoundOn.classList.toggle('hidden', AudioFX.muted);
        els.iconSoundOff.classList.toggle('hidden', !AudioFX.muted);
      });

      els.btnZoomIn.addEventListener('click', () => { if (map) map.zoomIn(); });
      els.btnZoomOut.addEventListener('click', () => { if (map) map.zoomOut(); });
      els.btnZoomReset.addEventListener('click', () => resetCamera(true));

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (state.phase === 'placing' && state.guess) {
            e.preventDefault();
            confirmGuess();
          } else if (state.phase === 'revealed') {
            e.preventDefault();
            nextStep();
          }
        }
      });

      window.addEventListener('resize', syncMapHeight);

      // =========================================================================
      // 13. INIT ON LOAD
      // =========================================================================
      window.onload = function () {
        const prefs = safeReadJSON(PREFS_KEY, null);
        if (prefs) {
          if (prefs.lang === 'en' || prefs.lang === 'pt') state.lang = prefs.lang;
          if (typeof prefs.darkMode === 'boolean') state.darkMode = prefs.darkMode;
          if (prefs.unit === 'km' || prefs.unit === 'mi') state.unit = prefs.unit;
        }
        els.btnUnit.textContent = state.unit;
        els.hudEdition.textContent = `#${dailyMeta.edition}`;
        els.metaEdition.textContent = `#${dailyMeta.edition}`;
        state.bestSurvival = Number(safeReadJSON(SURVIVAL_BEST_KEY, 0)) || 0;
        state.bestBlitz = Number(safeReadJSON(BLITZ_BEST_KEY, 0)) || 0;
        state.collection = safeReadJSON(COLLECTION_KEY, {}) || {};
        updateCollectionCounters();
        if (safeReadJSON(DAILY_STORAGE_KEY, null)) {
          els.dailySavedNote.classList.remove('hidden');
        }
        initMap();
        applyTheme(state.darkMode);
        applyLanguage(state.lang);
      };
    })();
