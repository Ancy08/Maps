import ReactDOM from "react-dom/client"
import "./style.css"

const root = ReactDOM.createRoot(document.getElementById("root"))
 function Dogs(props){
    return(
        <div className="dog">
            <img src={props.dogImage} alt={props.name} ></img>
            <p>{props.name}</p>
        </div>
    )
 }

 var dogList =[
    {
        dogImage: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name:"Bella The Sweet"
    },
    {
        dogImage: "https://images.unsplash.com/photo-1508948956644-0017e845d797?q=80&w=917&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name:"Micky The Playful "
    },
    {
        dogImage:"https://plus.unsplash.com/premium_photo-1723514553579-b589437b3b06?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRvZ3N8ZW58MHwyfDB8fHww",
        name:"Max The Innocent"
    },
    {
        dogImage:"https://images.unsplash.com/photo-1497993950456-cdb57afd1cf1?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name:"Reco The Gentle Man"
    },
    {
        dogImage:"https://images.unsplash.com/photo-1645255380422-7a913535f40a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRvZ3N8ZW58MHwyfDB8fHww",
        name:"Lucy The BirthdayGirl"
    },
    {
dogImage:"https://plus.unsplash.com/premium_photo-1663127591639-8680a8b2f653?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGRvZ3N8ZW58MHwyfDB8fHww",
name:"Whity The Sparkler"
    },
    {
dogImage:"https://images.unsplash.com/photo-1585525687320-dd792fcad301?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGRvZ3N8ZW58MHwyfDB8fHww",
name:"Brownie The Chocolate"
    },
    {
dogImage:"https://images.unsplash.com/photo-1735989967755-706e5edcb44b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fGRvZ3N8ZW58MHwyfDB8fHww",
name:"Lucky The Cool"
    }
 ]
root.render(<div className="dog-grid">
    {
dogList.map(function(item)
{
    return <Dogs dogImage={item.dogImage} name ={item.name}></Dogs>
})
    }
    
</div>)