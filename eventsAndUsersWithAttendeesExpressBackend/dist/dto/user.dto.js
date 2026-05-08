import { Role, Gender } from "../generated/prisma/enums";
export class UserDto {
    id = "";
    name = "";
    email = "";
    phone = "";
    role = Role.User;
    image = "";
    gender = Gender.Male;
}
export function fromUserToUserDto(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        image: user.image,
        gender: user.gender
    };
}
//# sourceMappingURL=user.dto.js.map