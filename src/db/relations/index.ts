import { defineRelations } from "drizzle-orm";
import * as schema from "../schemas";

export const relations = defineRelations(schema, (r) => ({
  users: {
    sessions: r.many.sessions({
      from: r.users.id,
      to: r.sessions.userId
    }),
    accounts: r.many.accounts({
      from: r.users.id,
      to: r.accounts.userId
    }),
    communities: r.many.community({
      from: r.users.id,
      to: r.community.createdBy
    }),
    events: r.many.event({
      from: r.users.id,
      to: r.event.createdBy
    })
  },
  sessions: {
    user: r.one.users({
      from: r.sessions.userId,
      to: r.users.id
    })
  },
  accounts: {
    user: r.one.users({
      from: r.accounts.userId, 
      to: r.users.id
    })
  },
  communityMembers: {
    community: r.one.community({
      from: r.communityMembers.communityId,
      to: r.community.id,
      optional: false
    }),
    user: r.one.users({//Puede llevar el nombre que sea, ya que es una relación
      from: r.communityMembers.userId,
      to: r.users.id,
      optional: false   
    })
  },
  event: {
    location: r.one.eventLocations({
      from: r.event.id,
      to: r.eventLocations.eventId,
    }),
    category: r.one.category({
      from: r.event.categoryId,
      to: r.category.id,
      optional: false
    }),
    community: r.one.community({
      from: r.event.communityId,
      to: r.community.id,
      optional: false
    }),
    admin: r.one.users({
      from: r.event.createdBy,
      to: r.users.id,
      optional: false
    })
  },
  eventAttendees: {
    user: r.one.users({
      from: r.eventAttendees.userId,
      to: r.users.id,
      optional: false
    })
  }
}));