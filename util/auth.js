import axios from "axios";
import Constants from 'expo-constants'

const { API_KEY } = Constants.expoConfig.extra;

async function createUser( email, password) {
    const response = await axios.post("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + API_KEY, {
        email: email,
        password: password,
        returnSecureToken: true
    })
}