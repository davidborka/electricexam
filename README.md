# ElectricExam

Interaktív szerelőtábla-szimulátor a villanyszerelő komplex szakmai vizsga (1008)
gyakorlati feladataihoz.
Kábelt húzol a sorkapcsok közé, feszültséget adsz rá, és a tábla tényleg működik:
világít a lámpa, jár a lépcsőházi automata, meghúz a mágneskapcsoló, forog a motor,
zárlatnál kiold a megszakító.

Négy feladat van benne, az eredeti vizsgarajzok alapján:

| | Feladat | Miről szól |
|---|---|---|
| **A** | Épületvillamossági szerelés | Fi-relé, lépcsőházi automata három indítóhelyről, váltókapcsolás, dugalj |
| **B** | Épületvillamossági szerelés | Lépcsőházi automata két nyomógombról, keresztkapcsolás három helyről, dugalj |
| **C** | Motorindítás frekvenciaváltóval | Öntartás, két leállító és két indító nyomógomb, üzemjelzés |
| **D** | Irányváltós motorvezérlés | Két mágneskapcsoló, fáziscsere, kölcsönös reteszelés |
| **E** | Egyfázisú motorindítás | Mágneskapcsoló, öntartás, motorvédő, indító és leállító gomb, üzemjelzés |
| **F** | Háromfázisú mérőhely | Főbiztosító, közvetlen mérésű fogyasztásmérő, főkapcsoló, 4 pólusú Fi-relé, fázisonként egy áramkör |
| **G** | Egyfázisú mérőhely | Főbiztosító, egyfázisú fogyasztásmérő (1-3 / 4-6), főkismegszakító, Fi-relé, dugalj és lámpa |

## Használat

- **Szerelés** mód: húzd a kábelt az egyik sorkapocsról a másikra. Húzás közben
  a legközelebbi kapocs mágnesesen magához rántja a véget - zöld gyűrű és a
  kapocs neve jelzi, hova fog kötni. Elég a közelébe engedni. Aki inkább
  koppintana: kapocs, majd a másik kapocs - az is működik.
  Kábelre koppintva előjön a törlés (×) és a rendező fogantyú.
  Az alkatrészek szabadon húzhatók.
- **Üzem** mód: kapcsolók, nyomógombok, megszakítók működtethetők.
  A nyomógombot nyomva kell tartani.
- **Feszültség be**: a betáplálás alá kerül. Innentől él a szimuláció.
- **Ellenőrzés**: elektromosan hasonlítja a bekötésedet a referenciamegoldáshoz -
  nem kábelenként, hanem csomópontonként, tehát a más útvonalon vezetett, de
  helyes bekötés is jó. A bekötés sorrendje nem számít, és a sorkapocs sínen
  mindegy, melyik csavart használod: a sín minden kapcsa egy csomópont.
- **Megoldás**: bekötögeti a referenciamegoldást, üzem módba vált, feszültséget
  ad és behúzza a motorvédőt - így azonnal ki lehet próbálni. **Újra**: üres tábla.
- **Rajz**: az eredeti vizsgarajz.

Billentyűk: `P` feszültség, `Delete` a kijelölt kábel, `3` lapos/3D nézet,
`Esc` kilép mindenből. Egérrel: görgő = nagyítás, `Shift`+húzás = 3D forgatás.
Telefonon: csippentés a nagyításhoz, egy ujj a mozgatáshoz.

## Mit tud a szimuláció

- Csomóponti (union-find) hálózatszámítás, sínekkel: L1/L2/L3, N, PE.
- Fogyasztók nem kötik össze a saját kapcsaikat, ezért a fázis-nulla összekötés
  valódi **zárlat**, a fázis-PE pedig **testzárlat**.
- **Szelektív kioldás**: az a védelem old ki, amelyik bontása megszünteti a
  zárlatot és közben a legtöbb áramkört feszültség alatt hagyja. A Fi-relé
  testzárlatra old.
- A mágneskapcsoló meghúzott állapota tárolt állapot, ezért az **öntartás**
  és a **kölcsönös reteszelés** úgy viselkedik, mint a valóságban.
- A motor forgásiránya a rá jutó **fázissorrendből** jön - a K-2 fáziscseréje
  tényleg visszafelé forgatja.
- A lépcsőházi automata valós időben jár le (7 s). Ha a 3-as kapcson tartósan
  feszültség van, folyamatosan újraindul - a készülék ezt ∞ jellel jelzi.
- A fogyasztásmérő fázis- és nulla-LED-jei valósak: abból látszik, jól van-e
  bekötve. A kWh-számláló nullán áll, mert a szimuláció energiát nem mér.

## Fejlesztés

Nincs build, nincs függőség. Nyisd meg az `index.html`-t, vagy adj ki egy
statikus szervert:

```
python -m http.server 8899
```

Önteszt: `tests/index.html` - bekötögeti mind a négy referenciamegoldást,
feszültséget ad rá és végigjátssza a működést (58 ellenőrzés).
Ha a motoron vagy a feladatokon módosítasz, ezt futtasd le.

```
js/engine.js   hálózatszámítás, hibafelismerés, bekötés-ellenőrzés
js/parts.js    alkatrész-könyvtár (méret, sorkapcsok, belső kötések, rajz)
js/tasks.js    a négy feladat táblája és referenciamegoldása
js/app.js      rajzolás, kábelezés, pan/zoom, 3D döntés, kezelőfelület
```

Új alkatrész: vegyél fel egy típust a `js/parts.js`-be (`terms`, `links`,
`loads`, `draw`), és tedd bele az `EE.PALETTE` listába a `js/tasks.js`-ben.

## Közzététel GitHub Pages-en

A repó gyökere maga az oldal, nincs build lépés:

1. Settings → Pages → Source: **Deploy from a branch**, branch: `main`, mappa: `/ (root)`.
2. Kész, pár perc múlva él.

A `.nojekyll` fájl azért kell, hogy a Pages ne próbálja Jekyllel feldolgozni.

## A rajzokról

A `reference/` mappában az eredeti vizsgafeladat-rajzok vannak (MESTO CSOPORT Kft.,
2021. 11. 22.). Ha nem akarod nyilvánosan közzétenni őket, töröld a mappát -
az alkalmazás enélkül is működik, csak a "Rajz" gomb nem talál képet.
