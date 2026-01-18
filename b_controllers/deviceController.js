import firebase from '../firebase.js';
import Device from '../a_models/deviceModel.js'
import {getFirestore} from 'firebase-admin/firestore';

const db = getFirestore(firebase);

export const createDevice = async (req, res, next) => {
    try {
        const data = req.body;
        const docRef = await db.collection('devices').doc(req.body.name);
        await docRef.set(req.body)
        res.status(200).send('Device created successfully');
    }
    catch(error){
        res.status(400).send('ER999 - ' + error.message);
    }
};

export const getDevice = async (req, res, next) => {
    try {
        const docRef = db.collection('devices').doc(req.params.id);
        const docSnapshot = await docRef.get()
        if (docSnapshot.exists) {
            res.status(200).send(docSnapshot.data());
        } 
        else {
            res.status(400).send('ERR001 - Device not found');
        }
    }
    catch (error){
        res.status(400).send('ERR999 - ' + error.message);
    }

};

export const updateDevice = async (req, res, next) => {
    try {
        const docRef = db.collection('devices').doc(req.params.id)
        await docRef.update(req.body)
        res.status(200).send('device updated successfully');
    }
    catch(error){
        res.status(400).send(error.message);
    }
};
