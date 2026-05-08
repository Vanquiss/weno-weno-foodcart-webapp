import completoItaliano from "../assets/italiano.jpg";
import completoAs from "../assets/as-italiano.jpg";
import asLomito from "../assets/lomito-italiano.png";
import papasFritas from "../assets/porcion-papas.webp";
import bebidas from "../assets/bebidas.webp";
import empanadaQueso from "../assets/empanadas-fritas.webp";

export const DUMMY_PRODUCTS = [
  {
    id: "p1",
    image: completoItaliano,
    title: "Clásico Italiano",
    price: 2500,
    description: "Salchicha sureña, palta, tomate y mayonesa casera en pan tostado."
  },
  {
    id: "p2",
    image: completoAs,
    title: "Completo As",
    price: 2800,
    description: "Salchicha, palta, tomate, salsa americana, chucrut y mayonesa casera."
  },
  {
    id: "p3",
    image: asLomito,
    title: "As de Lomito Italiano",
    price: 4500,
    description: "Lomo de cerdo a la plancha, palta, tomate y mayonesa casera."
  },
  {
    id: "p4",
    image: papasFritas,
    title: "Porción de Papas Fritas",
    price: 2000,
    description: "Papas fritas de corte grueso y crujiente."
  },
  {
    id: "p5",
    image: empanadaQueso,
    title: "Empanada Frita de Queso",
    price: 1500,
    description: "Masa frita crujiente rellena de queso fundido."
  },
  {
    id: "p6",
    image: bebidas,
    title: "Bebida en Lata 350ml",
    price: 1000,
    description: "Bebida fría a elección."
  }
];