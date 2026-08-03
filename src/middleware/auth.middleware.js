import {generateJWT} from './generateJWT.js';
import axios from 'axios';


export async function getAccessToken() {

    const JWT_TOKEN = await generateJWT();
    console.log("JWT Token generated:", JWT_TOKEN);

await axios.post('https://fhir.epic.com/interconnect-fhir-oauth/oauth2/token',{params: {
    grant_type: 'client_credentials',
    client_assertion_type: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
    client_assertion: JWT_TOKEN
}}).then(response => {

    return response.data.access_token;

}).catch(error => {
    console.error('Error fetching access token:', error);
    throw error;        



})}

