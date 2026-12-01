import { sectionsMore } from "@/app/tienda/privacidad/privacidad-content-more";

export const privacyDescription =
  "Política de privacidad de COMPRUKI: qué datos usamos al crear cuenta, pedir y avisar el estado del pedido.";

export const privacyHeroCopy =
  "Cómo usamos tus datos en la tienda COMPRUKI. Actualizado el 25 nov 2026. Leerla no registra pedido ni cobra.";

export const sections = [
  {
    title: "Quiénes somos",
    text: "COMPRUKI opera esta tienda piloto en Colombia (compruki.com). Si escribes por la cuenta de la tienda o por WhatsApp publicado, contactas al administrador del proyecto.",
  },
  {
    title: "Qué datos pedimos",
    text: "Cuenta: correo, nombre y, si entras con Google, los datos básicos que Google comparte (nombre, correo e imagen de perfil). Pedido: nombre de quien recibe, celular, cédula si la escribes, departamento, ciudad, dirección, referencia y productos del carrito. Opcional: aviso para la tienda y preferencia de avisos por correo.",
  },
  {
    title: "Para qué los usamos",
    text: "Identificarte en la tienda, guardar el carrito y el pedido, preparar la entrega, consultar el estado con número y celular, y enviarte avisos de cambio de estado si lo activaste. No vendemos tu lista de contactos.",
  },
  {
    title: "Inicio con Google",
    text: "Si eliges Continuar con Google, usamos el inicio de sesión de Google (OAuth) solo para autenticarte. Pedimos correo y perfil básicos. No publicamos en tu nombre ni leemos tu Gmail. Puedes dejar de usar Google cerrando sesión y, si quieres, eliminando el acceso a COMPRUKI desde tu cuenta de Google.",
  },
  {
    title: "Correos de estado",
    text: "Si marcas avisos por correo, podemos enviarte mensajes transaccionales (por ejemplo, pedido confirmado) con un proveedor de correo. Esos mensajes no cobran ni cambian el total guardado.",
  },
  ...sectionsMore,
];
