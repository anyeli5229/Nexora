import { auth } from "@/src/lib/auth";
import { ProfileInput } from "../schemas/profileSchema";
import { IProfileRepository, profileRepository } from "./ProfileRepository";
import { headers } from "next/headers";


class ProfileService {
    constructor(
        private profileRepository: IProfileRepository
    ){}

    async updateProfile(data: ProfileInput) {
        const { name, bio, image } = data
        await auth.api.updateUser({
            body: {
                name, bio, image
            },
            headers: await headers()
        })
    }
}

export const profileService = new ProfileService(profileRepository)