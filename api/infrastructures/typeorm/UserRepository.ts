import { EntityManager } from "typeorm";
import { IUserRepository } from "../../interfaces/repositories/IUserRepository";
import { UserEntity } from "../../entities/UserEntity";

export class UserRepository implements IUserRepository {
    constructor(protected dbManager: EntityManager){}

    async create(user: UserEntity): Promise<void> {
        await this.dbManager.insert(UserEntity, user);
    };

    async findById(id: string): Promise<UserEntity | null> {
        const user = await this.dbManager.findOneBy(UserEntity, {id: id});
        return user ||null;
    };

    async findAll(): Promise<UserEntity[]>{
        const users = await this.dbManager.find(UserEntity);
        return users;
    };
    
    async update(user: UserEntity): Promise<void> {
        this.dbManager.save(user);
    };
    async delete(id: string): Promise<void>{
        this.dbManager.delete(UserEntity, id);
    };
}