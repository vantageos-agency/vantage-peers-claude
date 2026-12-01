---
name: mandates
description: >
  Read and handle mandates (a spending or authority grant given to an agent) in VantagePeers. Use this skill when the user asks what mandates exist, wants to give one, accept one, check a spend against one, or settle one ("my mandates", "can my agent spend this", "mes mandats", "clôturer le mandat"), in English or in French.
user-invocable: true
---

## English

A mandate is a bounded authority given to an agent, for example a budget it may spend. This skill lists mandates, and, only when asked and after a clear yes, creates, accepts, checks a spend against, or settles one.

Steps:

1. Call `list_mandates` to read the mandates you can see. Show each by its purpose, its holder (by name), its limit and its state.
2. To give a mandate, collect the purpose, the agent and the limit in plain words, read them back, wait for a yes, then call `create_mandate`.
3. To accept a mandate, name it, wait for a yes, then call `accept_mandate`.
4. To check whether a planned spend fits a mandate, call `validate_mandate_spending` and report its answer exactly: allowed or not, and the reason it gave.
5. To close a mandate, name it, wait for a yes, then call `settle_mandate`. Settling is final: say so before asking.

More: https://www.vantagepeers.com/docs/capabilities/mandates

Rules:

1. Report only what a tool returned. Never invent an item, a state or a date.
2. An empty list that the tool returned without error means there are no mandates: say so plainly.
3. A refusal is not an empty list. If a tool answers with REFUSED, RBAC_DENIED or Forbidden, say: "VantagePeers did not let you see these mandates. That does not mean there are none. Your organisation's VantagePeers administrator can grant you access." Never present a refusal as "nothing".
4. Do not show identifiers, internal names or technical fields unless the user asks for them. Speak of things by their title or name.
5. Never write, close or delete anything the user did not ask for, and never without a clear yes.
6. If the VantagePeers connector is not connected, say so and point the user to Claude's connector settings.

## Français

Un mandat est une autorité bornée confiée à un agent, par exemple un budget qu'il peut dépenser. Cette skill liste les mandats et, seulement sur demande et après un oui clair, en crée un, l'accepte, vérifie une dépense par rapport à lui ou le solde.

Étapes :

1. Appeler `list_mandates` pour lire les mandats que vous pouvez voir. Montrer chacun par son objet, son titulaire (par son nom), sa limite et son état.
2. Pour confier un mandat, recueillir l'objet, l'agent et la limite en mots simples, les relire, attendre un oui, puis appeler `create_mandate`.
3. Pour accepter un mandat, le nommer, attendre un oui, puis appeler `accept_mandate`.
4. Pour vérifier qu'une dépense prévue entre dans un mandat, appeler `validate_mandate_spending` et rapporter sa réponse exactement : autorisée ou non, avec la raison donnée.
5. Pour clôturer un mandat, le nommer, attendre un oui, puis appeler `settle_mandate`. La clôture est définitive : le dire avant de demander.

Pour en savoir plus : https://www.vantagepeers.com/docs/capabilities/mandates

Règles :

1. Ne rapporter que ce qu'un outil a renvoyé. Ne jamais inventer d'élément, d'état ni de date.
2. Une liste vide renvoyée sans erreur signifie que il n'y a aucun mandat : le dire simplement.
3. Un refus n'est pas une liste vide. Si un outil répond REFUSED, RBAC_DENIED ou Forbidden, dire : « VantagePeers ne vous a pas autorisé à voir ces mandats. Cela ne veut pas dire qu'il n'y en a aucun. L'administrateur VantagePeers de votre organisation peut vous en donner l'accès. » Ne jamais présenter un refus comme « rien ».
4. Ne pas afficher d'identifiants, de noms internes ni de champs techniques, sauf si l'utilisateur le demande. Désigner les choses par leur titre ou leur nom.
5. Ne jamais écrire, clôturer ou supprimer ce que l'utilisateur n'a pas demandé, et jamais sans un oui clair.
6. Si le connecteur VantagePeers n'est pas connecté, le dire et renvoyer l'utilisateur vers les réglages des connecteurs de Claude.
