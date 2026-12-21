# Jucu Retreat

Proiect static pentru GitHub Pages. Ramura `jucu-immersive` conține fișierele finale în rădăcină. Nu necesită compilare, instalare de pachete sau chei API.

## Previzualizare

Rulează `python3 -m http.server 8080` din rădăcina proiectului și deschide [previzualizarea locală](http://127.0.0.1:8080/). Modulele JavaScript și resursele audio au nevoie de un server HTTP.

- **Walk in 3D** pornește turul liber, cu WASD, Shift și glisare pentru privire. Pe telefon folosește joystickul pentru mers și glisează pe scenă pentru orientare. **Follow path** activează plimbarea ghidată.
- **Inside cabin** deschide vizualizările interioare. Alege cabana deasupra titlului. P1 și P4 au tăblie turcoaz, P2 și P5 au tapițerie măslinie, P3 și P6 au accente teracotă.
- Poți urca scările și coborî în fiecare cabană. În tur, selectorul de încăperi te duce direct la una dintre cele nouă poziții.
- **Sound off** activează ambianța și pașii. **Images** revine la galerie. **Site overview** include vederea de sus și exportul GLB. Exportul acoperă modelul și materialele compatibile, fără sunet, controale sau efectele de ecran.
- Legăturile existente includ `#walk`, `#aerial`, `#parking`, `#cabin1` până la `#cabin6`, `#upper` și `#loft1` până la `#loft6`. Noua galerie acceptă și `#cars`, `#loft`, `#bed-2` sau `#living-3`.

## Editare și publicare

Modificările se fac direct în fișiere. Textele și metadatele sunt în `index.html`. În `scenes.js` poți modifica titlurile, descrierile alternative, punctul de interes și legăturile din fiecare vizualizare. Coordonatele punctelor sunt procente din lățimea și înălțimea imaginii. Înlocuiește imaginile din `assets` împreună cu miniaturile lor `-sm.webp`.

Stilurile responsive se află în `lake.css`, navigarea și ambianța în `lake.js`. Dimensiunile, mobilierul, materialele, coliziunile și camerele sunt în `scene/tour.js`. `scene/three.js` este biblioteca grafică. [Sursele materialelor](MATERIALS.md) includ creditele audio și licențele.

Galeria conține vizualizări de concept. Turul este randat separat, în timp real, cu WebGL 2. Lumina, poziția obiectelor și detaliile pot diferi între galerie și tur.

Pentru lansare, compară ramura cu ultima versiune din `main`, integrează schimbările și verifică publicarea GitHub Pages din rădăcina proiectului. Adresa canonică și imaginea pentru distribuire sunt configurate pentru [Jucu Retreat](https://norbertdemeny13.github.io/jucu-retreat/).

