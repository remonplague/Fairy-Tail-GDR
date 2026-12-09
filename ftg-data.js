/* Fairy Tail GDR - il compendio (dati). starsprove.forumfree.it
   Magie, vie della magia, gilde, Emporio dei Premi e negozi per il gioco di ruolo, anno X826, linea temporale originale.
   Fairy Tail (c) Hiro Mashima / Kodansha: gioco amatoriale non ufficiale, senza personaggi ne' eventi della serie.
   Il sistema (azioni, posizione ed effetto, stress, orologi) e' basato su Blades in the Dark di John Harper
   (One Seven Design), licenza Creative Commons Attribuzione 3.0. Codice e testi di Skylark. */
window.FTG_DATA = window.FTG_DATA || {};
(function () {
  var D = window.FTG_DATA;
  /* le magie: nome, categoria, famiglia, rarita' (0 comune, 1 rara, 2 perduta), via, azioni, costo, descrizione, incantesimi d'esempio, nota di gioco */
  function M(n, ca, fa, lv, via, az, co, ds, ex, no, ic) { return { n: n, ca: ca, fa: fa, lv: lv, via: via, az: az, co: co, ds: ds, ex: ex, no: no || "", ic: ic || "" }; }
  D.magie = { items: [
    M("Magia del Fuoco", "Caster", "Elementale", 0, "elementalista", "Combattere, Incanalare", "1 stress per gli incantesimi potenti", "Fiamme evocate dal proprio potere magico: scaldano, illuminano, bruciano. È la magia più diffusa nelle gilde di Fiore, e la più difficile da tenere a bada quando ci si arrabbia.", "Pugno di brace, Muro ardente, Cometa scarlatta", "Contro il ghiaccio e il legno l’effetto sale di un grado; sott’acqua scende.", "flame"),
    M("Magia dell’Acqua", "Caster", "Elementale", 0, "elementalista", "Plasmare, Destreggiarsi", "1 stress per gli incantesimi potenti", "Correnti, bolle e lame liquide. Chi la pratica impara presto che l’acqua non si spezza: si piega e torna.", "Frusta di marea, Bolla di riflusso, Pioggia d’aghi", "Vicino a fiumi, porti o sotto la pioggia si tira con un dado in più.", "spirit"),
    M("Magia del Vento", "Caster", "Elementale", 0, "elementalista", "Destreggiarsi, Incanalare", "1 stress per gli incantesimi potenti", "Raffiche, vortici e lame d’aria. I maghi del vento sono i più veloci di ogni squadra e quasi sempre i primi ad arrivare.", "Falce d’aria, Passo di raffica, Occhio del ciclone", "Può portare un compagno in salto o in volo breve: è un’azione di Destreggiarsi, posizione rischiosa.", "route"),
    M("Magia del Fulmine", "Caster", "Elementale", 1, "elementalista", "Combattere, Incanalare", "1 stress a incantesimo", "Scariche che corrono più veloci del pensiero. Rara, rumorosa e spettacolare: le gilde se la contendono.", "Lancia di tuono, Scarica a catena, Corsa elettrica", "Chi la usa al chiuso rischia di friggere lacrima e congegni: è una complicazione facile da offrire.", "flame"),
    M("Magia della Terra", "Caster", "Elementale", 0, "elementalista", "Forzare, Sostenere", "1 stress per gli incantesimi potenti", "Roccia che si alza, terreno che si apre, sabbia che diventa scudo. Lenta da avviare, impossibile da fermare.", "Pugno di roccia, Bastione, Sabbie mobili", "Con Sostenere protegge i compagni: chi è dietro un Bastione resiste con un dado in più.", "shield"),
    M("Creazione: Ghiaccio", "Caster", "Creazione", 0, "creatore", "Plasmare, Armeggiare", "1 stress per le creazioni grandi", "Il mago dà forma al gelo con le mani: armi, ponti, gabbie, perfino animali. Più la forma è precisa, più resiste.", "Lancia di gelo, Scudo di brina, Giardino d’inverno", "Le creazioni statiche durano una scena; quelle dinamiche (che si muovono) costano 1 stress in più.", "gem"),
    M("Creazione: Legno", "Caster", "Creazione", 0, "creatore", "Plasmare, Sostenere", "1 stress per le creazioni grandi", "Radici, rami e rovi nati dal nulla. Una magia gentile finché qualcuno non minaccia chi le sta accanto.", "Rovi intrecciati, Ponte vivo, Arco di quercia", "Fuori città, nei boschi e nei parchi, le creazioni sono più grandi: effetto superiore.", "leaf"),
    M("Creazione: Luce", "Caster", "Creazione", 1, "creatore", "Plasmare, Combattere", "1 stress a creazione", "Armi e figure di luce solida, che svaniscono appena il mago smette di pensarle.", "Spade d’alba, Scala di raggi, Falco lucente", "Funziona male in pieno giorno contro chi usa magie d’ombra: posizione rischiosa.", "sparkle"),
    M("Ri-equipaggiamento", "Holder", "Armi", 0, "armigero", "Combattere, Forzare", "nessuno: servono armi e armature vere", "Il mago custodisce armi e armature in uno spazio magico e le cambia in un lampo. Ogni pezzo va comprato, forgiato o guadagnato.", "Cambio rapido, Lame danzanti, Armatura del Bastione", "Ogni arma o armatura nel deposito è un oggetto da Negozi o dall’Emporio: più pezzi, più scelte in battaglia.", "sword"),
    M("Magia delle Armi Incantate", "Holder", "Armi", 0, "armigero", "Combattere, Armeggiare", "1 stress per risvegliare l’arma", "Un’arma sola, legata al mago, che si risveglia quando lui la chiama: una lancia che torna in mano, uno scudo che si allarga.", "Ritorno fedele, Filo del vento, Scudo d’ottone", "L’arma è un oggetto con un nome: chi la perde subisce un trauma finché non la ritrova.", "shield"),
    M("Take Over: Bestia", "Caster", "Trasformazione", 1, "trasformista", "Forzare, Combattere", "1 stress per ogni trasformazione", "Il mago assume parti o forma intera di una bestia che ha sconfitto o conosciuto. Più è forte la bestia, più è difficile tornare sé stessi.", "Artigli di lupo, Pelle di roccia, Ali di nibbio", "Una trasformazione completa dura una scena; restarci oltre fa tirare per non perdere il controllo.", "paw"),
    M("Magia della Trasformazione", "Caster", "Trasformazione", 0, "trasformista", "Furtività, Convincere", "nessuno per i cambi piccoli", "Cambiare volto, voce, età, a volte specie. Perfetta per infiltrarsi; terribile se ti scoprono.", "Volto altrui, Forma di gatto, Voce prestata", "Con Furtività o Convincere ingannare chi non ti conosce è controllato; chi ti conosce bene ti guarda due volte.", "mask"),
    M("Magia degli Spiriti Celesti", "Holder", "Evocazione", 1, "evocatore", "Convincere, Incanalare", "1 stress per tenere aperto un cancello", "Con una chiave si apre un cancello verso il mondo degli spiriti e si chiama uno spirito con cui si è stretto un contratto. Gli spiriti hanno caratteri, giorni liberi e opinioni.", "Apertura del cancello, Contratto stellare, Richiamo d’emergenza", "Ogni chiave è un oggetto: le chiavi d’argento si comprano, quelle d’oro si guadagnano (Emporio). Lo spirito è un personaggio del narratore.", "key"),
    M("Magia di Contratto", "Caster", "Evocazione", 0, "evocatore", "Convincere, Sostenere", "1 stress a evocazione", "Bestie e creature legate al mago da un patto: un lupo d’ombra, uno sciame di farfalle, un rospo gigante che si lamenta sempre.", "Chiamata del branco, Patto di sangue, Guardiano di soglia", "La creatura agisce come un compagno: può fare un’azione di gruppo con te.", "paw"),
    M("Magia delle Marionette", "Caster", "Evocazione", 0, "evocatore", "Armeggiare, Plasmare", "1 stress per animare più figure", "Fili di magia che danno vita a bambole, statue, armature vuote. In città basta un manichino da sarto.", "Fili d’argento, Compagnia di legno, Danza dei manichini", "Le figure animate possono sopportare un danno al posto tuo, una volta per scena.", "users"),
    M("Magia delle Rune", "Caster", "Scrittura", 1, "runico", "Studiare, Armeggiare", "1 stress per le barriere grandi", "Parole scritte nell’aria o a terra che diventano legge: chi entra non esce, chi parla perde la voce, chi corre si ferma.", "Barriera runica, Trappola di parole, Sigillo del silenzio", "Le rune si preparano: con un tiro di Studiare prima della scena hai effetto superiore quando scattano.", "rune"),
    M("Magia del Glifo", "Caster", "Scrittura", 0, "runico", "Studiare, Percepire", "nessuno per leggere, 1 stress per scrivere", "Cerchi e simboli tracciati con la magia per leggere, decifrare, aprire, chiudere. Gli archivisti del Consiglio la adorano.", "Cerchio rivelatore, Serratura di luce, Mappa viva", "Leggere un incantesimo altrui è Percepire; spezzarlo è Studiare, posizione rischiosa.", "seal"),
    M("Magia Curativa", "Caster", "Supporto", 1, "guaritore", "Sostenere, Percepire", "1 stress per guarire un’ammaccatura grave", "Rarissima e preziosa: chiude ferite, calma febbri, rimette in piedi. Ogni gilda farebbe follie per un guaritore.", "Soffio lenitivo, Mano calda, Benedizione del mattino", "Guarire in scena riduce di un livello una ferita. Non riporta indietro chi è caduto.", "heart"),
    M("Magia del Supporto", "Caster", "Supporto", 0, "guaritore", "Sostenere, Incanalare", "1 stress a potenziamento", "Rinforzi per i compagni: più velocità, più forza, più resistenza. Non brilla da sola, ma cambia le battaglie.", "Passo leggero, Braccia di ferro, Velo di pazienza", "Dai un dado in più all’azione di un compagno invece di un semplice aiuto (che costa comunque 1 stress).", "sparkle"),
    M("Magia delle Illusioni", "Caster", "Incanto", 0, "incantatore", "Convincere, Furtività", "1 stress per le illusioni grandi", "Immagini, suoni e odori che non esistono. Funziona finché qualcuno non ci passa attraverso.", "Miraggio, Specchio doppio, Corridoio infinito", "Contro chi è distratto è controllata; contro chi sa di cercare un’illusione è disperata.", "eye"),
    M("Magia della Musica", "Holder", "Incanto", 0, "incantatore", "Convincere, Sostenere", "serve uno strumento", "Melodie che fanno ballare, dormire, coraggio o paura. Lo strumento è la bacchetta, la voce è il cuore.", "Ballata del coraggio, Ninna nanna di piombo, Marcia trionfale", "Una canzone dura finché suoni: ogni turno in cui fai altro, finisce.", "bell"),
    M("Magia delle Carte", "Holder", "Incanto", 0, "incantatore", "Percepire, Armeggiare", "serve un mazzo", "Carte che predicono, esplodono, legano. Ogni mazzo è diverso e i maghi più bravi se li disegnano da soli.", "Lettura del destino, Raffica di semi, Il Carro", "Una volta per missione puoi chiedere al narratore un presagio vero sulla prossima scena.", "star"),
    M("Ammazzadraghi", "Caster", "Perduta", 2, "elementalista", "Combattere, Incanalare", "1 stress a tecnica", "Una magia antica insegnata, si dice, dai draghi stessi. Permette di mangiare il proprio elemento per riprendere forza. Nessuno sa dove siano finiti i draghi.", "Ruggito, Artiglio, Ala del drago", "Si ottiene solo con l’Emporio (Leggendario) o con una storia approvata dallo staff.", "flame"),
    M("Ammazzadei", "Caster", "Perduta", 2, "elementalista", "Combattere, Incanalare", "1 stress a tecnica", "Gemella oscura della magia dei draghi: un elemento nero come l’inchiostro, capace di ferire anche gli spiriti.", "Urlo divino, Falce nera, Danza del vuoto", "Si ottiene solo con l’Emporio o con una storia approvata dallo staff.", "skull"),
    M("Magia del Tempo", "Caster", "Perduta", 2, "runico", "Studiare, Plasmare", "2 stress a incantesimo", "Far invecchiare un ponte, ringiovanire una porta, fermare un attimo una freccia. Proibita in pubblico dal Consiglio Magico.", "Attimo sospeso, Ruggine istantanea, Ritorno del giorno", "Usarla davanti a testimoni fa salire l’orologio dell’attenzione del Consiglio.", "hourglass")
  ] };

  /* le vie della magia: abilita' speciali (una alla creazione, le altre con l'esperienza) */
  function V(n, k, intro, items) { return { n: n, k: k, intro: intro, items: items.map(function (x) { return { n: x[0], ds: x[1], w: x[2] || "" }; }) }; }
  D.vie = { groups: [
    V("Elementalista", "Fuoco, acqua, vento, fulmine, terra", "Chi segue questa via colpisce forte e per primo. Azioni iniziali: Incanalare ●●, Combattere ●.", [
      ["Potenza grezza", "Quando attacchi con il tuo elemento, il tuo effetto sale di un grado se accetti 1 stress."],
      ["Elemento vivo", "Se il tuo elemento è già presente sulla scena (un incendio, un fiume, una tempesta) tiri con un dado in più."],
      ["Furia controllata", "Una volta per missione puoi resistere a una conseguenza fisica senza pagare stress."],
      ["Secondo elemento", "Impari un secondo elemento affine al primo. Chiedi allo staff quale ha senso per il tuo mago.", "avanzata"]
    ]),
    V("Creatore", "Ghiaccio, legno, luce, pietra", "Mani veloci e fantasia: quello che immagini, esiste. Azioni iniziali: Plasmare ●●, Armeggiare ●.", [
      ["Forme perfette", "Quando crei qualcosa che hai già creato altre volte, la posizione migliora di un grado."],
      ["Ponte per tutti", "Le tue creazioni possono reggere l’intera squadra: aiutare costa 0 stress se aiuti con una creazione."],
      ["Statico e dinamico", "Le creazioni che si muovono non costano stress extra."],
      ["Opera maestra", "Una volta per missione crei qualcosa di enorme: un castello, una diga, un drago di ghiaccio. Effetto superiore e 2 stress.", "avanzata"]
    ]),
    V("Armigero", "Ri-equipaggiamento e armi incantate", "Un arsenale intero a portata di pensiero. Azioni iniziali: Combattere ●●, Forzare ●.", [
      ["Cambio rapido", "Cambiare arma o armatura non ti costa mai un’azione: lo fai mentre fai altro."],
      ["Armatura su misura", "Ogni armatura che possiedi ti dà un’armatura speciale contro un tipo di danno (fuoco, taglio, magia…)."],
      ["Guardia del corpo", "Quando ti metti davanti a un compagno, resisti al suo posto con un dado in più."],
      ["Cento lame", "Una volta per missione attacchi con tutto il tuo arsenale insieme: effetto superiore contro un gruppo.", "avanzata"]
    ]),
    V("Trasformista", "Take Over e trasformazioni", "Diventi ciò che serve: una bestia, un altro, un’arma vivente. Azioni iniziali: Forzare ●, Furtività ●, Incanalare ●.", [
      ["Mille volti", "Quando ti infiltri con un aspetto diverso, la posizione migliora di un grado."],
      ["Anima selvaggia", "Mentre sei trasformato in bestia, Forzare e Combattere tirano con un dado in più; Convincere con uno in meno."],
      ["Ritorno a sé", "Quando rischi di perdere il controllo, un compagno può riportarti indietro chiamandoti per nome: resisti con 2 dadi in più."],
      ["Forma suprema", "Ottieni una trasformazione completa e unica, decisa con lo staff. Vale come magia rara.", "avanzata"]
    ]),
    V("Evocatore", "Spiriti celesti, contratti, marionette", "Non combatti mai da solo: qualcuno risponde sempre. Azioni iniziali: Convincere ●●, Sostenere ●.", [
      ["Amico fidato", "Il tuo spirito o la tua creatura preferita ha un nome e un carattere: quando lo chiami, tira con un dado in più."],
      ["Due cancelli", "Puoi tenere aperti due evocazioni insieme pagando 1 stress invece di 2."],
      ["Patto antico", "Una volta per missione una creatura evocata compie un’impresa al posto tuo: tu non tiri, il narratore decide come va con effetto superiore."],
      ["Chiave d’oro", "Stringi un contratto con uno spirito potente (vale come premio Leggendario dell’Emporio).", "avanzata"]
    ]),
    V("Runico", "Rune, glifi, scrittura magica", "La pazienza è un incantesimo. Azioni iniziali: Studiare ●●, Percepire ●.", [
      ["Preparato", "All’inizio di ogni missione hai una trappola runica già pronta: dichiarala quando serve."],
      ["Lettura veloce", "Capire un incantesimo, una barriera o un sigillo non ti costa mai un’azione."],
      ["Gabbia di parole", "Le tue barriere tengono dentro anche chi è più forte di te: posizione controllata quando le scrivi in anticipo."],
      ["Legge scritta", "Una volta per missione scrivi una regola che vale per tutta la scena (“nessuno vola”, “nessuno mente”).", "avanzata"]
    ]),
    V("Guaritore", "Cura, supporto, protezione", "Il primo a correre e l’ultimo a cadere. Azioni iniziali: Sostenere ●●, Percepire ●.", [
      ["Mani calde", "Guarire un compagno non ti costa stress se lo fai fuori dal combattimento."],
      ["Scudo d’aria", "Quando proteggi un compagno, lui resiste con un dado in più."],
      ["Medico di gilda", "Tra una missione e l’altra ogni compagno della tua squadra recupera 1 stress in più."],
      ["Miracolo", "Una volta per arco narrativo puoi cancellare un trauma appena preso da un compagno.", "avanzata"]
    ]),
    V("Incantatore", "Incanti, carisma, illusioni", "Trasforma ogni battaglia in uno spettacolo di luce, e convince gli altri a seguirlo dentro. Azioni iniziali: Convincere ●●, Percepire ●.", [
      ["Spettacolo", "Quando distrai o affascini un pubblico, l’effetto sale di un grado."],
      ["Lingua d’argento", "Puoi usare Convincere al posto di Combattere per far arrendere, fuggire o esitare un nemico."],
      ["Luce che ispira", "Quando un compagno ti segue in un’azione di gruppo, il gruppo tira con un dado in più."],
      ["Gran finale", "Una volta per missione trasformi una scena intera: tutti i compagni recuperano 1 stress e la posizione migliora per tutti.", "avanzata"]
    ])
  ] };

  /* gilde e ordini del Regno */
  function G(n, k, intro, items) { return { n: n, k: k, intro: intro, items: items.map(function (x) { return { n: x[0], w: x[1], ds: x[2], req: x[3] || "" }; }) }; }
  D.gilde = { groups: [
    G("Fairy Tail", "La nostra gilda", "La gilda di Magnolia: chiassosa, testarda, sempre in mezzo ai guai. Qui gioca ogni personaggio del forum, e ogni membro è stato creato da un giocatore.", [
      ["La Sala Comune", "Magnolia", "Il bancone, le tavolate, il palco e la bacheca delle missioni. Qui si accettano gli incarichi e si festeggia quando si torna.", "Ogni personaggio approvato è un membro della gilda."],
      ["Il Maestro della gilda", "Staff", "Chi guida la gilda nel gioco è un personaggio dello staff, mai un personaggio della serie. Approva le missioni di rango S e parla con il Consiglio.", ""],
      ["I maghi di rango S", "Grado", "Il grado più alto: si ottiene superando la prova annuale sull’isola di Tenrou, giocata come evento.", "Serve un mago di rango A con almeno cinque missioni concluse."]
    ]),
    G("Le altre gilde ufficiali", "Riconosciute dal Consiglio Magico", "Fiore conta decine di gilde legali. Nel nostro X826 sono rivali, alleate, clienti: le gilde della serie esistono come luoghi, ma i loro membri sono tutti da inventare.", [
      ["Le gilde della capitale", "Crocus", "Le più ricche e le più seguite durante i Grandi Giochi della Magia. Mandano osservatori a ogni torneo.", ""],
      ["Le gilde del mare", "Hargeon e le coste", "Scortano navi, cacciano mostri marini, litigano per i porti.", ""],
      ["Le gilde di montagna", "Terre selvagge", "Piccole, dure, abituate a lavorare da sole. Ottime alleate in missione, pessime compagne di bevute.", ""],
      ["Creare una gilda", "Su richiesta", "Un giocatore può proporre allo staff una gilda rivale o alleata, con sede, simbolo e carattere. I membri sono personaggi giocanti o del narratore.", "Si chiede in Ingresso alla Gilda."]
    ]),
    G("Il Consiglio Magico", "Era", "Governa la magia del Regno: emette le licenze, punisce gli abusi, mette fuori legge le gilde oscure.", [
      ["I Dieci Santi", "Titolo", "I dieci maghi più forti del continente, nominati dal Consiglio. Nel nostro gioco i titoli sono vacanti o occupati da personaggi del narratore senza volto.", ""],
      ["I Cavalieri delle Rune", "Forze dell’ordine", "Arrestano i maghi criminali e sorvegliano le magie proibite. Si possono giocare come personaggi.", "Serve una scheda con la gilda “Cavalieri delle Rune”."],
      ["Le licenze", "Burocrazia", "Ogni mago ha una licenza con il proprio rango. Usare magie proibite può costare la licenza, e la gilda paga le conseguenze.", ""]
    ]),
    G("Le gilde oscure", "Fuori legge", "Gilde senza licenza che vendono maledizioni, rubano lacrima e assoldano mercenari. Tutte originali del forum.", [
      ["Il Corvo d’Ossidiana", "Contrabbando", "Trafficano lacrima rubate e magie proibite lungo le ferrovie del sud.", ""],
      ["La Lanterna Spezzata", "Maledizioni", "Accettano qualunque incarico, se il prezzo è giusto. Il loro simbolo compare su porte che poi nessuno apre più.", ""],
      ["La Mano Grigia", "Mercenari", "Ex maghi di gilda, cacciati o pentiti. Combattono per chi paga e non fanno domande.", ""],
      ["Giocare un mago oscuro", "Su richiesta", "Si può, con una storia approvata dallo staff e un motivo per incrociare la strada della gilda.", "Si chiede in Ingresso alla Gilda."]
    ])
  ] };

  /* l'Emporio dei Premi: premi speciali comprati con i Punti Emporio */
  D.emporio = {
    intro: "L’Emporio raccoglie ricompense speciali che non si comprano con i Jewel: si ottengono con i Punti Emporio, guadagnati con le missioni, gli eventi e i traguardi narrativi. Ogni premio è pensato per far crescere il tuo mago.",
    items: [
      { n: "Chiave stellare d’oro", r: "Leggendario", pt: 350, img: "e01", ds: "Una chiave forgiata con magia celeste. Permette un contratto con uno spirito celeste di rango elevato.", no: "Richiede la magia degli Spiriti Celesti." },
      { n: "Magia perduta: Ammazzadraghi", r: "Epico", pt: 300, img: "e02", ds: "Una magia antica e rarissima legata al potere dei draghi. Abilità devastanti e una resistenza fuori dal comune.", no: "Sostituisce o affianca la magia del mago, con una storia approvata." },
      { n: "Take Over: Anima Infernale", r: "Epico", rc: "#7b52ab", pt: 300, img: "e03", ds: "Una forma di Take Over che sveglia una bestia demoniaca dentro il mago. Potentissima, difficile da domare.", no: "Richiede la magia Take Over." },
      { n: "Equipaggiamento leggendario", r: "Raro", pt: 220, img: "e04", ds: "Un’arma o un’armatura forgiata su misura dai fabbri migliori di Fiore, con un bonus unico.", no: "Vale come oggetto con un’abilità speciale decisa con lo staff." },
      { n: "Armatura di Ri-equipaggiamento", r: "Raro", pt: 180, img: "e05", ds: "Un set d’armatura esclusivo per chi usa il Ri-equipaggiamento, intriso di magia antica.", no: "Dà armatura speciale contro un tipo di danno." },
      { n: "Lacrima rara", r: "Non comune", pt: 120, img: "e06", ds: "Un cristallo che contiene un potere magico straordinario. Potenzia un’abilità, un’arma o un incantesimo.", no: "Un incantesimo a scelta ha effetto superiore una volta per missione." },
      { n: "Compagno Exceed", r: "Non comune", pt: 100, img: "e07", ds: "Un piccolo gatto alato che ti segue in ogni avventura: vola, chiacchiera, aiuta in battaglia e fuori.", no: "L’Exceed è un compagno: può portarti in volo e aiutarti senza costare stress, una volta per scena." },
      { n: "Titolo o bonus evento", r: "Evento", av: "Limitata", img: "e08", ds: "Titoli, medaglie e bonus che si ottengono solo durante gli archi narrativi e gli eventi organizzati dallo staff.", no: "Disponibili solo durante gli eventi." }
    ],
    rules: [
      "I Punti Emporio si guadagnano concludendo missioni (D 5, C 10, B 20, A 35, S 60), partecipando agli eventi e raggiungendo traguardi narrativi decisi dallo staff.",
      "Per riscattare un premio si apre una discussione in Emporio e Negozi con il nome del mago, il premio e il conto dei punti. Lo staff approva e aggiorna la scheda.",
      "Le ricompense sono limitate: lo staff si riserva di accettare, rimandare o adattare un premio alla storia del personaggio."
    ]
  };

  /* negozi, possedimenti ed equipaggiamento: prezzi in Jewel */
  D.mercato = {
    intro: "Con i Jewel guadagnati in missione si comprano case, negozi, armi, armature e tutto quello che serve per partire. I prezzi sono in Jewel, la moneta del Regno di Fiore.",
    items: [
      { n: "Appartamento a Magnolia", p: "45.000", ty: "Casa", ic: "home", tag: "Popolare", img: "n01", f: "65123658", ds: "Accogliente, nel cuore della città: vicino alla gilda, alla stazione e ai negozi. Si paga d’affitto ogni mese di gioco." },
      { n: "Casa di quartiere", p: "80.000", ty: "Casa", ic: "home", tag: "Acquistabile", img: "n02", f: "65123658", ds: "Una casa indipendente in un quartiere tranquillo, con giardino e spazio per allenarsi. Si può dividere con la squadra." },
      { n: "Taverna", p: "120.000", ty: "Attività", ic: "fire", tag: "Popolare", img: "n03", f: "65123658", ds: "Una taverna vicino alla gilda: incontri, feste e voci di corridoio. Rende qualche Jewel a ogni arco narrativo." },
      { n: "Libreria magica", p: "150.000", ty: "Negozio", ic: "book", tag: "Acquistabile", img: "n04", f: "65123658", ds: "Tomi e grimori rari. Chi la possiede tira con un dado in più su Studiare quando cerca un’informazione." },
      { n: "Spada del mago", p: "65.000", ty: "Arma", ic: "sword", tag: "Arma", img: "n05", f: "65123658", ds: "Bilanciata, leggera, forgiata per incanalare la magia. Combattere con una spada al posto delle mani nude." },
      { n: "Bastone runico", p: "70.000", ty: "Arma", ic: "wand", tag: "Arma", img: "n06", f: "65123658", ds: "Intarsiato di rune antiche: amplifica gli incantesimi. Una volta per scena un incantesimo costa 1 stress in meno." },
      { n: "Armatura leggera", p: "55.000", ty: "Armatura", ic: "shield", tag: "Armatura", img: "n07", f: "65123658", ds: "Cuoio rinforzato e metallo leggero: protegge senza rallentare. Vale come armatura (si spunta per ridurre un danno)." },
      { n: "Mantello incantato", p: "40.000", ty: "Accessorio", ic: "sparkle", tag: "Accessorio", img: "n08", f: "65123658", ds: "Un mantello intriso di magia protettiva: resiste alla pioggia, al freddo e a qualche incantesimo di troppo." },
      { n: "Kit di pozioni", p: "25.000", ty: "Oggetto", ic: "cauldron", tag: "Oggetto", img: "n09", f: "65123658", ds: "Pozioni di cura, energia e resistenza. Tre usi: ognuno toglie 1 stress o ferma un’emorragia." },
      { n: "Borsa da viaggio", p: "30.000", ty: "Oggetto", ic: "route", tag: "Oggetto", img: "n10", f: "65123658", ds: "Capiente e resistente: con questa il carico pesante non ti rallenta." }
    ],
    rules: [
      "Ogni mago parte con 20.000 Jewel. Le missioni pagano: D 10.000-50.000, C 50.000-150.000, B 150.000-400.000, A 400.000-1.000.000, S oltre il milione. La squadra divide la ricompensa.",
      "Gli acquisti si fanno giocando nella sezione Negozi e mercato, oppure con un post in Emporio e Negozi tra una missione e l’altra.",
      "Il carico si sceglie all’inizio della missione: leggero (3 oggetti), normale (5) o pesante (6, ma ti muovi peggio). Gli oggetti si dichiarano quando servono."
    ]
  };

  /* il glossario (le parole si accendono nei post) */
  D.glossario = [
    ["Jewel", "la moneta del Regno di Fiore"],
    ["lacrima", "cristallo che conserva e trasmette la magia: luci, schermi, comunicazioni"],
    ["Exceed", "piccolo gatto alato e parlante, compagno di alcuni maghi"],
    ["Take Over", "magia che assume la forma o il potere di un essere"],
    ["Ri-equipaggiamento", "magia che richiama armi e armature da uno spazio magico"],
    ["Magia perduta", "magia antica, rara o proibita"],
    ["Consiglio Magico", "l’autorità che governa la magia del Regno, con sede a Era"],
    ["Cavalieri delle Rune", "le forze dell’ordine del Consiglio Magico"],
    ["gilda oscura", "gilda senza licenza, fuori legge"],
    ["rango S", "il grado più alto dei maghi di gilda"],
    ["Eternano", "le particelle di magia nell’aria che i maghi respirano"],
    ["Unison Raid", "incantesimo fuso di due maghi, rarissimo"]
  ];
})();
