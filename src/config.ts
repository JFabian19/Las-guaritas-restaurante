import type { MenuConfig } from "./types";

/**
 * CONFIGURACIÓN DE LA CARTA DIGITAL (React Version)
 * Modifica estos valores para personalizar el branding, colores y datos de tu restaurante.
 */
export const MENU_CONFIG: MenuConfig = {
  // BRANDING GENERAL
  branding: {
    restaurantName: "Las Guaritas Restaurante",
    slogan: "Sabor venezolano, casero y contundente",
    logoUrl: "/logo.jpeg", // Enlace a tu logo
    coverImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80", // Imagen de fondo inicial (hero)
    socials: {
      instagram: "",
      facebook: "",
      whatsapp: "https://wa.me/58910475815", // Enlace directo a tu chat
      tiktok: ""
    }
  },

  // PALETA DE COLORES Y DISEÑO
  theme: {
    primaryColor: "#F7C600",       // Color de acento principal (Amarillo venezolano)
    secondaryColor: "#E11D2E",     // Color secundario (Rojo venezolano)
    bgColor: "#FFF8E7",            // Color de fondo de la aplicación (Fondo sugerido)
    cardBgColor: "#ffffff",        // Color de fondo de las tarjetas de platos (Blanco para contraste sobre #FFF8E7)
    textColor: "#0B1F4D",          // Color del texto principal (Azul oscuro venezolano)
    textMutedColor: "#556b82",     // Color del texto secundario/descriptivo
    borderRadius: "16px",          // Redondeado de bordes para elementos y tarjetas
    fontFamily: "'Poppins', sans-serif" // Tipografía base desde Google Fonts
  },

  // CONFIGURACIÓN DE LA TIENDA / PEDIDOS
  store: {
    whatsappNumber: "58910475815", // Número de WhatsApp para recibir pedidos
    currency: "S/",                // Símbolo de moneda
    enableCart: true,              // true: Carrito de compras flotante (acumula platos). false: Pedido directo por plato.
    tax: 0.00,                      // Impuestos (opcional)
    deliveryCost: 0.00             // Costo de envío base (opcional)
  },

  // CONFIGURACIÓN DE LA FUENTE DE DATOS
  dataSource: {
    type: "local", // "local" o "sheets"
    sheetsUrl: "" 
  }
};
