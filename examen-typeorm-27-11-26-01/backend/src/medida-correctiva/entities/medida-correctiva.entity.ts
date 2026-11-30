import { Entity, PrimaryGeneratedColumn , Column, ManyToMany, ManyToOne, OneToMany} from "typeorm";
import { Incidencia } from "../../incidencia/entities/incidencia.entity";
import { IncidenciaMedida } from "../../incidencia-medida/incidencia-medida.entity";

@Entity({name:'MEDIDA_CORRECTIVA'})
export class MedidaCorrectiva{
    @PrimaryGeneratedColumn({name:'ID'})
    id!:number;
    
    @Column({name:'NOMBRE', type:'varchar', length:120})
    nombre!: string;

    @OneToMany(() => IncidenciaMedida, incidenciamedida => incidenciamedida.medida)
            incidenciaMedida!: IncidenciaMedida[];
}