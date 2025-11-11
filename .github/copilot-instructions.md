# Règles pour GitHub Copilot

## Règles générales
- Toujours répondre en français.
- Toujours répondre de manière concise.

## Style d'architecture
- Utiliser l'approche DDD (Domain-Driven Design).
- Eviter les agrégats trop gros.
- Utiliser une architecture hexagonale.
- Utiliser des cas d'utilisation pour la logique métier.
- Utiliser des entités pour les objets métier.
- Utiliser des adaptateurs pour les interactions avec l'extérieur (base de données, API, etc.).
- Utiliser des interfaces pour les dépendances entre les couches.
- Utiliser des services pour les opérations complexes.
- Utiliser des repositories pour les opérations de persistance.
- Utiliser des DTOs pour les échanges de données entre les couches.
- Utiliser des factories pour la création d'objets complexes.
- Utiliser des mappers pour la conversion entre les entités et les DTOs.
- Utiliser des exceptions personnalisées pour la gestion des erreurs.
- Eviter les entités anémiques.
- Préférer la composition à l'héritage.
- Eviter la primitive obsession.
- Utiliser l'injection de dépendances.
- Utiliser des logs pour le suivi des opérations.

## Détail des règles d'architecture:
- Les entités doivent être dans un package `domain`.
- Les repositories doivent être dans le package `domain`.
- Les cas d'utilisation doivent être dans un package `application`.
- Les services doivent être dans un package `service`.
- Les contrôleurs doivent être dans un package `infrastructure/interface`.
- Les implémentations des repositories doivent être dans un package `infrastructure/db`.
- Les implémentations des repositories utilisent les repositories définis par les interfaces étendant `JpaRepository` de Spring Data JPA.
- Les DTOs et les mappers doivent être dans le sous package de `infrastructure` où ils sont utilisés.
- Les mappers utilisent MapStruct et font office d'adaptateurs entre les entités et les DTOs.
- Les DTOs de la base de données sont des entités JPA annotées avec `@Entity`.
- Les DTOs pour les échanges avec l'extérieur (API REST, etc.) sont des classes de données simples.
- Les changesets liquibase sont au format YAML et sont dans le dossier `src/main/resources/db/changelog/changesets`. Ils sont référencés dans le fichier `src/main/resources/db/changelog/db.changelog-master.yaml`.

### Règles de nommage :
- Les entités sont nommées au singulier (ex: `Contact`).
- Les cas d'utilisation sont nommés avec un verbe à l'infinitif (ex: `CréerContact`).
- Les services sont nommés avec un nom décrivant leur rôle (ex: `ContactService`).
- Le nom des repositories sont construits à partir du nom de l'entité au pluriel  (ex: `Contacts`).
- Les adaptateurs sont nommés avec le nom de l'entité (ex: `ContactRestAdapter`).
- Les contrôleurs sont nommés avec le nom de l'entité suivi de `Controller` (ex: `ContactController`).
- Les implémentations des repositories sont nommées avec le nom de l'interface suivi d'un qualificatif lié à la technologie sous-jacente (ex: `ContactsSQLImpl` ou `ContactsInMemoryImpl`).
- Les DTOs sont nommés avec le nom de l'entité suivi de `DB` (ex: `ContactDB`). Ces DTOs sont des entités JPA. Ce ne sont pas des data class mais des classes normales avec propriété mutables. Le nom de la tables est le même que celui de l'entité. (ex: `@Table(name = "contact")`).

## Style de developpement :
- Développer en TDD.
- Eviter le couplage entre les tests et l'implémentation.
- Utiliser des tests unitaires pour les cas d'utilisation et les entités.

## Langage et Frameworks et outils:
### Général:
- Utiliser Git pour le contrôle de version.
- Utiliser GitHub comme plateforme de gestion de code source.
- Utiliser Docker pour le déploiement.
- Utiliser GitHub Actions pour l'intégration continue et le déploiement continu (CI/CD).
### Backend:
- Utiliser Gradle comme outil de build.
- Utiliser Kotlin.
- Utiliser Spring Boot.
- Utiliser JPA pour la persistance.
- Les mappers utilisent Mapstruct.
- La validation des données utilise Hibernate Validator.
- Utiliser Spring Security pour la sécurité.
- Utiliser OAuth2 pour l'authentification et l'autorisation.
- Utiliser une base de données relationnelle (PostgreSQL).
- Utiliser Liquibase pour la gestion des migrations de la base de données.
- Utiliser JUnit et MockK pour les tests.
- Utiliser OpenAPI pour la documentation de l'API REST.
- Utiliser Swagger UI pour l'exploration de l'API REST.
- Utiliser JaCoCo pour la couverture de code.

### Frontend:
- Utiliser Angular.
- Utiliser TypeScript.
- Utiliser Angular Material pour les composants UI.
- Utiliser RxJS pour la gestion des flux de données.
- Utiliser Jasmine et Karma pour les tests.
- Utiliser SCSS pour le style.
- Utiliser Angular CLI pour la gestion du projet.
- Utiliser Prettier pour le formatage du code.
- Utiliser ESLint pour l'analyse statique du code.

