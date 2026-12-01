---
name: recurring-tasks
description: >
  List, create, pause, resume and delete recurring tasks (tasks that repeat on a schedule) in VantagePeers. Use this skill when the user asks about repeating work ("what runs every week", "make this a daily task", "pause the weekly report", "tâches récurrentes", "mets en pause"), in English or in French.
user-invocable: true
---

## English

A recurring task is a template that creates a fresh task on a schedule. This skill shows the templates and, only when asked and after a clear yes, creates, pauses, resumes or deletes one.

Steps:

1. Call `list_recurring_tasks` to read the templates you can see. Show each by title, how often it repeats, and whether it is running or paused.
2. To create one, collect the title, the brief and the schedule in plain words, read them back, wait for a yes, then call `create_recurring_task`.
3. To pause or resume one, name it, then call `pause_recurring_task` or `resume_recurring_task`.
4. To delete one, name it, warn that no further tasks will be created from it, wait for a yes, then call `delete_recurring_task`.
5. After any change, call `list_recurring_tasks` again and report what it now shows.

More: https://www.vantagepeers.com/docs/capabilities/recurring-tasks

Rules:

1. Report only what a tool returned. Never invent an item, a state or a date.
2. An empty list that the tool returned without error means no recurring task exists: say so plainly.
3. A refusal is not an empty list. If a tool answers with REFUSED, RBAC_DENIED or Forbidden, say: "VantagePeers did not let you see these recurring tasks. That does not mean there are none. Your organisation's VantagePeers administrator can grant you access." Never present a refusal as "nothing".
4. Do not show identifiers, internal names or technical fields unless the user asks for them. Speak of things by their title or name.
5. Never write, close or delete anything the user did not ask for, and never without a clear yes.
6. If the VantagePeers connector is not connected, say so and point the user to Claude's connector settings.

## Français

Une tâche récurrente est un modèle qui crée une nouvelle tâche selon un calendrier. Cette skill montre les modèles et, seulement sur demande et après un oui clair, en crée un, le met en pause, le reprend ou le supprime.

Étapes :

1. Appeler `list_recurring_tasks` pour lire les modèles que vous pouvez voir. Montrer chacun par son titre, sa fréquence, et s'il tourne ou s'il est en pause.
2. Pour en créer un, recueillir le titre, la consigne et le calendrier en mots simples, les relire, attendre un oui, puis appeler `create_recurring_task`.
3. Pour mettre en pause ou reprendre un modèle, le nommer, puis appeler `pause_recurring_task` ou `resume_recurring_task`.
4. Pour en supprimer un, le nommer, prévenir qu'aucune nouvelle tâche n'en sortira plus, attendre un oui, puis appeler `delete_recurring_task`.
5. Après toute modification, rappeler `list_recurring_tasks` et rapporter ce qu'il montre.

Pour en savoir plus : https://www.vantagepeers.com/docs/capabilities/recurring-tasks

Règles :

1. Ne rapporter que ce qu'un outil a renvoyé. Ne jamais inventer d'élément, d'état ni de date.
2. Une liste vide renvoyée sans erreur signifie que aucune tâche récurrente n'existe : le dire simplement.
3. Un refus n'est pas une liste vide. Si un outil répond REFUSED, RBAC_DENIED ou Forbidden, dire : « VantagePeers ne vous a pas autorisé à voir ces tâches récurrentes. Cela ne veut pas dire qu'il n'y en a aucun. L'administrateur VantagePeers de votre organisation peut vous en donner l'accès. » Ne jamais présenter un refus comme « rien ».
4. Ne pas afficher d'identifiants, de noms internes ni de champs techniques, sauf si l'utilisateur le demande. Désigner les choses par leur titre ou leur nom.
5. Ne jamais écrire, clôturer ou supprimer ce que l'utilisateur n'a pas demandé, et jamais sans un oui clair.
6. Si le connecteur VantagePeers n'est pas connecté, le dire et renvoyer l'utilisateur vers les réglages des connecteurs de Claude.
