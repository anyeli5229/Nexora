import { User } from "../../auth/types/auth.types";
import { SelectCommunity } from "../../communities/types/community.types";
import { SelectEvent } from "../../events/types/events.types";

export type FullProfile = User & {
    communities: SelectCommunity[],
    events: SelectEvent[]
}