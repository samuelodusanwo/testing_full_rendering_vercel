const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: 2,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        tolowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],  
      minlength: 6,
    },
},{
    timestamps: true,
    toObject: {
        transform: function(doc, ret) {
            delete ret.password;
            delete ret.__v;
            return ret;
        }
    },
    toJSON: {
        function(doc, ret) {
            delete ret.password;
            delete ret.__v;
            return ret;
        }
    }
});

module.exports = mongoose.model('User', UserSchema);