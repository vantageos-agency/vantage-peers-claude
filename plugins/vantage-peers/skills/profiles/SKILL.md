---
name: profiles
description: >
  Read an agent's profile, its diary and its briefing notes in VantagePeers, and update the profile when asked. Use this skill when the user asks who an agent is, what it did lately, or what it was briefed on ("my agent's profile", "what did my agent write", "le profil de mon agent", "son journal"), in English or in French.
user-invocable: true
---

## English

A profile says who an agent is and what it is for. Its diary is what it wrote down as it worked, and its briefing notes are the context it was handed. This skill reads them and, only when asked, updates the profile.

Steps:

1. Call `whoami`, then `list_peers`, to find the agent the user means by name. If several could match, show their names and ask which one. Never ask for an identifier.
2. Call `get_profile` for that agent and summarise it in two or three lines.
3. If the user asks what the agent did lately, call `list_diaries`, then `get_diary` for the entry they pick, and show the entry in plain words.
4. If the user asks what the agent was briefed on, call `list_briefing_notes` and show each note by its title.
5. Only if the user asks to change the profile or leave a note: read the wording back, wait for a yes, then call `update_profile`, `write_diary` or `create_briefing_note` as fits.

More: https://www.vantagepeers.com/docs/capabilities/profiles

Rules:

1. Report only what a tool returned. Never invent an item, a state or a date.
2. An empty list that the tool returned without error means there is nothing recorded: say so plainly.
3. A refusal is not an empty list. If a tool answers with REFUSED, RBAC_DENIED or Forbidden, say: "VantagePeers did not let you see these profile entries. That does not mean there are none. Your organisation's VantagePeers administrator can grant you access." Never present a refusal as "nothing".
4. Do not show identifiers, internal names or technical fields unless the user asks for them. Speak of things by their title or name.
5. Never write, close or delete anything the user did not ask for, and never without a clear yes.
6. If the VantagePeers connector is not connected, say so and point the user to Claude's connector settings.

## Français

Un profil dit qui est un agent et à quoi il sert. Son journal est ce qu'il a consigné en travaillant, et ses notes de briefing sont le contexte qu'on lui a remis. Cette skill les lit et, seulement sur demande, met à jour le profil.

Étapes :

1. Appeler `whoami`, puis `list_peers`, pour retrouver par son nom l'agent visé. Si plusieurs conviennent, montrer leurs noms et demander lequel. Ne jamais demander d'identifiant.
2. Appeler `get_profile` pour cet agent et le résumer en deux ou trois lignes.
3. Si l'utilisateur demande ce que l'agent a fait récemment, appeler `list_diaries`, puis `get_diary` pour l'entrée choisie, et la présenter en mots simples.
4. Si l'utilisateur demande sur quoi l'agent a été briefé, appeler `list_briefing_notes` et montrer chaque note par son titre.
5. Seulement si l'utilisateur demande de modifier le profil ou de laisser une note : relire la formulation, attendre un oui, puis appeler `update_profile`, `write_diary` ou `create_briefing_note` selon le cas.

Pour en savoir plus : https://www.vantagepeers.com/docs/capabilities/profiles

Règles :

1. Ne rapporter que ce qu'un outil a renvoyé. Ne jamais inventer d'élément, d'état ni de date.
2. Une liste vide renvoyée sans erreur signifie que rien n'est consigné : le dire simplement.
3. Un refus n'est pas une liste vide. Si un outil répond REFUSED, RBAC_DENIED ou Forbidden, dire : « VantagePeers ne vous a pas autorisé à voir ces éléments de profil. Cela ne veut pas dire qu'il n'y en a aucun. L'administrateur VantagePeers de votre organisation peut vous en donner l'accès. » Ne jamais présenter un refus comme « rien ».
4. Ne pas afficher d'identifiants, de noms internes ni de champs techniques, sauf si l'utilisateur le demande. Désigner les choses par leur titre ou leur nom.
5. Ne jamais écrire, clôturer ou supprimer ce que l'utilisateur n'a pas demandé, et jamais sans un oui clair.
6. Si le connecteur VantagePeers n'est pas connecté, le dire et renvoyer l'utilisateur vers les réglages des connecteurs de Claude.
