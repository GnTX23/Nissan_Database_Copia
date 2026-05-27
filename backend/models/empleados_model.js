import {Schema, model} from 'mongoose';
const EsquemaEmpleados = new Schema({
    numero_empleado: Number,
    nombre: Number,
    sueldo: Number,
}); //Esqueleto de una tabla

export const TablaEmpleados = new model('Tabla de Empleados', EsquemaEmpleados); //crear la tabla con el esqueleto definido
