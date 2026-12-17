import { UserEntity } from "../entities/UserEntity";
import { IUseCase, IValidator, IUserRepository } from "../interfaces";

export class ValidateUserUseCase implements IUseCase<UserEntity, boolean> {
    constructor(
        protected repository: IUserRepository,
        protected validator: IValidator<UserEntity, boolean>,
    ) {};

    async execute(user: UserEntity): Promise<boolean> {
        const isValid = await this.validator.validate(user);
        if (!isValid){
            return false;
        } else {
            await this.repository.create(user)
        }
    }
}