# Mi voz en Firebase (Firestore)

Mi voz ya funciona en `talento.js` con el objeto `MiVoz`. Hoy guarda en `DB` (localStorage). Para pasarlo a Firebase, cambia solo el cuerpo de `MiVoz.registrar`, `MiVoz.anular` y `MiVoz.todos`. La pantalla y el Panel Admin no cambian.

## Colección `miVoz`

Un documento por colaborador y mes. El id es `{uid}_{YYYY-MM}` (por ejemplo `aB3x9_2027-01`). Como el id es fijo, un segundo intento en el mismo mes choca con el documento que ya existe.

| Campo | Tipo | Ejemplo |
| --- | --- | --- |
| userId | string (uid de Firebase Auth) | `aB3x9...` |
| nombre | string | `Daniel Pinilla` |
| correo | string | `daniel@haptica.co` |
| opcion | string | `manana_foco` |
| opcionNombre | string | `Mañana de foco` |
| mes | string `YYYY-MM` | `2027-01` |
| anio | number | `2027` |
| fechaHora | timestamp del servidor | `serverTimestamp()` |
| estado | `registrado` o `anulado` | `registrado` |
| anuladoPor, anuladoEn, motivo | solo si se anula | |

Historial: cada mes es un documento nuevo; nada se sobrescribe. La continuidad se calcula leyendo los documentos del año de cada persona (`where('userId','==',uid).where('anio','==',2027)`).

## Registrar (cliente)

```js
const id = `${uid}_${mes}`;
await setDoc(doc(db, 'miVoz', id), { ...datos, fechaHora: serverTimestamp(), estado: 'registrado' });
// Si ya existe, las reglas lo rechazan (create sí, update no): mostrar "Ya registraste tu elección de este mes".
```

## Anular (solo administradores)

No se borra. Se copia el documento a `miVozAnulados/{id}_{timestamp}` con `estado: 'anulado'`, `anuladoPor`, `anuladoEn` y `motivo`, y luego se elimina `miVoz/{id}` para que la persona pueda elegir de nuevo. Hazlo con una transacción o con `writeBatch`.

## Reglas de seguridad sugeridas

Ajusta `esAdmin()` a como PULSO guarda hoy los roles (claim personalizado o documento `usuarios/{uid}.role`).

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function esAdmin() {
      return request.auth != null &&
        get(/databases/$(database)/documents/usuarios/$(request.auth.uid)).data.role in ['admin_adm', 'admin_gerente'];
    }
    function mesActualBogota() {
      // Bogotá = UTC-5
      let t = request.time - duration.value(5, 'h');
      return string(t.year()) + '-' + (t.month() < 10 ? '0' : '') + string(t.month());
    }
    match /miVoz/{id} {
      allow create: if request.auth != null
        && id == request.auth.uid + '_' + request.resource.data.mes
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.mes == mesActualBogota()
        && request.resource.data.estado == 'registrado'
        && request.resource.data.opcion in ['dia_para_mi','manana_foco','exploracion','cafe_direccion','otra_linea','otro_lugar','tarde_libre'];
      allow update: if false;                       // nadie cambia su elección
      allow delete: if esAdmin();                   // solo como parte de la anulación
      allow read: if esAdmin() || (request.auth != null && resource.data.userId == request.auth.uid);
    }
    match /miVozAnulados/{id} {
      allow create, read: if esAdmin();
      allow update, delete: if false;
    }
  }
}
```

Con estas reglas, la validación de "una sola respuesta por mes" queda en el servidor, no solo en la pantalla.

## Encuesta de clima (marzo 2027)

Configurable en `TALENTO_CONFIG.climaAbre` y `TALENTO_CONFIG.climaUrl`. Sin enlace no se simula: muestra "Enlace por configurar". Cuando la persona marca "Ya la respondí", se guarda en `clima/{uid}` y el aviso desaparece.
