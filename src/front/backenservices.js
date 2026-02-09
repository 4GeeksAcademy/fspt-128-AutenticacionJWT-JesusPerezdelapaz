export const login = async (user, navigate) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/login`,{
        method: "POST",
        body: JSON.stringify(user),
        headers: {
            "Content-type": "application/json"
        }
    })
    console.log(response.body);
    
    const data = await response.json()
    if(!response.ok){
        alert(data.Error)
        return false
    }
    localStorage.setItem("token", data.token)
    navigate("/profile")
    console.log(data)
}



export const tokenCheck = async ()=>{
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/profile`,{
        
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })
    const data = await response.json();
    if(!response.ok){
        localStorage.removeItem("token")
        return false;
    }
    return data;
}

export const register = async (user, navigate)=>{
     const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/register`,{
        method: "POST",
        body: JSON.stringify(user),
        headers: {
            "Content-type": "application/json"
        }
    })
    if(!response.ok){
        alert("Oh no :( something went wrong")
        return false
    }
    alert("User created succesfully, now you can login :)")
    navigate("/")

}