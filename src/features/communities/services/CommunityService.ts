import { User } from "better-auth";
import { CommunityInput } from "../schemas/communitySchema";
import { communityRepository, ICommunityRepository } from "./CommunityRepository";
import { CommunityPolicy } from "../policies/CommunityPolicy";
import { MembershipPolicy } from "../policies/MembershipPolicy";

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
        const communities = await this.communityRepository.findByUser(user.id)

        const enriched = await Promise.all(communities.map(async(community) => {
            const isMember = true
            const isAdmin = CommunityPolicy.isAdmin(user, community)
            return {
                data: community,
                context: {
                    isMember,
                    isAdmin
                },
                permissions: {
                    canEdit: CommunityPolicy.canEdit(user, community),
                    canDelete: CommunityPolicy.canDelete(user, community),
                    canViewMembers: CommunityPolicy.canViewMembers(user, community),
                    canJoin: MembershipPolicy.canJoin(isAdmin, isMember),
                    canLeave: MembershipPolicy.canLeave(isAdmin, isMember)

                }
            }
        }))

        return enriched
    }
}

export const communityService = new CommunityService(communityRepository)