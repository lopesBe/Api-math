# API REST - Sistema de Problemas Matemáticos

## 1) Instalação

```bash
npm install
```

## 2) Banco de dados (SQLite + Prisma)

```bash
npm run prisma:generate
npm run prisma:migrate
```

## 3) Rodar aplicação

```bash
npm run dev
```

A API ficará em `http://localhost:3000`.

Frontend simples em `http://localhost:3000`.

## 4) Rotas REST

### Usuários

- `POST /usuarios`
- `GET /usuarios`
- `PUT /usuarios/:id`
- `DELETE /usuarios/:id`

### Problemas

- `POST /problemas` (calcula resultado automaticamente)
- `GET /problemas`
- `GET /problemas/:id`
- `PUT /problemas/:id`
- `DELETE /problemas/:id`

## 5) Exemplos para Postman

### Criar usuário

`POST /usuarios`

```json
{
  "nome": "Ana",
  "email": "ana@email.com"
}
```

### Criar problema (equação 2º grau)

`POST /problemas`

```json
{
  "titulo": "Bhaskara exemplo",
  "tipo": "equacao",
  "expressao": "1,-3,2",
  "usuarioId": 1
}
```

### Criar problema (derivada)

`POST /problemas`

```json
{
  "titulo": "Derivar termo",
  "tipo": "derivada",
  "expressao": "3x^2",
  "usuarioId": 1
}
```

### Criar problema (regra de três)

`POST /problemas`

```json
{
  "titulo": "Regra de três simples",
  "tipo": "regra_de_tres",
  "expressao": "2,10,5",
  "usuarioId": 1
}
```

## 6) Formatos aceitos por tipo

- `equacao`: `"a,b,c"` para `ax^2 + bx + c = 0`
- `derivada`: termo único, ex.: `"3x^2"`, `"x^3"`, `"-2x"`
- `regra_de_tres`: `"a,b,c"` para cálculo `x = (b*c)/a`
- `integral`: retorna `"Não implementado automaticamente"`
