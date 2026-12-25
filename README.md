# AFTERLIFE — mises à jour du jeu web

Ce dépôt est public : il contient les mises à jour **signées** du jeu : l'application refuse tout fichier modifié. Aucune clé privée ni donnée personnelle ici.

- `incoming/bundle-N.enc` + `.key` : bundle chiffré déposé par le développeur → le workflow `sign-bundle` l'ouvre, le signe avec `tools/sign.mjs` (Node seul, aucun outil téléchargé) puis le publie. Jamais de bundle en clair ni d'APK ici.
- `bundle-N.zip` + `version.json` : version publiée, lue par l'application.
- La clé privée de signature est dans le secret GitHub `UPDATE_SIGNING_KEY` (jamais dans le dépôt). L'APK ne contient que la clé publique.
