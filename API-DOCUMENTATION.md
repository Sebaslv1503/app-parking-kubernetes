# 📚 Documentación Completa de APIs - Sistema de Parking

## 🌐 URLs Base

### Vía Ingress (parking.local)
- **ms-cliente**: `http://parking.local/clientes`
- **zone-core**: `http://parking.local/zone`
- **notification-service**: `http://parking.local/notificaciones`
- **ticket-graphql**: `http://parking.local/graphql`

### Vía Port-Forward (localhost)
```powershell
kubectl port-forward -n parking-ns svc/ms-cliente-service 8081:8081
kubectl port-forward -n parking-ns svc/zone-core-service 8080:8080
kubectl port-forward -n parking-ns svc/notification-service 3001:3001
kubectl port-forward -n parking-ns svc/ticket-graphql-service 4000:4000
```

- **ms-cliente**: `http://localhost:8081`
- **zone-core**: `http://localhost:8080`
- **notification-service**: `http://localhost:3001`
- **ticket-graphql**: `http://localhost:4000/graphql`

---

## 🧑 MS-CLIENTES (Puerto 8081)

### 👤 PERSONAS NATURALES

#### 1. Crear Persona Natural
```http
POST /api/personas/natural
Content-Type: application/json
```
**Body:**
```json
{
  "identificacion": "1234567890",
  "nombre": "Juan Carlos",
  "apellido": "Pérez García",
  "email": "juan.perez@email.com",
  "telefono": "0987654321",
  "direccion": "Av. Amazonas N24-03",
  "genero": "Masculino",
  "fechaNacimiento": "1990-05-15"
}
```

**Respuesta 200 OK:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "identificacion": "1234567890",
  "nombre": "Juan Carlos",
  "apellido": "Pérez García",
  "email": "juan.perez@email.com",
  "telefono": "0987654321",
  "direccion": "Av. Amazonas N24-03",
  "genero": "Masculino",
  "fechaNacimiento": "1990-05-15",
  "tipoPersona": "NATURAL",
  "activo": true
}
```

#### 2. Actualizar Persona Natural
```http
PUT /api/personas/natural/{id}
Content-Type: application/json
```
**Body:** (mismo formato que crear)

#### 3. Listar Todas las Personas
```http
GET /api/personas
```

#### 4. Listar Personas Naturales Activas
```http
GET /api/personas/naturales
```

#### 5. Buscar por Identificación
```http
GET /api/personas/identificacion/{identificacion}
```
**Ejemplo:**
```http
GET /api/personas/identificacion/1234567890
```

#### 6. Eliminar Persona
```http
DELETE /api/personas/{id}
```

---

### 🏢 PERSONAS JURÍDICAS

#### 1. Crear Persona Jurídica
```http
POST /api/personas/juridica
Content-Type: application/json
```
**Body:**
```json
{
  "identificacion": "1790123456001",
  "nombre": "TechCorp S.A.",
  "email": "contacto@techcorp.com",
  "telefono": "022345678",
  "direccion": "Av. República del Salvador N35-77",
  "razonSocial": "TechCorp Sociedad Anónima",
  "representanteLegal": "María Rodríguez",
  "actividadEconomica": "Desarrollo de Software"
}
```

#### 2. Actualizar Persona Jurídica
```http
PUT /api/personas/juridica/{id}
Content-Type: application/json
```

---

### 🚗 AUTOMÓVILES

#### 1. Crear Automóvil
```http
POST /api/vehiculos/automovil
Content-Type: application/json
```
**Body:**
```json
{
  "placa": "ABC-1234",
  "marca": "Toyota",
  "modelo": "Corolla",
  "color": "Gris",
  "anioFabricacion": 2022,
  "idPersona": "550e8400-e29b-41d4-a716-446655440000",
  "tipoAutomovil": "Sedan",
  "marcaAutomovil": "Toyota",
  "cilindraje": 1.8,
  "tipoCombustible": "Gasolina",
  "numeroPuertas": 4,
  "tipoTransmision": "Automática"
}
```

**Valores permitidos:**
- **tipoAutomovil**: SUV, Crossover, Sedan, Convertible, Minivan, Deportivo, Familiar, Limousine
- **marcaAutomovil**: Kia, Chevrolet, Toyota

#### 2. Actualizar Automóvil
```http
PUT /api/vehiculos/automovil/{id}
Content-Type: application/json
```

---

### 🏍️ MOTOS

#### 1. Crear Moto
```http
POST /api/vehiculos/moto
Content-Type: application/json
```
**Body:**
```json
{
  "placa": "XYZ-123",
  "marca": "YAMAHA",
  "modelo": "MT-07",
  "color": "Azul",
  "anioFabricacion": 2023,
  "idPersona": "550e8400-e29b-41d4-a716-446655440000",
  "cilindraje": 689,
  "tipoMoto": "SPORT",
  "tieneCasco": true,
  "marcaMoto": "YAMAHA",
  "tipoFrenos": "Disco",
  "tieneParrilla": true
}
```

**Valores permitidos:**
- **tipoMoto**: SPORT, CRUISER, TOURING, SCOOTER, DOBLE_PROPOSITO
- **marcaMoto**: YAMAHA, HONDA, SUZUKI, KAWASAKI

#### 2. Actualizar Moto
```http
PUT /api/vehiculos/moto/{id}
Content-Type: application/json
```

---

### 🚙 VEHÍCULOS - ENDPOINTS GENERALES

#### 1. Listar Todos los Vehículos
```http
GET /api/vehiculos
```

#### 2. Buscar por Placa
```http
GET /api/vehiculos/placa/{placa}
```
**Ejemplo:**
```http
GET /api/vehiculos/placa/ABC-1234
```

#### 3. Validar Vehículo pertenece a Persona
```http
GET /api/vehiculos/{vehiculoId}/belongs-to/{personaId}
```
**Ejemplo:**
```http
GET /api/vehiculos/550e8400-e29b-41d4-a716-446655440000/belongs-to/660f8500-e29b-41d4-a716-446655440001
```
**Respuesta:**
```json
true
```

#### 4. Eliminar Vehículo
```http
DELETE /api/vehiculos/{id}
```

---

## 🅿️ ZONE-CORE (Puerto 8080)

### 🏢 ZONAS DE ESTACIONAMIENTO

#### 1. Crear Zona
```http
POST /api/zones/
Content-Type: application/json
```
**Body:**
```json
{
  "name": "Zona VIP Principal",
  "description": "Zona preferencial con servicios premium",
  "capacity": 50,
  "type": "VIP",
  "isActive": true
}
```

**Valores de type:**
- `VIP` - Zona VIP
- `INTERNAL` - Zona interna
- `EXTERNAL` - Zona externa

#### 2. Actualizar Zona
```http
PUT /api/zones/{id}
Content-Type: application/json
```

#### 3. Listar Todas las Zonas
```http
GET /api/zones/
```

#### 4. Obtener Zona por ID
```http
GET /api/zones/{id}
```

#### 5. Eliminar Zona
```http
DELETE /api/zones/{id}
```

---

### 🅿️ ESPACIOS DE ESTACIONAMIENTO

#### 1. Crear Espacio
```http
POST /api/spaces/
Content-Type: application/json
```
**Body:**
```json
{
  "name": "Espacio A-01",
  "code": "A-01",
  "status": "AVAILABLE",
  "description": "Primer espacio zona A",
  "priority": 1,
  "idZone": "770e8400-e29b-41d4-a716-446655440000"
}
```

**Valores de status:**
- `AVAILABLE` - Disponible
- `OCCUPIED` - Ocupado
- `MAINTENANCE` - En mantenimiento
- `RESERVED` - Reservado

#### 2. Actualizar Espacio
```http
PUT /api/spaces/{id}
Content-Type: application/json
```

#### 3. Listar Todos los Espacios
```http
GET /api/spaces/
```

#### 4. Obtener Espacio por ID y Zona
```http
GET /api/spaces/{id}/zone/{zoneId}
```

#### 5. Obtener Espacios Disponibles
```http
GET /api/spaces/available
```

#### 6. Obtener Espacios Disponibles por Zona
```http
GET /api/spaces/availableByZone/{zoneName}
```
**Ejemplo:**
```http
GET /api/spaces/availableByZone/Zona%20VIP%20Principal
```

#### 7. Actualizar Estado de Espacio
```http
PUT /api/spaces/{spaceId}/status?status=OCCUPIED
```
**Query Params:**
- `status`: AVAILABLE | OCCUPIED | MAINTENANCE | RESERVED

**Ejemplo:**
```http
PUT /api/spaces/880e8400-e29b-41d4-a716-446655440000/status?status=OCCUPIED
```

#### 8. Eliminar Espacio
```http
DELETE /api/spaces/{id}
```

---

## 🔔 NOTIFICATION-SERVICE (Puerto 3001)

### 📬 NOTIFICACIONES

#### 1. Listar Todas las Notificaciones
```http
GET /notifications
```

**Respuesta:**
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "entityType": "ZONE",
    "entityId": "770e8400-e29b-41d4-a716-446655440000",
    "action": "CREATED",
    "message": "Zona 'Zona VIP Principal' ha sido creada",
    "metadata": {
      "userName": "admin",
      "ipAddress": "192.168.1.100"
    },
    "createdAt": "2026-02-11T10:30:00.000Z"
  }
]
```

**Nota:** Este servicio recibe notificaciones automáticamente vía RabbitMQ cuando se crean/actualizan/eliminan zonas y espacios.

---

## 🎫 TICKET-GRAPHQL (Puerto 4000)

### GraphQL API

**URL:** `http://parking.local/graphql` o `http://localhost:4000/graphql`

Ver sección completa: **[🚀 GUÍA DE GRAPHQL + APOLLO](#-guía-graphql--apollo)**

---

## 🔐 Headers Globales

```http
Content-Type: application/json
Accept: application/json
```

---

## ⚠️ Códigos de Error Comunes

| Código | Descripción |
|--------|-------------|
| 200 | OK - Operación exitosa |
| 201 | Created - Recurso creado |
| 204 | No Content - Eliminado exitosamente |
| 400 | Bad Request - Datos inválidos |
| 404 | Not Found - Recurso no encontrado |
| 409 | Conflict - Conflicto (ej: placa duplicada) |
| 500 | Internal Server Error - Error del servidor |

---

## 📋 Flujo Completo de Ejemplo

### 1️⃣ Crear una Persona Natural
```http
POST http://parking.local/clientes/api/personas/natural
```

### 2️⃣ Crear un Vehículo para esa Persona
```http
POST http://parking.local/clientes/api/vehiculos/automovil
```

### 3️⃣ Crear una Zona
```http
POST http://parking.local/zone/api/zones/
```

### 4️⃣ Crear Espacios en esa Zona
```http
POST http://parking.local/zone/api/spaces/
```

### 5️⃣ Emitir un Ticket (GraphQL)
```graphql
mutation {
  emitirTicket(
    personaIdentificacion: "1234567890"
    vehiculoPlaca: "ABC-1234"
  ) {
    id
    codigoTicket
    estado
  }
}
```

### 6️⃣ Ver Notificaciones
```http
GET http://parking.local/notificaciones/notifications
```

---

## 🧪 Variables de Entorno de Postman

```json
{
  "base_url_clientes": "http://parking.local/clientes",
  "base_url_zone": "http://parking.local/zone",
  "base_url_notifications": "http://parking.local/notificaciones",
  "base_url_graphql": "http://parking.local/graphql"
}
```

---

## 📦 Importar Colección de Postman

Importa el archivo `Parking-Microservices-Postman.json` en Postman para tener todos los endpoints pre-configurados.
