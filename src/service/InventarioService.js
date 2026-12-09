import { Router } from "express";

const InventarioRouter = Router();

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

const inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let siguienteId = Math.max(0, ...inventario.map(o => o.id)) + 1;

function generarId() {

    return siguienteId++;


}

function parsearId(valor) {

    if (!/^\d+$/.test(valor)) return null;


    const id = Number(valor);

    return id > 0 ? id : null;


}

InventarioRouter.get("/", (req, res) => {


    res.status(200).json(inventario);

});

InventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body ?? {};

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ message: "El nombre es obligatorio y debe ser un texto no vacio" });
    }

    if (typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo.trim().toUpperCase())) {


        return res.status(400).json({ message: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });

    }


    if (!Number.isInteger(cantidad) || cantidad <= 0) {

        return res.status(400).json({ message: "La cantidad debe ser un numero entero mayor a cero" });

    }


    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {

        return res.status(400).json({ message: "el valor debe ser un numero mayor o igual a cero" });


    }

    const nuevoObjeto = {

        id: generarId(),
        nombre: nombre.trim(),
        tipo: tipo.trim().toUpperCase(),
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json(nuevoObjeto);

});

InventarioRouter.patch("/:id/usar", (req, res) => {


    const id = parsearId(req.params.id);

    if (id === null) {

        return res.status(400).json({ message: "el id debe ser un número entero positivo" });

    }

    const indice = inventario.findIndex(o => o.id === id);


    if (indice === -1) {

        return res.status(404).json({ message: "objeto no encontrado" });
    }


    const objeto = inventario[indice];


    if (objeto.cantidad <= 0) {

        return res.status(400).json({ message: "no se puede usar un objeto con cantidad cero" });

    }


    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);

        return res.status(200).json({

            message: "objeto usado y eliminado del inventario por quedarse sin existencias",
            objeto


        });
    }

    res.status(200).json({ message: "objeto usado", objeto });


});


export default InventarioRouter;