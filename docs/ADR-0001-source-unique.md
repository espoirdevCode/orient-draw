# ADR-0001 — Source unique et frontière d’exécution

- **Statut :** accepté pour la construction de la bibliothèque autonome
- **Date :** 19-12-2026
- **Contexte :** les documents historiques désignent `ORIENT-SKILL-MODULE/dessins/` comme source unique, alors que le README de ce dépôt désigne désormais `orient-draw`. Maintenir les deux formulations sans arbitrage créerait deux sources concurrentes.
- **Décision :** le dépôt `espoirdevCode/orient-draw` est l’unique source de vérité des définitions, archétypes, gabarits, personnages, outils et manifestes de dessins. Les kits ORIENT SKILL sont des consommateurs. Toute copie distribuée dans un kit est générée par synchronisation depuis ce dépôt ; elle n’est jamais modifiée à la main ni réimportée comme source.
- **Conséquences :**
  1. Les références historiques à `ORIENT-SKILL-MODULE/dessins/` décrivent désormais un emplacement consommateur/déployé, pas la source canonique.
  2. Aucun kit TR01/TR07 ni moteur de production n’est modifié pendant la construction autonome.
  3. La synchronisation vers les kits sera une étape explicite, déterministe et contrôlée ; elle ne sera pas lancée sur les kits avant validation de la bibliothèque.
  4. Les fichiers générés (manifeste, catalogue, fiche de pioche) sont produits par les outils du dépôt.
- **Frontière d’exécution :** les modules du registre et des définitions restent en JavaScript ESM, sans dépendance aux API Node dans le code consommable par navigateur. Les outils de génération/validation utilisent Node.js. Le rendu Rough.js/GSAP est injecté ou adapté par une couche dédiée ; le registre ne doit pas importer implicitement un moteur de cours.
- **Compatibilité :** les opérateurs historiques restent hors de portée de ce dépôt à cette phase. Leur compatibilité sera vérifiée via des fixtures/contrats de consommation sans modifier les moteurs historiques.
- **Options écartées :**
  - garder `ORIENT-SKILL-MODULE/dessins/` comme source : contredit le dépôt autonome choisi et couple la bibliothèque à un kit ;
  - maintenir deux sources synchronisées dans les deux sens : risque de divergence et conflits ;
  - modifier immédiatement les moteurs TR01/TR07 : hors périmètre et risque de régression.
- **Critères de réexamen :** uniquement si l’architecture de livraison des kits change ; toute modification doit préserver une source canonique unique.
