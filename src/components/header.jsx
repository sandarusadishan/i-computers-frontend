import UserData from "./userData";

export default function Header() {
    return (
        <header>
            <h1 className="text-2xl font-bold">My Application Header</h1>  
           <UserData />
        </header>
    )
}