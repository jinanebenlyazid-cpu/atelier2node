const {success, error} = require('functions')
const bodyParser = require('body-parser') 
const express = require('express') 
const app = express() 
const morgan = require('morgan') 
const config = require('./config')

// ================= ROUTER =================
let MembersRouter = express.Router()

let members=[
    {id:1,name:'PHP'},{id:2,name:'HTML'},{id:3,name:'JAVASCRIPT'}
]


app.use(morgan('dev'))
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true })); 

// Access-Control-Allow-Origin
 app.use(function(req, res, next) { 
    res.header("Access-Control-Allow-Origin", "*"); 
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept"); 
    next(); 
 });

    // Récupère un membre avec son ID
    MembersRouter.get('/:id',(req,res)=>{
        let index=getIndex(req.params.id);

        if (typeof(index)=='string'){
            res.json(error(index))
        }else{
            res.json(success(members[index]))
        }
    })

     // Supprime un membre avec ID
     MembersRouter.delete('/:id',(req,res)=>{
        let index=getIndex(req.params.id);

        if(typeof(index)=='string'){
            res.json(error(index))
        }else{
            members.splice(index,1);
            res.json(success(members))
        }
     })

     // Modifie un membre avec ID
     MembersRouter.put('/:id',(req,res)=>{
        let index=getIndex(req.params.id);

        if(typeof(index)=='string'){
            res.json(error(index))
        }else{
            let same=false;
            for(let i=0;i<members.length;i++){
                if(req.body.name==members[i].name && req.params.id != members[i].id){
                    same=true;
                    break;
                }
            }
            if(same){
                res.json(error('the same name !!'))
            }else{
                members[index].name=req.body.name;
                res.json(success(true))
            }
        }
     })

    MembersRouter.get('/',(req,res)=>{
        res.json(success(members))
    })
    MembersRouter.post('/',(req,res)=>{
        if (req.body.name) { 
            let sameName = false 
            for (let i = 0; i < members.length; i++) { 
                if (members[i].name == req.body.name) { 
                    sameName = true 
                    break 
                } 
            } 
            if (sameName) { 
                res.json(error('name already taken')) 
            } else { 
                let member = { 
                id: createID(), 
                name: req.body.name 
                } 
                members.push(member) 
                res.json(success(member)) 
            } 
        } else { 
            res.json(error('no name value !!')) 
        } 
    })






app.use(config.rootAPI+'members', MembersRouter)
app.listen(config.port, () => console.log('Started on port '+config.port)) 


    function getIndex(id) {
        for (let i = 0; i < members.length; i++) { 
            if (members[i].id == id) 
            return i 
        } 
        return 'wrong id' 
    } 
    function createID() { 
        return members[members.length-1].id + 1 
    }