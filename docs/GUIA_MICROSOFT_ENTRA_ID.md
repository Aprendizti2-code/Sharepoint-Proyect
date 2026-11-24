# Guía de Autenticación y Acceso con Microsoft Entra ID (Azure AD) — TRANES S.A.S.

> Guía técnica y operativa para la gestión de identidades, inicio de sesión único (SSO) y control de acceso en la Intranet Corporativa y el entorno Microsoft 365 / SharePoint de TRANES.

---

## 1. Introducción y Propósito

**Microsoft Entra ID** (anteriormente conocido como Azure Active Directory / Azure AD) es el servicio centralizado de administración de identidades y accesos en la nube de Microsoft que utiliza **TRANES S.A.S.** para gobernar las cuentas corporativas de los colaboradores.

El propósito de esta guía es documentar:
- Cómo opera la autenticación para la Intranet Corporativa cuando está alojada e incrustada en SharePoint.
- Las directivas de acceso condicional, autenticación multifactor (MFA) y seguridad recomendadas.
- La gestión del ciclo de vida de identidades y permisos sobre bibliotecas documentales de las 13 áreas.

---

## 2. Arquitectura de Autenticación de la Intranet

La Intranet de TRANES se despliega dentro del tenant corporativo de SharePoint mediante web parts incrustados (iframes) y componentes estáticos:

```mermaid
flowchart TD
    User["Colaborador TRANES"] -->|Navega a la Intranet| SP["SharePoint Online (tranes1.sharepoint.com)"]
    SP -->|Desvía desafío de identidad| Entra["Microsoft Entra ID (Tenant TRANES)"]
    Entra -->|Solicita credenciales + MFA| Auth["Autenticación Multifactor (MS Authenticator)"]
    Auth -->|Token de acceso válido| SP
    SP -->|Carga contexto seguro| Intranet["Intranet Corporativa TRANES (Micrositios & Portada)"]
    Intranet -->|Acceso a carpetas por área| SPO["Bibliotecas de Documentos SharePoint (RBAC)"]
```

### Principios de Seguridad:
1. **SSO (Single Sign-On):** El usuario inicia sesión una sola vez con su cuenta institucional `@tranes.com.co`.
2. **Heredabilidad de permisos:** Dado que la intranet se ejecuta dentro del contexto de SharePoint, el acceso a las carpetas documentales de cada área respeta de manera nativa los roles y membresías definidos en Microsoft Entra ID y SharePoint.
3. **Sin almacenamiento de credenciales:** Ningún componente HTML, JS ni almacenamiento local (`localStorage`) almacena contraseñas ni tokens de identidad; la sesión vive en el navegador bajo el control del tenant corporativo.

---

## 3. Requisitos y Configuración de Cuentas

### Formato de Cuenta Oficial
- **Dominio principal:** `@tranes.com.co`
- **Nombre de usuario tipo:** `nombre.apellido@tranes.com.co`
- **Cuentas de soporte y funcionales:** según nomenclatura autorizada por la Gerencia de TI.

### Políticas de Acceso y MFA (Autenticación Multifactor)
- **Método obligatorio:** Notificación push mediante la aplicación **Microsoft Authenticator**.
- **Acceso seguro desde redes externas:** Validación continua de IP y dispositivos de confianza mediante directivas de Acceso Condicional de Entra ID.

---

## 4. Grupos y Control de Acceso por Áreas (RBAC)

Para la estructura de permisos de las 13 áreas del Ecosistema Digital (Gestión Humana, Financiera, Comercial, Operaciones, TI, Jurídico, etc.), se emplean Grupos de Seguridad de Microsoft 365 / Entra ID:

| Nivel de Rol | Grupo / Asignación en Entra ID | Alcance en SharePoint / Intranet |
|---|---|---|
| **Lectores Generales** | `Todos los usuarios con licencia` / `TRANES-AllEmployees` | Lectura general de la intranet, comunicados, políticas públicas y formatos. |
| **Colaboradores de Área** | `SPO_Area_[Nombre]_Members` | Carga, edición y gestión de formatos y documentos de su área específica. |
| **Administradores de Área** | `SPO_Area_[Nombre]_Owners` | Configuración de permisos de carpetas y aprobación documental. |
| **Administradores Globales / TI** | `TI_Sistemas_Admin` | Administración del tenant, repositorio de código y web parts de SharePoint. |

---

## 5. Buenas Prácticas y Prevención de Incidentes

1. **Cierre de sesión en equipos compartidos:** Recordar a los colaboradores cerrar la sesión del navegador al finalizar el turno en estaciones comunitarias.
2. **Revisión periódica de accesos:** Auditoría trimestral de cuentas inactivas y bajas de personal para deshabilitar licencias en Microsoft Entra ID.
3. **Reporte de intentos no reconocidos:** Si la app Microsoft Authenticator solicita autorizar un acceso no realizado por el usuario, rechazar de inmediato y reportar al área de TI vía Planner / Mesa de Ayuda.

---

*Documento técnico de referencia interna para el equipo de TI / Sistemas de TRANES S.A.S.*
