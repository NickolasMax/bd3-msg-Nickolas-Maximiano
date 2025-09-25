const express = require('express');

const ejs = require('ejs');

const http = require('http');

const path = require('path');

const socketIO = require('socket.io');
const { Socket } = require('dgram');

const mongoose = require('mongoose');

const app = express();

const server = http.createServer(app);

const io = socketIO(server);

app.use(express.static(path.join(__dirname, 'public')));

app.set('views', path.join(__dirname, 'public'));

app.engine('html', ejs.renderFile);

app.use('/', (req, res)=>{
    res.render('index.html');
});

function connectDb(){
    let dbUrl = "mongodb+srv://Nickolas_Max:Italia50@cluster0.wiyzpf4.mongodb.net/";

    mongoose.connect(dbUrl);

    mongoose.connection.on('error', console.error.bind(console, 'connection error:'));

    mongoose.connection.once('open', function callback(){console.log('conectou')});

}

let messages = [];

connectDb();

let ModelMessage = mongoose.model('Message', {
    user : String, dataHora: String, mensagem: String
});

ModelMessage.find({})
    .then(docs=>{
        console.log("Docs:" + docs);
        messages = docs;
        console.log('Messages:' + messages)
    }).catch(error=>{
        console.log("Erro:" + error)
    });

io.on('connection', socket=>{

    console.log('ID de usuário conectado: ' + socket.id);

    socket.emit('previousMessage', messages);

    socket.on('sendMessage', data=>{
        
        //messages.push(data);

        let message = new ModelMessage(data);

        // socket.broadcast.emit('receivedMessage', data);

        message.save()
            .then(
                socket.broadcast.emit('receivedMessage', data)
            ).catch(error =>{
                console.log('erro:' + error)
            });

    });

});

server.listen(3000, ()=>{
    console.log('SERVIDOR RODANDO EM - http://localhost:3000');
});