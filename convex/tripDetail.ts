import { mutation } from "./_generated/server";
import { convexToJson, v } from "convex/values";

export const CreateTripDetail=mutation({
    args:{
        tripId: v.string(),
        uid: v.id('UserTable'),
        tripDetail: v.any()
    },
    handler: async(ctx, args) => {
        const result = await ctx.db.insert('TripDetailTable', {
            tripDetail: args.tripDetail,
            tripId: args.tripId,
            uid: args.uid
        });

    }
})