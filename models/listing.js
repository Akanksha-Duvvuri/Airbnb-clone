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
            default: "https://unsplash.com/photos/marina-bay-sands-singapore-__cBlRzLSTg",
            set: (v) => v === "" ? "https://unsplash.com/photos/marina-bay-sands-singapore-__cBlRzLSTg" : v,
        }
    },
    price: Number,
    location: String,
    country: String,
});

export const Listing = mongoose.model("Listing", listingSchema);
