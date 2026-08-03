import fs from "fs";
import crypto from "crypto";
import { SignJWT } from "jose";

const CLIENT_ID = "bf34a4c5-6422-4c6e-a899-ba20799f7ee1";
const TOKEN_URL =
  "https://fhir.epic.com/interconnect-fhir-oauth/oauth2/token";

export async function generateJWT() {

    // Read DER encoded PKCS8 private key
    const privateKeyDer = fs.readFileSync(
        "C:\\My Projects\\Cancard\\Epic Key\\epicprivatekey.der"
    );

    // Convert DER to KeyObject
    const privateKey = crypto.createPrivateKey({
        key: privateKeyDer,
        format: "der",
        type: "pkcs8"
    });

    const jwt = await new SignJWT({})
        .setProtectedHeader({
            alg: "RS384",
            typ: "JWT"
        })
        .setIssuer(CLIENT_ID)
        .setSubject(CLIENT_ID)
        .setAudience(TOKEN_URL)
        .setJti(crypto.randomUUID())
        .setIssuedAt()
        .setNotBefore("0s")
        .setExpirationTime("4m")
        .sign(privateKey);

    return jwt;
}