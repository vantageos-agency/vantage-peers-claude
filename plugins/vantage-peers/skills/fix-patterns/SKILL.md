---
name: fix-patterns
description: >
  Search the team's fix patterns (known problems and the fixes that worked) in VantagePeers, and record a new one when asked. Use this skill when the user hit an error or a recurring problem and wants to know if it was solved before ("has this happened before", "how did we fix", "déjà vu ce bug", "comment on avait réglé"), in English or in French.
user-invocable: true
---

## English

A fix pattern records a symptom, the fixes that were tried, and which one worked. This skill looks for a match before anyone solves the same problem twice, and, only when asked, records a new pattern or a fix attempt.

Steps:

1. Call `search_fix_patterns` with the symptom described in the user's own words. Show the best matches by title, with the fix that was validated, if the tool returned one.
2. If the user wants to browse instead, call `list_fix_patterns`.
3. If nothing matches, say so, and offer to record the problem. Only after a yes, call `create_fix_pattern` with the symptom as the user described it.
4. If the user tried a fix, offer to record it with `add_fix_attempt`, saying whether it worked. Once it is confirmed to work, `validate_fix` marks it as the fix.
5. If the user names an issue that matches a pattern, offer `link_issue_to_pattern`. Every write waits for a yes.

More: https://www.vantagepeers.com/docs/capabilities/fix-patterns

Rules:

1. Report only what a tool returned. Never invent an item, a state or a date.
2. An empty list that the tool returned without error means no pattern matches: say so plainly.
3. A refusal is not an empty list. If a tool answers with REFUSED, RBAC_DENIED or Forbidden, say: "VantagePeers did not let you see these fix patterns. That does not mean there are none. Your organisation's VantagePeers administrator can grant you access." Never present a refusal as "nothing".
4. Do not show identifiers, internal names or technical fields unless the user asks for them. Speak of things by their title or name.
5. Never write, close or delete anything the user did not ask for, and never without a clear yes.
6. If the VantagePeers connector is not connected, say so and point the user to Claude's connector settings.

## Français

Un motif de correction consigne un symptôme, les correctifs essayés et celui qui a marché. Cette skill cherche une correspondance pour que personne ne résolve deux fois le même problème et, seulement sur demande, consigne un nouveau motif ou un essai de correctif.

Étapes :

1. Appeler `search_fix_patterns` avec le symptôme décrit dans les mots de l'utilisateur. Montrer les meilleures correspondances par titre, avec le correctif validé si l'outil en a renvoyé un.
2. Si l'utilisateur veut parcourir, appeler `list_fix_patterns`.
3. Si rien ne correspond, le dire et proposer de consigner le problème. Seulement après un oui, appeler `create_fix_pattern` avec le symptôme tel que décrit.
4. Si l'utilisateur a essayé un correctif, proposer de le consigner avec `add_fix_attempt` en disant s'il a marché. Une fois confirmé, `validate_fix` le marque comme correctif.
5. Si l'utilisateur désigne un incident qui correspond à un motif, proposer `link_issue_to_pattern`. Chaque écriture attend un oui.

Pour en savoir plus : https://www.vantagepeers.com/docs/capabilities/fix-patterns

Règles :

1. Ne rapporter que ce qu'un outil a renvoyé. Ne jamais inventer d'élément, d'état ni de date.
2. Une liste vide renvoyée sans erreur signifie que aucun motif ne correspond : le dire simplement.
3. Un refus n'est pas une liste vide. Si un outil répond REFUSED, RBAC_DENIED ou Forbidden, dire : « VantagePeers ne vous a pas autorisé à voir ces motifs. Cela ne veut pas dire qu'il n'y en a aucun. L'administrateur VantagePeers de votre organisation peut vous en donner l'accès. » Ne jamais présenter un refus comme « rien ».
4. Ne pas afficher d'identifiants, de noms internes ni de champs techniques, sauf si l'utilisateur le demande. Désigner les choses par leur titre ou leur nom.
5. Ne jamais écrire, clôturer ou supprimer ce que l'utilisateur n'a pas demandé, et jamais sans un oui clair.
6. Si le connecteur VantagePeers n'est pas connecté, le dire et renvoyer l'utilisateur vers les réglages des connecteurs de Claude.
