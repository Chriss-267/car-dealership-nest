import { Brand } from "src/brands/entities/brand.entity";
const { v4: uuid } = require('uuid');

export const BRANDS_SEED: Brand[] = [
    {
        id: uuid(),
        name: 'Toyota',
        createdAt: new Date().getTime()
    },
    {
        id: uuid(),
        name: 'Honda',
        createdAt: new Date().getTime()
    },
    {
        id: uuid(),
        name: 'Ford',
        createdAt: new Date().getTime()
    }
]