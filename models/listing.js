import mongoose from "mongoose";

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
});

export const Listing = mongoose.model("Listing", listingSchema);
