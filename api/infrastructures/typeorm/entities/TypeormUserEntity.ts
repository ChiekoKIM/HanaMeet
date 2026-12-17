import { Entity, PrimaryGeneratedColumn, Column, BaseEntity} from 'typeorm';
import { UserEntity } from '../../../entities/UserEntity';
 
@Entity()
export class User extends BaseEntity implements UserEntity {
    @PrimaryGeneratedColumn('uuid')
    id:string;
    @Column()
    firstname: string;
    @Column()
    lastname: string;
    @Column()
    email: string;
}