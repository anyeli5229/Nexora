import { User } from "better-auth";
import { IMembershipRepository, membershipRepository } from "./MembershipRepository";
import { communityRepository, ICommunityRepository } from "./CommunityRepository";
import { MembershipPolicy } from "../policies/MembershipPolicy";
import { CommunityPolicy } from "../policies/CommunityPolicy";
import { INotificationsRepository, notificationsRepository } from "../../notifications/services/NotificationsRespository";

class MembershipService {
    constructor(
        private membershipRepository: IMembershipRepository,
        private communityRepository: ICommunityRepository,
        private notificationsRepository: INotificationsRepository
    ) { }

    async togleMembership(communityId: string, user: User) {
        const community = await this.communityRepository.findById(communityId)
        if (!community) return {
            success: false,
            message: "No se encontró la comunidad",
            newPermissions: {
                canJoin: false,
                canLeave: false
            }
        }

        //verificar si ya es miembro
        const isMember = await this.membershipRepository.isMember(community.id, user.id)

        //unirse y evitar usuarios duplicados
        if (MembershipPolicy.canJoin(user, community, isMember)) {

            await this.membershipRepository.addMember(community.id, user.id)

            const notification = await this.notificationsRepository.create({
                userId: community.createdBy,
                actorName: user.name,
                message: "se unió a tu comunidad",
                target: community.name
            })

            return {
                success: true,
                message: `Te has unido a la comunidad: ${community.name}`,
                newPermissions: {
                    canJoin: false,
                    canLeave: true
                }
            }
        }

        // o salirse
        if (MembershipPolicy.canLeave(user, community, isMember)) {
            await this.membershipRepository.removeMember(community.id, user.id)
            return {
                success: true,
                message: `Has salido de la comunidad: ${community.name}`,
                newPermissions: {
                    canJoin: true,
                    canLeave: false
                }
            }
        }
    }

    async getJoinedCommunities(user: User) {
        const communities = await this.membershipRepository.findJoinedCommunities(user.id)

        const enriched = await Promise.all(communities.map(async ({community}) => {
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
}

export const membershipService = new MembershipService(membershipRepository, communityRepository, notificationsRepository)