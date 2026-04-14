import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true
});

export async function registerUser({ username, password, email }) {

    try {
        const res = await api.post("/api/auth/register", {
            username,
            password,
            email
        })


        return res.data
    }


    catch (err) {
        console.log(err)

    }

}



export async function loginUser({ email, password }) {

    try {
        const res = await api.post("/api/auth/login", {
            email,
            password

        })


        return res.data
    }
    catch (err) {
        console.log(err)

    }
}




export async function logoutUser() {


    try {

        const res = await api.get("/api/auth/logout")

        return res.data
    }
    catch (err) {
        console.log(err)

    }
}



export async function getme() {

    try {
        const res = await api.get("/api/auth/get-me")

        return res.data
    }



    catch (err) {
        console.log(err)

   
    }
}


