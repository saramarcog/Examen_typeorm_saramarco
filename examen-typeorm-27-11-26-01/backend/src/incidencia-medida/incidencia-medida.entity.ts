import { Entity, PrimaryColumn , OneToMany, Column, ManyToOne, JoinColumn} from "typeorm";
import { Incidencia } from "../incidencia/entities/incidencia.entity";
import { MedidaCorrectiva } from "../medida-correctiva/entities/medida-correctiva.entity";
@Entity({name:'Incidencia'})
export class IncidenciaMedida{
    @PrimaryColumn({name:'ID_INCIDENCIA', type:'integer'})
    incidenciaId!:number;
    @PrimaryColumn({name:'ID_MEDIDA_CORRECTIVA', type:'integer'})
    medidaId!:number;

    @Column({name:'ESTADO', type:'varchar', length:120})
    estado: string;

    @ManyToOne(()=> Incidencia, incidencia => incidencia.incidenciaMedida)
    @JoinColumn({name: 'ID_INCIDENCIA'})
    incidencia: Incidencia[];

    @ManyToOne(()=> MedidaCorrectiva, medida => medida.incidenciaMedida)
    @JoinColumn({name: 'ID_MEDIDA_CORRECTIVA'})
    medida: MedidaCorrectiva[];
}