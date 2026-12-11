const mongoose = require('mongoose')

const conn = mongoose.connect("mongodb+srv://user:user123@cluster0.jtivbbk.mongodb.net/CADDESK",{
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true
})