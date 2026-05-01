# API de Enrutamiento - Segunda Entrega

## Estructura del proyecto

- data/users.JSON
- data/items.JSON
- data/sales.JSON
- routes/user.routes.js
- routes/items.routes.js
- routes/sales.routes.js
- utils/user.js
- index.js

## Como ejecutar

1. Instalar dependencias

npm install

2. Levantar servidor

npm run dev

Servidor: usa PORT definido en .env. Si no existe, usa 3001.

## Rutas utilizadas

### Usuarios

- GET /user
Consulta todos los usuarios.

- GET /user/:id
Consulta un usuario por id.

- POST /user/create
Crea un usuario nuevo.

Body ejemplo:
{
  "name": "Carlos",
  "lastname": "Perez",
  "username": "carlosp",
  "pass": "123456"
}

- POST /user/login
Valida credenciales enviadas por body (datos sensibles).

Body ejemplo:
{
  "username": "johndoe",
  "pass": "password1"
}

- PUT /user/:id
Actualiza password del usuario.

Body ejemplo:
{
  "pass": "nuevoPassSegura"
}

- DELETE /user/:id
Elimina usuario solo si no tiene ventas asociadas. Si tiene ventas, devuelve 409.

### Items

- GET /item
Consulta todos los items de electronica.

- GET /item/:id
Consulta un item por id.

- POST /item/create
Crea un item de electronica.

Body ejemplo:
{
  "name": "Mouse Logitech MX Master 3",
  "desc": "Mouse inalambrico ergonomico",
  "purchase_price": 75,
  "selling_price": 130,
  "category": "Perifericos"
}

### Ventas

- GET /sale
Consulta todas las ventas.

- GET /sale/:id
Consulta una venta por id_sale.

- POST /sale/create
Crea una venta verificando integridad: seller debe existir en users e id_item en items.

Body ejemplo:
{
  "id_item": 2,
  "seller": 101,
  "date": "2026-05-01"
}

## Nota de integridad

Para mantener consistencia, no se permite eliminar un usuario que tenga ventas relacionadas.
Esto evita referencias rotas en sales.JSON.
