# Release Day — aplikacja startowa modułu 6

Aplikacja Node.js kursu Docker 2026: strona z powitaniem i licznikiem odwiedzin.

- **Port:** 3000.
- **Trasy:** `/` — powitanie i liczba odwiedzin; `/crash` — kończy proces z kodem 1 (do eksperymentów z polityką restartu).
- **Dane:** licznik jest przechowywany w `/data/counter.txt` — podłącz do `/data` nazwany wolumin, inaczej licznik zniknie razem z kontenerem.
- **Budowanie obrazu:** `.github/workflows/build.yml` — uruchamiany tagiem git `v*`, buduje obraz dla `linux/amd64` i `linux/arm64`. Przed pierwszym tagiem git wpisz do parametru wejściowego `images` swoją przestrzeń nazw Docker Hub i utwórz sekrety `DOCKERHUB_USERNAME` i `DOCKERHUB_TOKEN` w ustawieniach swojego repozytorium.

Uruchamianie bez Docker Hub:

```bash
docker build -t app:dev .
docker run -d -p 8080:3000 -v data:/data --name app app:dev
```
