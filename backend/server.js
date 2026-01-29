const { default: chats } = require('./data/data')

const app = require('express')()

let PORT = 3000

app.get('/' , (req,res)=> {
    res.send('API is running');
})

app.get('/api/chat', (req,res)=> {
    res.send(chats)
})

app.get('/api/chat/:id', (req,res)=> {
    console.log(req.params.id)
})

app.listen(PORT , ()=> {
    console.log('server is running on',PORT)
})