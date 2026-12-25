// Chiffre et signe un bundle au format attendu par le jeu, avec Node seul : aucun outil téléchargé n'approche de la clé privée.
// Usage : node tools/sign.mjs <bundle.zip> <clé privée> <numéro> <url> <bundle signé> <version.json>
import {createCipheriv, createHash, privateEncrypt, randomBytes, constants} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
const [, , zip, keyFile, version, url, out, json] = process.argv;
const data = readFileSync(zip), key = {key: readFileSync(keyFile, 'utf8'), padding: constants.RSA_PKCS1_PADDING};
const k = randomBytes(16), iv = randomBytes(16), c = createCipheriv('aes-128-cbc', k, iv);
writeFileSync(out, Buffer.concat([c.update(data), c.final()]));
writeFileSync(json, JSON.stringify({version, url, checksum: privateEncrypt(key, createHash('sha256').update(data).digest()).toString('hex'), sessionKey: iv.toString('base64') + ':' + privateEncrypt(key, k).toString('base64')}, null, 2));
