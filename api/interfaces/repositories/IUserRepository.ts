import { UserEntity } from "../../entities/UserEntity";

export interface IUserRepository {
    create(user: UserEntity): Promise<void>;
    findById(id: string): Promise<UserEntity | null>;
    findAll(): Promise<UserEntity[]>;
    update(user: UserEntity): Promise<void>;
    delete(id: string): Promise<void>;
}