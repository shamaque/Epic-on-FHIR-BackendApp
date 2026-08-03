import {getAccessToken} from './middleware/auth.middleware.js';
import axios from "axios";
import express from 'express';
const router = express.Router();


router.get('/', async (req, res) => {
    
    const token = await getAccessToken();    
    const identifier = req.params.identifier;

        if (!identifier) {
        return res.status(400).json({
            error: "identifier is required"
        });
    }
    
    const url = `https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/DSTU2/Patient?identifier=${encodeURIComponent(identifier)}`;

    try {

        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });

        res.json(response.data);
    } catch (error) {
        console.error('Error fetching patient data:', error);
        res.status(500).json({ error: 'Failed to fetch patient data' });
    }



});
export default router;