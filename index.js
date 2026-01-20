//json-server

const jsonserver = require('json-server')

//Returns an Express Server to perform CRUD operations
const server=jsonserver.create()


//Returns middlewares used by json server
const middlewares=jsonserver.defaults()
//middleware - json parsing, cors

const route = jsonserver.router('db.json')

server.use(middlewares)
server.use(route)

//port

const PORT = 3000 || process.env.PORT

//server listens port

server.listen(PORT, ()=>{
    console.log(`Server is listening too ${PORT}`)
})
