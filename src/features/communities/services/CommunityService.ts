import { User } from "better-auth";
import { CommunityInput } from "../schemas/communitySchema";
import { communityRepository, ICommunityRepository } from "./CommunityRepository";

class CommunityService {
    constructor(
        private communityRepository: ICommunityRepository
    ) {}

    async createCommunity(data: CommunityInput, userId: string) {

        await this.communityRepository.create({
            // name: data.name,
            // description: data.description,
            ...data,//Otra forma de hacerlo más simple
            createdBy: userId
        })

    }

    async getUserCommunities(user: User) {
        console.log(user)
    }
}

export const communityService = new CommunityService(communityRepository)