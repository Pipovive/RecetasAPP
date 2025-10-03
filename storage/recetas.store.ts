// storage/recetas.store.ts
export const recetas = [
  {
    id: "1",
    nombre: "Mojojoy asado",
    ingredientes: ["Mojojoy", "Sal", "Aceite vegetal", "Limón"],
    ubicacion: "Amazonas, Leticia",
    imagen: require("../assets/images/1.jpg"), // ✅ subir 2 niveles
  },
  {
    id: "2",
    nombre: "Pirarucú a la brasa",
    ingredientes: ["Filete de pirarucú", "Ajo", "Sal", "Limón", "Aceite"],
    ubicacion: "Amazonas, Puerto Nariño",
    imagen: require("../assets/images/2.jpg"), // ✅
  },
  {
    id: "3",
    nombre: "Casabe de yuca",
    ingredientes: ["Yuca brava", "Agua"],
    ubicacion: "Amazonas, comunidades indígenas",
    imagen: require("../assets/images/3.jpeg"), // ✅
  },
  {
    id: "4",
    nombre: "Tucupí con pescado",
    ingredientes: [
      "Caldo de tucupí",
      "Pescado amazónico",
      "Ají negro",
      "Hierbas de la región",
    ],
    ubicacion: "Amazonas",
    imagen: require("../assets/images/4.jpeg"), // ✅
  },
];
