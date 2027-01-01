import { User } from "better-auth";
import { CommunityInput } from "../schemas/communitySchema";
import { communityRepository, ICommunityRepository } from "./CommunityRepository";
import { CommunityPolicy } from "../policies/CommunityPolicy";
import { MembershipPolicy } from "../policies/MembershipPolicy";
import { notFound } from "next/navigation";
import { checkPassword } from "@/src/shared/utils/auth";
import { deleteUTFiles } from "@/src/lib/uploadthing-server";
import { IMembershipRepository, membershipRepository } from "./MembershipRepository";
import { eventRepository, IEventRepository } from "../../events/services/EventRepository";
import { IProfileRepository, profileRepository } from "../../profile/services/ProfileRepository";

class CommunityService {
    constructor(
        private communityRepository: ICommunityRepository,
        private membershipRepository: IMembershipRepository,
        private eventRepository: IEventRepository,
        private profileRepository: IProfileRepository
    ) { }

    async createCommunity(data: CommunityInput, userId: string) {

        await this.communityRepository.create({
            // name: data.name,
            // description: data.description,
            ...data,//Otra forma de hacerlo más simple
            createdBy: userId
        })

    }

    async getUserCommunitiesForAPI(userId: string) {
        const communities = await this.communityRepository.findByUser(userId)
        return communities.map(community => ({
            id: community.id,
            name: community.name
        }))
    }

    async getUserCommunities(user: User) {
        const communities = await this.communityRepository.findByUser(user.id)

        const enriched = await Promise.all(communities.map(async (community) => {
            const isMember = await this.membershipRepository.isMember(community.id, user.id)
            const isAdmin = CommunityPolicy.isAdmin(user, community)
            const memberCount = await this.membershipRepository.getMemberCount(community.id)
            return {
                data: community,
                memberCount,
                context: {
                    isMember,
                    isAdmin
                },
                permissions: {
                    canEdit: CommunityPolicy.canEdit(user, community),
                    canDelete: CommunityPolicy.canDelete(user, community),
                    canViewMembers: CommunityPolicy.canViewMembers(user, community),
                    canJoin: MembershipPolicy.canJoin(user, community, isMember),
                    canLeave: MembershipPolicy.canLeave(user, community, isMember)

                }
            }
        }))

        return enriched
    }

    async getCommunity(communityId: string) {
        const community = await this.communityRepository.findById(communityId)
        if (!community) notFound()
        return community
    }

    async getCommunityDetails(communityId: string, user?: User) {
        const community = await this.getCommunity(communityId)
        const memberCount = await this.membershipRepository.getMemberCount(community.id)
        const admin = await this.profileRepository.findById(community.createdBy)

        if (!user) {
            return {
                data: {...community, admin},
                memberCount,
                context: null,
                permissions: null
            }
        }
        const isAdmin = CommunityPolicy.isAdmin(user, community)
        const isMember = await this.membershipRepository.isMember(community.id, user.id)

        return {
            data: {...community, admin},
            memberCount,
            context: {
                isMember,
                isAdmin
            },
            permissions: {
                canEdit: CommunityPolicy.canEdit(user, community),
                canDelete: CommunityPolicy.canDelete(user, community),
                canViewMembers: CommunityPolicy.canViewMembers(user, community),
                canJoin: MembershipPolicy.canJoin(user, community, isMember),
                canLeave: MembershipPolicy.canLeave(user, community, isMember)

            }
        }
    }

    async updateCommunity(data: CommunityInput, communityId: string, user: User) {
        const community = await this.getCommunity(communityId)
        if (!CommunityPolicy.canEdit(user, community)) {
            throw new Error("No tienes permisos para actualizar esta comunidad")
        }

        await this.communityRepository.update(data, communityId)
    }

    async deleteCommunity(communityId: string, password: string, user: User) {
        const community = await this.getCommunity(communityId)
        if (!CommunityPolicy.canDelete(user, community)) {
            throw new Error("No tienes permisos para eliminar esta comunidad")
        }

        const isValidPassword = await checkPassword(password)
        if (!isValidPassword) {
            return {
                error: "La contraseña que ingresaste es incorrecta",
                success: ""
            }
        }

        await this.communityRepository.delete(communityId)
        await deleteUTFiles(community.image)

        return {
            error: "",
            success: "Has eliminado correctamente tu comunidad!"
        }
    }

    async getEventsByCommunityId(communityId: string) {
        return await this.eventRepository.findUpcomingByCommunityID(communityId)
    }

    async getFeaturedCommunities() {
        return await this.communityRepository.findFeatured()
    }
}

export const communityService = new CommunityService(communityRepository, membershipRepository, eventRepository, profileRepository)