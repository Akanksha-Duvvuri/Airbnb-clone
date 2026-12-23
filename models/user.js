import mongoose from "mongoose";
import passportLocalMongoose from "passport-local-mongoose";

const Schema = mongoose.Schema;

const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
});


const plugin = passportLocalMongoose.default || passportLocalMongoose;
userSchema.plugin(plugin);

export const User = mongoose.model("User", userSchema);
