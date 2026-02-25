import {v4 as uuidv4 } from 'uuid'; 
import { IIdGenerator } from "../../application/port/out/IIdGenerator";

export class UuidIdGenarator implements IIdGenerator {
    generate(): string {
        return uuidv4();
    }

}