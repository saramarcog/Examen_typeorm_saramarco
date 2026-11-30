import { Entity, PrimaryGeneratedColumn , Column, ManyToMany, ManyToOne, OneToMany} from "typeorm";
import { Incidencia } from "../../incidencia/entities/incidencia.entity";

@Entity({name:'ARTICULO'})
export class Articulo{
    @PrimaryGeneratedColumn({name:'ID'})
    id!:number;
    
    @Column({name:'NOMBRE', type:'varchar', length:120})
    nombre!: string;

    @Column({name:'STOCK', type:'integer'})
    stock!:number;

    @OneToMany(() => Incidencia, incidencia => incidencia.articulo)
    incidencias!: Incidencia[];
}