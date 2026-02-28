# Desafio Projedata

Sistema fullstack de gerenciamento de produtos, matérias-primas e otimização de produção.

## Bibliotecas

**Backend:** Java 21, Spring Boot 3.4.3, Spring Data JPA, Spring Validation, PostgreSQL, Flyway, SpringDoc OpenAPI 2.8.5, JUnit 5, Mockito

**Frontend:** Vue 3.5, Vue Router 4.6, Vue I18n 11.2, Axios, Tailwind CSS 4.2, TypeScript 5.9, Vite 7.3, Vitest

## Abordagens Aplicadas

- **Arquitetura em camadas** — Controller, Service, Repository, DTO, Entity
- **DTOs** para serialização segura (evita recursão JPA)
- **Migrations** com Flyway para versionamento do banco
- **Validação** com Bean Validation (`@NotBlank`, `@Positive`, `@NotEmpty`)
- **Tratamento global de exceções** (`GlobalExceptionHandler`)
- **Algoritmo greedy** de otimização de produção (prioriza por maior preço unitário)
- **Internacionalização (i18n)** com Vue I18n — suporte a `pt-BR` e `en`
- **Proxy reverso** no Vite para desenvolvimento integrado front/back
- **Testes unitários** no back (JUnit + Mockito) e no front (Vitest + Vue Test Utils)

## Inicialização

**Pré-requisitos:** Java 21+, PostgreSQL, Node.js 18+, pnpm

```sql
CREATE DATABASE desafio;
```

```bash
# Backend (porta 8080)
cd desafio_back
./mvnw spring-boot:run

# Frontend (porta 5173)
cd desafio_front
pnpm install
pnpm dev
```

Configuração do banco em `desafio_back/src/main/resources/application.yaml`. Swagger em `http://localhost:8080/swagger-ui.html`.

## Testes

```bash
# Backend
cd desafio_back && ./mvnw test

# Frontend
cd desafio_front && pnpm test:run
```
# desafio-projedata
