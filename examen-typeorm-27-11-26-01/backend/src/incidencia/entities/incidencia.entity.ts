import { Entity, PrimaryGeneratedColumn , OneToMany, Column, ManyToOne, JoinColumn} from "typeorm";
import { Articulo } from "../../articulo/entities/articulo.entity";
import { MedidaCorrectiva } from "../../medida-correctiva/entities/medida-correctiva.entity";
import { IncidenciaMedida } from "../../incidencia-medida/incidencia-medida.entity";
@Entity({name:'Incidencia'})
export class Incidencia{
    @PrimaryGeneratedColumn({name:'ID'})
    id!:number;
    
    @Column({name:'DESCRIPCION', type:'varchar', length:120})
    descripcion!: string;

    @Column({name:'PRIORIDAD', type:'integer'})
    prioridad!:number;

    @ManyToOne(()=> Articulo, articulo => articulo.incidencias, {nullable:false})
    @JoinColumn({name: 'ID_ARTICULO'})
    articulo!:Articulo;

    //PARTE NM
    @OneToMany(() => IncidenciaMedida, incidenciamedida => incidenciamedida.incidencia)
        incidenciaMedida!: IncidenciaMedida[];
}