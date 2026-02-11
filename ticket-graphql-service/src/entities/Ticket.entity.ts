import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { TicketStatus } from './TicketStatus.enum';

@Entity('tickets')
export class Ticket {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column({name:'codigo_ticket', unique: true})
    codigoTicket!: string;

    @Column({name:'persona_identificacion', nullable: false})
    personaIdentificacion!: string;

    @Column({name:'persona_nombres', nullable: false})
    personaNombres!: string;

    @Column({name:'vehiculo_placa', nullable: false})
    vehiculoPlaca!: string;

    @Column({name:'vehiculo_modelo', nullable: false})
    vehiculoModelo!: string;

     @Column({name:'zona_nombre', nullable: false})
    zonaNombre!: string;

    @Column({name:'espacio_codigo', nullable: false})
    espacioCodigo!: string;

    @Column({name:'fecha_ingreso', type: 'timestamp', nullable: false})
    fechaIngreso!: Date;

    @Column({name:'fecha_salida', type: 'timestamp', nullable: true})
    fechaSalida!: Date;

    @Column({name:'estado', default: TicketStatus.ACTIVO, type: 'enum', enum: TicketStatus})
    estado!: TicketStatus;

     @Column({name:'tiempo_estacionado', nullable: true})
    tiempoEstacionado!: number;


    @Column({name:'update_at'})
    createAt!: Date;

    @Column({name:'valor_pagar', nullable: true})
    valorPagar!: number;

    constructor() {
        this.createAt = new Date();
    }   


}