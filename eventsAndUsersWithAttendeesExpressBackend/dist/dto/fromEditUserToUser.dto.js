import { Role } from "../generated/prisma/client";
export function fromEditUserToUser(editUserProfile, id) {
    return {
        id,
        name: editUserProfile.name,
        email: editUserProfile.email,
        phone: editUserProfile.phone,
        password: editUserProfile.password,
        role: Role.User,
        gender: editUserProfile.gender,
        image: editUserProfile.image,
        createdAt: new Date(),
        updatedAt: new Date()
    };
}
//# sourceMappingURL=fromEditUserToUser.dto.js.map