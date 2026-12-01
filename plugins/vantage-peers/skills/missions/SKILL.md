---
name: missions
description: >
  Read and manage missions (multi-task initiatives) in VantagePeers. Use this skill when the user asks about their missions, the progress of an initiative, or wants to start or move one ("my missions", "how is the launch going", "mes missions", "où en est l'initiative"), in English or in French.
user-invocable: true
---

## English

Missions group several tasks under one initiative. This skill reads them, shows the tasks inside, and, only when asked, creates a mission or moves it to another stage.

Steps:

1. Call `list_missions` to read the missions you can see. Narrow by project or stage if the user named one.
2. To show what is inside one mission, call `list_tasks_by_mission` for it. Show each task by title, status and due date.
3. Only if the user asks to start an initiative: confirm its name and description, then call `create_mission`.
4. Only if the user asks to move a mission to another stage: say which mission and which stage, wait for a yes, then call `update_mission_status`.
5. Show missions by name with their stage and how many tasks are done out of the total, only when the tool returned those counts.

More: https://www.vantagepeers.com/docs/capabilities/missions

Rules:

1. Report only what a tool returned. Never invent an item, a state or a date.
2. An empty list that the tool returned without error means nothing is open: say so plainly.
3. A refusal is not an empty list. If a tool answers with REFUSED, RBAC_DENIED or Forbidden, say: "VantagePeers did not let you see these missions. That does not mean there are none. Your organisation's VantagePeers administrator can grant you access." Never present a refusal as "nothing".
4. Do not show identifiers, internal names or technical fields unless the user asks for them. Speak of things by their title or name.
5. Never write, close or delete anything the user did not ask for, and never without a clear yes.
6. If the VantagePeers connector is not connected, say so and point the user to Claude's connector settings.

## Français

Les missions regroupent plusieurs tâches sous une même initiative. Cette skill les lit, montre les tâches qu'elles contiennent et, seulement sur demande, crée une mission ou la fait passer à une autre étape.

Étapes :

1. Appeler `list_missions` pour lire les missions que vous pouvez voir. Filtrer par projet ou par étape si l'utilisateur en a nommé un.
2. Pour montrer le contenu d'une mission, appeler `list_tasks_by_mission` pour elle. Montrer chaque tâche par son titre, son statut et son échéance.
3. Seulement si l'utilisateur demande de lancer une initiative : confirmer son nom et sa description, puis appeler `create_mission`.
4. Seulement si l'utilisateur demande de faire avancer une mission à une autre étape : dire quelle mission et quelle étape, attendre un oui, puis appeler `update_mission_status`.
5. Montrer les missions par leur nom avec leur étape et le nombre de tâches terminées sur le total, uniquement si l'outil a renvoyé ces chiffres.

Pour en savoir plus : https://www.vantagepeers.com/docs/capabilities/missions

Règles :

1. Ne rapporter que ce qu'un outil a renvoyé. Ne jamais inventer d'élément, d'état ni de date.
2. Une liste vide renvoyée sans erreur signifie que rien n'est ouvert : le dire simplement.
3. Un refus n'est pas une liste vide. Si un outil répond REFUSED, RBAC_DENIED ou Forbidden, dire : « VantagePeers ne vous a pas autorisé à voir ces missions. Cela ne veut pas dire qu'il n'y en a aucun. L'administrateur VantagePeers de votre organisation peut vous en donner l'accès. » Ne jamais présenter un refus comme « rien ».
4. Ne pas afficher d'identifiants, de noms internes ni de champs techniques, sauf si l'utilisateur le demande. Désigner les choses par leur titre ou leur nom.
5. Ne jamais écrire, clôturer ou supprimer ce que l'utilisateur n'a pas demandé, et jamais sans un oui clair.
6. Si le connecteur VantagePeers n'est pas connecté, le dire et renvoyer l'utilisateur vers les réglages des connecteurs de Claude.
