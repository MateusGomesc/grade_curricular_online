import StatusMateria from "./statusMateria"

export default interface Materia{
    id: number
    titulo: string
    codigo: string
    teorica: number
    pratica: number
    total: number
    status: StatusMateria
    preRequisito: number[]
}