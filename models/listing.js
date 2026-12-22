import mongoose from "mongoose";
import { Review } from "./reviews.js"
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage",
        },
        url: {
            type: String,
            default: "https://placehold.co/600x400",
            set: (v) =>
                v === "" ? "https://placehold.co/600x400" : v,
        },
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ]
});

listingSchema.post("findOneAndDelete", async (listing) =>{
    if(listing) {
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
}); 

export const Listing = mongoose.model("Listing", listingSchema);
